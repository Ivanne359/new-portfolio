import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Palette,
  RefreshCw,
  Twitter,
} from 'lucide-react';
import { OWNER_PROFILE, SOCIAL_LINKS, type SocialLinkItem } from '../data/portfolioData';

const PROJECT_TYPES = [
  'Full-Stack Product',
  'Design System & UI',
  'Performance Audit',
  'Advisory & Architecture',
] as const;

type FormStage = 'compose' | 'verify' | 'submitted';

interface VerificationState {
  challengeId: string;
  maskedEmail: string;
  expiresAt: number;
  deliveryMode: 'email' | 'preview';
  previewCode?: string;
}

interface ReceiptState {
  referenceId: string;
  verifiedEmail: string;
  projectType: string;
  submittedAt: string;
}

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  if (id === 'github') return <Github className="h-4 w-4" aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin className="h-4 w-4" aria-hidden="true" />;
  if (id === 'x') return <Twitter className="h-4 w-4" aria-hidden="true" />;
  if (id === 'dribbble') return <Palette className="h-4 w-4" aria-hidden="true" />;
  return <Mail className="h-4 w-4" aria-hidden="true" />;
}

export function ContactSection() {
  const [stage, setStage] = useState<FormStage>('compose');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [code, setCode] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [verification, setVerification] = useState<VerificationState | null>(null);
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  useEffect(() => {
    if (stage !== 'verify' || !verification) return;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((verification.expiresAt - Date.now()) / 1000));
      setSecondsLeft(remaining);
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [stage, verification]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  async function handleRequestVerification(e?: FormEvent) {
    if (e) e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Please provide a valid email address for verification.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please describe your project or inquiry in at least 10 characters.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact/request-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, projectType, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error ?? 'Could not initiate email verification.');
        return;
      }

      setVerification({
        challengeId: data.challengeId,
        maskedEmail: data.maskedEmail,
        expiresAt: Date.now() + Number(data.expiresInSeconds ?? 600) * 1000,
        deliveryMode: data.deliveryMode === 'email' ? 'email' : 'preview',
        previewCode: typeof data.previewCode === 'string' ? data.previewCode : undefined,
      });
      setCode('');
      setStage('verify');
    } catch {
      setErrorMsg('Network error while connecting to the verification service. Please retry.');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyAndSend(e: FormEvent) {
    e.preventDefault();
    if (!verification) return;
    setErrorMsg(null);

    const cleanedCode = code.replace(/\s+/g, '');
    if (!/^\d{6}$/.test(cleanedCode)) {
      setErrorMsg('Please enter the 6-digit numeric verification code.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact/verify-and-send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId: verification.challengeId,
          code: cleanedCode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error ?? 'Verification failed. Please double-check your code.');
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        verifiedEmail: data.verifiedEmail,
        projectType: data.projectType,
        submittedAt: data.submittedAt,
      });
      setStage('submitted');
    } catch {
      setErrorMsg('Network error while verifying your code. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setStage('compose');
    setName('');
    setEmail('');
    setProjectType(PROJECT_TYPES[0]);
    setMessage('');
    setCode('');
    setVerification(null);
    setReceipt(null);
    setErrorMsg(null);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#111111]/10 py-14 sm:py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Intro, Expectations & Social Links */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-black tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F2EB]"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s build something meaningful together
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A4A45] dark:text-[#B5B5AE]">
              Have a web project, UI/UX collaboration, internship opportunity, or junior developer
              role in mind? Reach out through the verified form or connect with me directly.
            </p>

            {/* Communication Expectations */}
            <dl className="mt-6 space-y-3 border-t border-[#111111]/10 pt-5 text-sm dark:border-white/10">
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5A5A52] dark:text-[#A3A39C]">
                  Preferred Method
                </dt>
                <dd className="font-semibold text-[#111111] dark:text-[#F5F2EB]">
                  {OWNER_PROFILE.preferredContact}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5A5A52] dark:text-[#A3A39C]">
                  Expected Response Time
                </dt>
                <dd className="font-semibold text-[#111111] dark:text-[#F5F2EB]">
                  {OWNER_PROFILE.responseTime}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5A5A52] dark:text-[#A3A39C]">
                  Availability
                </dt>
                <dd className="font-semibold text-[#111111] dark:text-[#C8FA19]">
                  {OWNER_PROFILE.availability}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <a
                href={OWNER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#111111] px-5 py-2.5 text-xs font-bold text-[#F5F2EB] transition-colors hover:bg-[#242422] dark:bg-[#C8FA19] dark:text-[#111111] dark:hover:bg-[#d7ff47]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Social Media Integration */}
            <div className="mt-7 border-t border-[#111111]/10 pt-5 dark:border-white/10">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5A5A52] dark:text-[#A3A39C]">
                Social &amp; Direct Links
              </h3>
              <ul className="mt-3 divide-y divide-[#111111]/10 border-y border-[#111111]/10 dark:divide-white/10 dark:border-white/10">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target={item.id === 'email' ? undefined : '_blank'}
                      rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                      aria-label={`${item.label} (${item.handle})`}
                      className="group flex min-h-[46px] items-center justify-between gap-4 py-2 text-sm transition-colors hover:text-[#111111] dark:hover:text-[#C8FA19]"
                    >
                      <span className="inline-flex items-center gap-3 font-semibold text-[#111111] dark:text-[#F5F2EB] dark:group-hover:text-[#C8FA19]">
                        <SocialIcon id={item.id} />
                        <span>{item.label}</span>
                      </span>
                      <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                        <span className="truncate">{item.handle}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="rounded-2xl border border-[#111111]/15 bg-[#FAF8F3] p-5 sm:p-8 lg:col-span-7 dark:border-white/15 dark:bg-[#131311]">

            {errorMsg && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#DC2626]/30 bg-[#FEE2E2] p-3.5 text-sm font-medium text-[#991B1B] dark:border-[#EF4444]/40 dark:bg-[#2A1215] dark:text-[#FCA5A5]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {stage === 'compose' && (
                <motion.form
                  key="stage-compose"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleRequestVerification}
                  noValidate
                  className="space-y-5"
                >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#3A3A35] dark:text-[#D0D0C8]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#111111]/20 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#8C8C85] focus:border-[#111111] focus:outline-none dark:border-white/20 dark:bg-[#0A0A0A] dark:text-[#F5F2EB] dark:focus:border-[#C8FA19]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#3A3A35] dark:text-[#D0D0C8]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#111111]/20 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#8C8C85] focus:border-[#111111] focus:outline-none dark:border-white/20 dark:bg-[#0A0A0A] dark:text-[#F5F2EB] dark:focus:border-[#C8FA19]"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#3A3A35] dark:text-[#D0D0C8]">
                    Project Scope
                  </span>
                  <div
                    role="group"
                    aria-label="Select project scope"
                    className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
                  >
                    {PROJECT_TYPES.map((typeOption) => (
                      <button
                        key={typeOption}
                        type="button"
                        onClick={() => setProjectType(typeOption)}
                        aria-pressed={projectType === typeOption}
                        className={`min-h-[42px] rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                          projectType === typeOption
                            ? 'border-[#111111] bg-[#111111] text-[#F5F2EB] dark:border-[#C8FA19] dark:bg-[#C8FA19] dark:text-[#111111]'
                            : 'border-[#111111]/15 bg-white text-[#3A3A35] hover:border-[#111111]/40 dark:border-white/15 dark:bg-[#0A0A0A] dark:text-[#D0D0C8] dark:hover:border-white/35'
                        }`}
                      >
                        {typeOption}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#3A3A35] dark:text-[#D0D0C8]"
                    >
                      Project Brief
                    </label>
                    <span className="font-mono text-[11px] text-[#5A5A52] tabular-nums dark:text-[#A3A39C]">
                      {message.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, and what you're looking to build..."
                    className="mt-1.5 w-full rounded-xl border border-[#111111]/20 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#8C8C85] focus:border-[#111111] focus:outline-none dark:border-white/20 dark:bg-[#0A0A0A] dark:text-[#F5F2EB] dark:focus:border-[#C8FA19]"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#111111] px-6 py-3 text-sm font-bold text-[#F5F2EB] transition-colors hover:bg-[#242422] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#C8FA19] dark:text-[#111111] dark:hover:bg-[#d7ff47]"
                >
                  {loading ? 'Sending Verification Code...' : 'Continue & Verify Email'}
                </motion.button>
              </motion.form>
              )}

              {stage === 'verify' && verification && (
                <motion.form
                  key="stage-verify"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleVerifyAndSend}
                  noValidate
                  className="space-y-5"
                >
                <div className="rounded-xl border border-[#111111]/15 bg-white p-4 dark:border-white/15 dark:bg-[#0A0A0A]">
                  <p className="text-sm font-semibold text-[#111111] dark:text-[#F5F2EB]">
                    Enter the 6-digit verification code for{' '}
                    <span className="font-mono">{verification.maskedEmail}</span>
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#5A5A52] tabular-nums dark:text-[#A3A39C]">
                    Expires in {formatTimer(secondsLeft)}
                  </p>

                  {verification.deliveryMode === 'preview' && verification.previewCode && (
                    <div className="mt-3 rounded-lg border border-[#111111]/15 bg-[#C8FA19]/30 p-3 text-xs text-[#111111] dark:border-[#C8FA19]/40 dark:bg-[#C8FA19]/15 dark:text-[#F5F2EB]">
                      <span className="font-semibold">Preview verification code:</span>{' '}
                      <span className="font-mono text-sm font-bold tracking-widest tabular-nums">
                        {verification.previewCode}
                      </span>{' '}
                      <span className="text-[#4A4A45] dark:text-[#C4C4BC]">
                        (Generated on server for instant verification without external SMTP.)
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="verification-code"
                    className="block text-xs font-bold uppercase tracking-wider text-[#3A3A35] dark:text-[#D0D0C8]"
                  >
                    6-Digit Verification Code
                  </label>
                  <input
                    id="verification-code"
                    name="code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/[^\d]/g, '').slice(0, 6))}
                    placeholder="000000"
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#111111]/20 bg-white px-4 py-3 text-center font-mono text-xl font-bold tracking-[0.4em] text-[#111111] tabular-nums focus:border-[#111111] focus:outline-none dark:border-white/20 dark:bg-[#0A0A0A] dark:text-[#F5F2EB] dark:focus:border-[#C8FA19]"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    disabled={loading || secondsLeft === 0}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-xl bg-[#111111] px-6 py-3 text-sm font-bold text-[#F5F2EB] transition-colors hover:bg-[#242422] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#C8FA19] dark:text-[#111111] dark:hover:bg-[#d7ff47]"
                  >
                    {loading ? 'Verifying...' : 'Verify & Send Message'}
                  </button>

                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleRequestVerification()}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#111111]/20 px-4 py-3 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/20 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resend Code</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStage('compose');
                    setErrorMsg(null);
                  }}
                  className="text-xs font-semibold text-[#5A5A52] underline-offset-4 hover:text-[#111111] hover:underline dark:text-[#A3A39C] dark:hover:text-white"
                >
                  Edit email or message details
                </button>
              </motion.form>
              )}

              {stage === 'submitted' && receipt && (
                <motion.div
                  key="stage-submitted"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5 py-3"
                >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2ED55B] text-[#111111]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]">
                      Email verified &amp; inquiry delivered
                    </h3>
                    <p className="mt-1 text-sm text-[#4A4A45] dark:text-[#B5B5AE]">
                      Thanks, {name.trim()}. Your verified message has been logged and I typically
                      respond within one business day.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-3 rounded-xl border border-[#111111]/12 bg-white p-4 font-mono text-xs sm:grid-cols-2 dark:border-white/12 dark:bg-[#0A0A0A]">
                  <div>
                    <dt className="text-[#5A5A52] dark:text-[#A3A39C]">Reference</dt>
                    <dd className="mt-0.5 font-bold text-[#111111] tabular-nums dark:text-[#C8FA19]">
                      {receipt.referenceId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5A5A52] dark:text-[#A3A39C]">Verified Email</dt>
                    <dd className="mt-0.5 font-bold text-[#111111] truncate dark:text-[#F5F2EB]">
                      {receipt.verifiedEmail}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5A5A52] dark:text-[#A3A39C]">Scope</dt>
                    <dd className="mt-0.5 font-bold text-[#111111] dark:text-[#F5F2EB]">
                      {receipt.projectType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5A5A52] dark:text-[#A3A39C]">Timestamp</dt>
                    <dd className="mt-0.5 font-bold text-[#111111] tabular-nums dark:text-[#F5F2EB]">
                      {new Date(receipt.submittedAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#111111]/20 px-5 py-2.5 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/20 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
