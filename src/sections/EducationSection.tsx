import { BookMarked, GraduationCap, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { portfolioData } from '../data/portfolio';

export function EducationSection() {
  const primary = portfolioData.education.items.find((item) => item.isPrimary);
  const secondary = portfolioData.education.items.filter((item) => !item.isPrimary);

  return (
    <section id="education" className="border-b border-[#243044]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
            Education
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {portfolioData.education.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Primary Bachelor's Degree Card */}
          {primary && (
            <Reveal className="lg:col-span-7">
              <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#60A5FA]/40 bg-gradient-to-br from-[#111827] to-[#0B1222] p-6 shadow-xl shadow-black/30 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(300px circle at 95% 5%, rgba(96, 165, 250, 0.11), transparent 70%)',
                  }}
                />

                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-md border border-[#60A5FA]/35 bg-[#60A5FA]/10 px-3 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#60A5FA]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      Undergraduate Degree
                    </span>
                    <span className="font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                      {primary.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-['Space_Grotesk'] text-xl font-bold leading-snug text-[#F8FAFC] sm:text-2xl">
                    {primary.degree}
                  </h3>

                  <p className="mt-2 text-base font-medium text-[#CBD5E1]">
                    {primary.institution}
                  </p>
                  {primary.location && (
                    <p className="mt-1 inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                      <MapPin className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                      {primary.location}
                    </p>
                  )}

                  {primary.coursework && (
                    <div className="mt-6">
                      <p className="flex items-center gap-1.5 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                        <BookMarked className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                        Relevant Coursework
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {primary.coursework.map((course) => (
                          <li
                            key={course}
                            className="rounded-lg border border-[#243044] bg-[#080C16] px-3 py-1.5 text-xs font-medium text-[#E2E8F0]"
                          >
                            {course}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="relative mt-8 flex items-center justify-between border-t border-[#243044] pt-5">
                  <span className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider text-[#94A3B8]">
                    {primary.scoreLabel}
                  </span>
                  <span className="font-['Space_Grotesk'] text-2xl font-bold text-[#60A5FA]">
                    {primary.scoreValue}
                  </span>
                </div>
              </article>
            </Reveal>
          )}

          {/* Secondary Timeline Cards */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            {secondary.map((item, idx) => (
              <Reveal key={item.id} delay={0.05 * (idx + 1)}>
                <article className="rounded-2xl border border-[#243044] bg-[#111827] p-6 transition-colors hover:border-[#60A5FA]/45">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-['JetBrains_Mono'] text-xs font-semibold text-[#A78BFA]">
                      {item.period}
                    </span>
                    <span className="rounded-md border border-[#243044] bg-[#0B1120] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#F8FAFC]">
                      {item.scoreLabel}: {item.scoreValue}
                    </span>
                  </div>

                  <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-semibold text-[#F8FAFC]">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#94A3B8]">{item.institution}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
