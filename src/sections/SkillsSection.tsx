import {
  Code2,
  Cpu,
  Database,
  Layout,
  Network,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { portfolioData, type SkillCategory } from '../data/portfolio';

const categoryIcons: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  sparkles: Sparkles,
  server: Server,
  layout: Layout,
  database: Database,
  network: Network,
  wrench: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[#243044]/70 bg-[#0B101D]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
            Technical Skills
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {portfolioData.skills.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          {portfolioData.skills.categories.map((category, index) => {
            const Icon = categoryIcons[category.icon];
            const isViolet =
              category.icon === 'sparkles' || category.icon === 'server';

            return (
              <Reveal
                key={category.id}
                delay={index * 0.03}
                className={category.colSpan ?? ''}
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#243044] bg-[#111827] p-5 transition-colors hover:border-[#60A5FA]/50 sm:p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isViolet
                            ? 'border-[#A78BFA]/35 bg-[#A78BFA]/10 text-[#A78BFA]'
                            : 'border-[#60A5FA]/35 bg-[#60A5FA]/10 text-[#60A5FA]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#F8FAFC] sm:text-lg">
                        {category.title}
                      </h3>
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg border border-[#243044] bg-[#0B1120] px-3 py-1.5 font-['JetBrains_Mono'] text-xs text-[#E2E8F0] transition-colors hover:border-[#60A5FA]/45 hover:text-[#93C5FD]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
