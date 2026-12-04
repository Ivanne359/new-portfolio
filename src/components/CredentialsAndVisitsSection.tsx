import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Award, Building2, Maximize2, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  INDUSTRY_VISITS,
  OWNER_PROFILE,
  type CertificationItem,
} from '../data/portfolioData';
import { OptimizedImage } from './OptimizedImage';

function CertificatePreviewFrame({ cert }: { cert: CertificationItem }) {
  if (cert.image) {
    return (
      <OptimizedImage
        src={cert.image}
        alt={`${cert.title} certificate issued by ${cert.issuer}`}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        fallbackTitle={cert.title}
        accentHex={cert.accentHex}
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B0B0B] p-5 text-[#F5F2EB] transition-transform duration-300 group-hover:scale-[1.015]">
      <div className="flex items-center justify-between gap-2">
        <span
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#111111]"
          style={{ backgroundColor: cert.accentHex }}
        >
          <Award className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A39C] tabular-nums">
          {cert.credentialId}
        </span>
      </div>

      <div className="my-auto py-3">
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#A3A39C]">
          Certificate of Completion
        </div>
        <div className="mt-1 font-display text-lg font-black leading-snug tracking-tight text-white">
          {cert.title}
        </div>
        <div className="mt-1.5 text-xs text-[#C4C4BC]">Awarded to {OWNER_PROFILE.name}</div>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[10px] text-[#A3A39C]">
        <span>{cert.issuer}</span>
        <span className="tabular-nums">{cert.year}</span>
      </div>
    </div>
  );
}

function CompanyLogoMark({
  company,
  mark,
  accentHex,
  logoSrc,
}: {
  company: string;
  mark: string;
  accentHex: string;
  logoSrc?: string;
}) {
  if (logoSrc) {
    return (
      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#111111]/15 bg-white dark:border-white/20">
        <OptimizedImage
          src={logoSrc}
          alt={`${company} logo`}
          className="h-full w-full object-contain p-1.5"
          fallbackTitle={mark}
          accentHex={accentHex}
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${company} emblem`}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#111111]/15 font-display text-xs font-black tracking-tight shadow-xs transition-transform duration-200 group-hover:rotate-[-4deg] group-hover:scale-105"
      style={{ backgroundColor: accentHex, color: accentHex === '#294BFF' ? '#FFFFFF' : '#111111' }}
    >
      {mark}
    </div>
  );
}

export function CredentialsAndVisitsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <>
      {/* Certifications Picture Section */}
      <section
        id="certifications"
        aria-labelledby="certifications-heading"
        className="border-t border-[#111111]/10 py-14 sm:py-16 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
              Credentials
            </p>
            <h2
              id="certifications-heading"
              className="mt-2 font-display text-3xl font-black tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F2EB]"
              style={{ textWrap: 'balance' }}
            >
              Certifications
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.28,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#111111]/12 bg-[#FAF8F3] dark:border-white/12 dark:bg-[#131311]"
              >
                {/* Certificate Picture Frame */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`View ${cert.title} certificate picture`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#111111]/10 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/10 dark:focus-visible:outline-[#C8FA19]"
                >
                  <CertificatePreviewFrame cert={cert} />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-sm transition-all duration-150 group-hover:scale-105 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                {/* Certificate Metadata Footer */}
                <div className="flex items-center justify-between gap-4 p-4 sm:px-5">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-black tracking-tight text-[#111111] truncate dark:text-[#F5F2EB]">
                      {cert.title}
                    </h3>
                    <div className="mt-0.5 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                      {cert.issuer} · {cert.year}
                    </div>
                  </div>
                  <motion.a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-[#111111]/20 px-3 py-1.5 font-mono text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/20 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Visits & Seminars Section with Company Logos & Pictures */}
      <section
        id="industry-visits"
        aria-labelledby="industry-heading"
        className="border-t border-[#111111]/10 py-14 sm:py-16 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
              Field Exposure
            </p>
            <h2
              id="industry-heading"
              className="mt-2 font-display text-3xl font-black tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F2EB]"
              style={{ textWrap: 'balance' }}
            >
              Industry visits &amp; seminars
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INDUSTRY_VISITS.map((visit, idx) => (
              <motion.article
                key={visit.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.28,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#111111]/12 bg-[#FAF8F3] dark:border-white/12 dark:bg-[#131311]"
              >
                {/* Company Visit Picture Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#111111]/10 bg-[#0B0B0B] dark:border-white/10">
                  {visit.image ? (
                    <OptimizedImage
                      src={visit.image}
                      alt={`${visit.company} visit photo`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      fallbackTitle={visit.company}
                      accentHex={visit.accentHex}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[#0F0F0E] p-5 text-center text-[#F5F2EB]">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-110"
                        style={{
                          backgroundColor: visit.accentHex,
                          color: visit.accentHex === '#294BFF' ? '#FFFFFF' : '#111111',
                        }}
                      >
                        <Building2 className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#A3A39C]">
                        {visit.eventType} · {visit.date}
                      </span>
                    </div>
                  )}
                </div>

                {/* Company Logo + Details */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start gap-3">
                      <CompanyLogoMark
                        company={visit.company}
                        mark={visit.companyMark}
                        accentHex={visit.accentHex}
                        logoSrc={visit.companyLogo}
                      />
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-black leading-snug tracking-tight text-[#111111] dark:text-[#F5F2EB]">
                          {visit.company}
                        </h3>
                        <div className="mt-1 font-mono text-[11px] text-[#5A5A52] dark:text-[#A3A39C]">
                          {visit.location} · {visit.date}
                        </div>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#3A3A35] dark:text-[#C4C4BC]">
                      {visit.takeaway}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Certificate Lightbox with AnimatePresence */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} certificate preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0B0B] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-3.5 top-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111] shadow-lg transition-transform hover:scale-105"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="aspect-[16/10] w-full">
                <CertificatePreviewFrame cert={selectedCert} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
