import { ArrowUpRight, Award, Building2 } from 'lucide-react';
import { CERTIFICATIONS, INDUSTRY_VISITS } from '../data/portfolioData';

export function CredentialsAndVisitsSection() {
  return (
    <>
      {/* Certifications Section */}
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

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-[#111111]/12 bg-[#FAF8F3] p-5 transition-transform duration-150 hover:-translate-y-0.5 dark:border-white/12 dark:bg-[#131311]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#111111] dark:text-[#C8FA19]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>{cert.issuer}</span>
                    </span>
                    <span className="tabular-nums">{cert.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#111111]/10 pt-3.5 font-mono text-xs dark:border-white/10">
                  <span className="text-[#5A5A52] tabular-nums dark:text-[#A3A39C]">
                    {cert.credentialId}
                  </span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#111111] underline-offset-4 hover:underline dark:text-[#F5F2EB]"
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Visits & Seminars Section */}
      <section
        id="industry-visits"
        aria-labelledby="industry-heading"
        className="border-t border-[#111111]/10 py-14 sm:py-16 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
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

            <div className="lg:col-span-8">
              <ol className="divide-y divide-[#111111]/12 border-y border-[#111111]/12 dark:divide-white/12 dark:border-white/12">
                {INDUSTRY_VISITS.map((visit) => (
                  <li key={visit.id} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="inline-flex items-center gap-2 font-display text-lg font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]">
                        <Building2 className="h-4 w-4 shrink-0 text-[#5A5A52] dark:text-[#C8FA19]" aria-hidden="true" />
                        <span>{visit.company}</span>
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[#5A5A52] tabular-nums dark:text-[#A3A39C]">
                        {visit.date}
                      </span>
                    </div>

                    <div className="mt-1 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                      {visit.eventType} · {visit.location}
                    </div>

                    <p className="mt-2 text-sm text-[#3A3A35] dark:text-[#C4C4BC]">
                      {visit.takeaway}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
