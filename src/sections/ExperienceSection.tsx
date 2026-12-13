import { ArrowRight, Briefcase, CheckCircle2, Globe } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { portfolioData } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[#243044]/70 bg-[#0B101D]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
            Professional Experience
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {portfolioData.experience.heading}
          </h2>
        </Reveal>

        <div className="mt-10 space-y-8">
          {portfolioData.experience.items.map((exp) => (
            <Reveal key={exp.id}>
              <article className="relative overflow-hidden rounded-2xl border border-[#243044] bg-[#111827] p-6 sm:p-8">
                {/* Timeline accent bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#60A5FA] to-[#A78BFA]"
                />

                {/* Header metadata */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#243044] pb-6 md:flex-row md:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#60A5FA]/35 bg-[#60A5FA]/10 px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-medium text-[#60A5FA]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#243044] bg-[#0B1120] px-2.5 py-1 font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                        <Globe className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                        {exp.workMode}
                      </span>
                    </div>

                    <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-bold text-[#F8FAFC]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#CBD5E1]">
                      Domain: <span className="text-[#94A3B8]">{exp.domain}</span>
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-[#243044] bg-[#0B1120] px-4 py-2.5">
                    <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider text-[#94A3B8]">
                      Duration
                    </p>
                    <p className="mt-0.5 font-['JetBrains_Mono'] text-sm font-semibold text-[#F8FAFC]">
                      {exp.duration}
                    </p>
                  </div>
                </div>

                {/* Highlights & Stack */}
                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                  <div className="min-w-0 lg:col-span-7">
                    <h4 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                      Responsibilities &amp; Verified Outcomes
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="min-w-0 lg:col-span-5">
                    <div className="rounded-xl border border-[#243044] bg-[#0B1120] p-5">
                      <h4 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                        Measured Model Performance
                      </h4>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div className="rounded-lg border border-[#243044] bg-[#111827] p-3">
                          <p className="font-['Space_Grotesk'] text-2xl font-bold text-[#60A5FA]">
                            92%
                          </p>
                          <p className="mt-0.5 text-xs text-[#94A3B8]">Validation Accuracy</p>
                        </div>
                        <div className="rounded-lg border border-[#243044] bg-[#111827] p-3">
                          <p className="font-['Space_Grotesk'] text-2xl font-bold text-[#A78BFA]">
                            0.89
                          </p>
                          <p className="mt-0.5 text-xs text-[#94A3B8]">F1-Score</p>
                        </div>
                      </div>

                      <h4 className="mt-5 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                        Technology Stack
                      </h4>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {exp.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[#243044] bg-[#111827] px-2.5 py-1 font-['JetBrains_Mono'] text-xs text-[#E2E8F0]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spectral ML Pipeline Visualization */}
                <div className="mt-8 rounded-xl border border-[#243044] bg-[#0B1120]/90 p-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#243044]/70 pb-3">
                    <span className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                      End-to-End Multispectral ML Workflow
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                      100,000+ Pixel-Level Spectral Samples → Automated Classification
                    </span>
                  </div>

                  <ol className="flex flex-wrap items-stretch gap-2">
                    {exp.workflow.map((step, idx) => (
                      <li
                        key={step.id}
                        className="flex min-w-0 flex-1 basis-[145px] items-center gap-2"
                      >
                        <div className="flex h-full w-full flex-col justify-between rounded-lg border border-[#243044] bg-[#111827] p-3 transition-colors hover:border-[#60A5FA]/50">
                          <div className="flex items-center justify-between">
                            <span className="font-['JetBrains_Mono'] text-[10px] font-semibold text-[#60A5FA]">
                              0{idx + 1}
                            </span>
                            <span
                              className="pipeline-pulse h-1.5 w-1.5 rounded-full bg-[#A78BFA]"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-2 font-['Space_Grotesk'] text-xs font-semibold text-[#F8FAFC]">
                            {step.label}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-[#94A3B8]">
                            {step.detail}
                          </p>
                        </div>
                        {idx < exp.workflow.length - 1 && (
                          <ArrowRight
                            className="hidden h-3.5 w-3.5 shrink-0 text-[#60A5FA]/65 sm:block"
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
