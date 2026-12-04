import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'guerrillamail.com',
  '10minutemail.com',
  'yopmail.com',
  'tempmail.com',
  'throwawaymail.com',
  'trashmail.com',
  'sharklasers.com',
  'getnada.com',
]);

const ALLOWED_PROJECT_TYPES = new Set([
  'Full-Stack Product',
  'Design System & UI',
  'Performance Audit',
  'Advisory & Architecture',
]);

interface VerificationChallenge {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  salt: string;
  codeHash: string;
  attempts: number;
  createdAt: number;
  expiresAt: number;
}

interface VerifiedSubmission {
  referenceId: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  submittedAt: string;
}

const challenges = new Map<string, VerificationChallenge>();
const verifiedSubmissions: VerifiedSubmission[] = [];
const rateLimits = new Map<string, number[]>();

const CHALLENGE_TTL_MS = 10 * 60 * 1000;
const MAX_VERIFY_ATTEMPTS = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function cleanupExpired() {
  const now = Date.now();
  for (const [id, record] of challenges.entries()) {
    if (record.expiresAt <= now) {
      challenges.delete(id);
    }
  }
  for (const [key, timestamps] of rateLimits.entries()) {
    const recent = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
    if (recent.length === 0) {
      rateLimits.delete(key);
    } else {
      rateLimits.set(key, recent);
    }
  }
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimits.get(key) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimits.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimits.set(key, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

function validateEmailAddress(rawEmail: unknown): { valid: boolean; normalized: string; reason?: string } {
  if (typeof rawEmail !== 'string') {
    return { valid: false, normalized: '', reason: 'Please enter a valid email address.' };
  }
  const normalized = rawEmail.trim().toLowerCase();
  if (normalized.length < 5 || normalized.length > 254) {
    return { valid: false, normalized, reason: 'Email address length is invalid.' };
  }

  const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/;
  if (!emailPattern.test(normalized)) {
    return { valid: false, normalized, reason: 'Please enter a properly formatted email address.' };
  }

  const parts = normalized.split('@');
  const domain = parts[1] ?? '';
  const tld = domain.split('.').pop() ?? '';
  if (tld.length < 2 || domain.startsWith('-') || domain.endsWith('-')) {
    return { valid: false, normalized, reason: 'Email domain appears invalid.' };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      normalized,
      reason: 'Temporary or disposable email addresses are not accepted. Please use a permanent address.',
    };
  }

  return { valid: true, normalized };
}

function hashVerificationCode(salt: string, code: string): string {
  return crypto.createHash('sha256').update(`${salt}:${code}`).digest('hex');
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  // Cached live GitHub proxy for allowlisted user Ivanne359
  const GITHUB_USERNAME = 'Ivanne359';
  let githubCache: { data: unknown; expiresAt: number } | null = null;

  app.get('/api/github/live', async (req: Request, res: Response) => {
    const forceRefresh = req.query.refresh === 'true';
    const now = Date.now();
    if (!forceRefresh && githubCache && githubCache.expiresAt > now) {
      res.json(githubCache.data);
      return;
    }

    try {
      const [userRes, reposRes, contribRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          headers: { 'User-Agent': 'ivanne-portfolio-app', Accept: 'application/vnd.github+json' },
        }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`, {
          headers: { 'User-Agent': 'ivanne-portfolio-app', Accept: 'application/vnd.github+json' },
        }),
        fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions`, {
          headers: { 'User-Agent': 'Mozilla/5.0' },
        }),
      ]);

      if (!userRes.ok) {
        res.status(502).json({ error: 'Unable to fetch GitHub profile right now.' });
        return;
      }

      const userJson = (await userRes.json()) as {
        login: string;
        name: string | null;
        avatar_url: string;
        bio: string | null;
        html_url: string;
        public_repos: number;
        followers: number;
        following: number;
      };

      const reposJson = reposRes.ok
        ? ((await reposRes.json()) as Array<{
            id: number;
            name: string;
            description: string | null;
            html_url: string;
            language: string | null;
            stargazers_count: number;
            forks_count: number;
            updated_at: string;
          }>)
        : [];

      const contribHtml = contribRes.ok ? await contribRes.text() : '';
      const totalMatch = contribHtml.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
      const totalContributions = totalMatch
        ? Number(totalMatch[1].replace(/,/g, ''))
        : 0;

      const tooltipCounts = new Map<string, number>();
      for (const ttMatch of contribHtml.matchAll(
        /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi
      )) {
        const targetId = ttMatch[1];
        const text = ttMatch[2].trim();
        const countMatch = text.match(/^([\d,]+)\s+contributions?\b/i);
        tooltipCounts.set(targetId, countMatch ? Number(countMatch[1].replace(/,/g, '')) : 0);
      }

      const cellMap = new Map<string, { level: number; count: number }>();
      for (const tdMatch of contribHtml.matchAll(
        /<td\b([^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*)>/gi
      )) {
        const attrs = tdMatch[1];
        const dateMatch = attrs.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/i);
        const levelMatch = attrs.match(/\bdata-level="(\d)"/i);
        const idMatch = attrs.match(/\bid="([^"]+)"/i);
        if (!dateMatch || !levelMatch) continue;

        const date = dateMatch[1];
        const level = Number(levelMatch[1]);
        const parsedCount = idMatch ? tooltipCounts.get(idMatch[1]) : undefined;
        const count = typeof parsedCount === 'number' ? parsedCount : level > 0 ? level : 0;
        cellMap.set(date, { level, count });
      }

      const contributions = Array.from(cellMap.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([date, { level, count }]) => ({ date, level, count }));

      const langCounts = new Map<string, number>();
      for (const repo of reposJson) {
        if (repo.language) {
          langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
        }
      }

      const payload = {
        profile: {
          login: userJson.login,
          name: userJson.name ?? 'Ivanne Tripoli',
          avatarUrl: userJson.avatar_url,
          bio: userJson.bio ?? '',
          htmlUrl: userJson.html_url,
          publicRepos: userJson.public_repos,
          followers: userJson.followers,
          following: userJson.following,
        },
        totalContributions,
        contributions,
        repos: reposJson.map((repo) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description ?? 'Public repository on GitHub.',
          htmlUrl: repo.html_url,
          language: repo.language ?? 'Code',
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          updatedAt: repo.updated_at,
        })),
        topLanguages: Array.from(langCounts.entries())
          .sort((a, b) => b[1] - a[1])
          .map(([name, count]) => ({ name, count })),
        fetchedAt: new Date().toISOString(),
      };

      githubCache = { data: payload, expiresAt: now + 5 * 60 * 1000 };
      res.json(payload);
    } catch {
      res.status(502).json({ error: 'GitHub live data is temporarily unavailable.' });
    }
  });

  app.post('/api/contact/request-verification', async (req: Request, res: Response) => {
    cleanupExpired();

    const name = sanitizeText(req.body?.name, 100);
    const projectTypeRaw = sanitizeText(req.body?.projectType, 60);
    const message = sanitizeText(req.body?.message, 2000);
    const emailCheck = validateEmailAddress(req.body?.email);

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
      return;
    }

    if (!emailCheck.valid) {
      res.status(400).json({ error: emailCheck.reason ?? 'Invalid email address.' });
      return;
    }

    const projectType = ALLOWED_PROJECT_TYPES.has(projectTypeRaw) ? projectTypeRaw : 'Full-Stack Product';

    if (message.length < 10) {
      res.status(400).json({ error: 'Please include a short project brief (at least 10 characters).' });
      return;
    }

    const clientKey = `${req.ip ?? 'local'}:${emailCheck.normalized}`;
    if (isRateLimited(clientKey)) {
      res.status(429).json({
        error: 'Too many verification requests. Please wait a few minutes before requesting another code.',
      });
      return;
    }

    const code = crypto.randomInt(100000, 1000000).toString();
    const salt = crypto.randomBytes(16).toString('hex');
    const challengeId = crypto.randomUUID();
    const now = Date.now();

    const challenge: VerificationChallenge = {
      id: challengeId,
      name,
      email: emailCheck.normalized,
      projectType,
      message,
      salt,
      codeHash: hashVerificationCode(salt, code),
      attempts: 0,
      createdAt: now,
      expiresAt: now + CHALLENGE_TTL_MS,
    };

    challenges.set(challengeId, challenge);

    // Optional real email delivery via Resend API when RESEND_API_KEY is configured in environment secrets
    const resendApiKey = process.env.RESEND_API_KEY;
    const senderAddress = process.env.RESEND_FROM_EMAIL;
    let deliveryMode: 'email' | 'preview' = 'preview';

    if (resendApiKey && senderAddress) {
      try {
        const mailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: senderAddress,
            to: [emailCheck.normalized],
            subject: 'Verify your inquiry for Ivanne Tripoli',
            text: `Your 6-digit verification code is ${code}. It expires in 10 minutes.`,
          }),
        });
        if (mailRes.ok) {
          deliveryMode = 'email';
        }
      } catch {
        deliveryMode = 'preview';
      }
    }

    res.status(200).json({
      challengeId,
      maskedEmail: emailCheck.normalized.replace(/(^[^@]{2})[^@]*(@.*$)/, '$1***$2'),
      expiresInSeconds: Math.floor(CHALLENGE_TTL_MS / 1000),
      deliveryMode,
      ...(deliveryMode === 'preview' ? { previewCode: code } : {}),
    });
  });

  app.post('/api/contact/verify-and-send', (req: Request, res: Response) => {
    cleanupExpired();

    const challengeId = sanitizeText(req.body?.challengeId, 64);
    const code = sanitizeText(req.body?.code, 12).replace(/\s+/g, '');

    if (!/^[0-9a-f-]{36}$/i.test(challengeId)) {
      res.status(400).json({ error: 'Verification session is invalid. Please request a new code.' });
      return;
    }

    if (!/^\d{6}$/.test(code)) {
      res.status(400).json({ error: 'Enter the 6-digit verification code.' });
      return;
    }

    const challenge = challenges.get(challengeId);
    if (!challenge) {
      res.status(404).json({ error: 'Verification code expired or not found. Please request a new code.' });
      return;
    }

    if (Date.now() > challenge.expiresAt) {
      challenges.delete(challengeId);
      res.status(410).json({ error: 'Verification code has expired. Please request a fresh code.' });
      return;
    }

    if (challenge.attempts >= MAX_VERIFY_ATTEMPTS) {
      challenges.delete(challengeId);
      res.status(429).json({ error: 'Maximum verification attempts exceeded. Please request a new code.' });
      return;
    }

    const candidateHash = Buffer.from(hashVerificationCode(challenge.salt, code), 'hex');
    const expectedHash = Buffer.from(challenge.codeHash, 'hex');

    const isMatch =
      candidateHash.length === expectedHash.length && crypto.timingSafeEqual(candidateHash, expectedHash);

    if (!isMatch) {
      challenge.attempts += 1;
      const remaining = MAX_VERIFY_ATTEMPTS - challenge.attempts;
      if (remaining <= 0) {
        challenges.delete(challengeId);
        res.status(429).json({ error: 'Incorrect code. Maximum attempts reached; request a new code.' });
        return;
      }
      res.status(400).json({
        error: `Incorrect verification code. ${remaining} ${remaining === 1 ? 'attempt' : 'attempts'} remaining.`,
      });
      return;
    }

    challenges.delete(challengeId);

    const referenceId = `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    verifiedSubmissions.unshift({
      referenceId,
      name: challenge.name,
      email: challenge.email,
      projectType: challenge.projectType,
      message: challenge.message,
      submittedAt,
    });
    if (verifiedSubmissions.length > 100) {
      verifiedSubmissions.length = 100;
    }

    res.status(200).json({
      ok: true,
      referenceId,
      verifiedEmail: challenge.email,
      projectType: challenge.projectType,
      submittedAt,
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, { maxAge: '7d', index: false }));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
