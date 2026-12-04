import { DESIGN_PROCESS, OWNER_PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export function AboutAndSkillsSection() {
  return (
    <>
      {/* About Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-[#111111]/10 py-14 sm:py-16 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
                About
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-3xl font-black tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F2EB]"
                style={{ textWrap: 'balance' }}
              >
                UI/UX clarity paired with full-stack code.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2A2A27] dark:text-[#D9D9D2]">
                {OWNER_PROFILE.bio}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4A45] dark:text-[#B5B5AE]">
                {OWNER_PROFILE.aboutFocus}
              </p>
            </div>

            <div className="rounded-2xl border border-[#111111]/12 bg-[#FAF8F3] p-6 lg:col-span-6 dark:border-white/12 dark:bg-[#131311]">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
                How I Work
              </h3>
              <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {DESIGN_PROCESS.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-xl border border-[#111111]/10 bg-white p-4 dark:border-white/10 dark:bg-[#0B0B0B]"
                  >
                    <span className="font-mono text-xs font-bold text-[#5A5A52] tabular-nums dark:text-[#C8FA19]">
                      {item.step}
                    </span>
                    <div className="mt-1 font-display text-base font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A4A45] dark:text-[#B5B5AE]">
                      {item.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="border-t border-[#111111]/10 py-14 sm:py-16 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
              Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-black tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F2EB]"
              style={{ textWrap: 'balance' }}
            >
              Tools &amp; technologies
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.title}
                className="flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#222220] bg-[#0B0B0B] text-[#F5F2EB] shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
              >
                <div className="p-5 text-[#111111]" style={{ backgroundColor: group.accentHex }}>
                  <div className="font-mono text-xs font-bold opacity-75 tabular-nums">
                    {group.index}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-black tracking-tight">
                    {group.title}
                  </h3>
                </div>

                <ol className="divide-y divide-white/10 p-5">
                  {group.skills.map((skill, idx) => (
                    <li key={skill} className="flex items-center justify-between py-3 first:pt-1 last:pb-1">
                      <span className="font-display text-lg font-extrabold tracking-tight text-white">
                        {skill}
                      </span>
                      <span className="font-mono text-xs text-[#8C8C85] tabular-nums">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
