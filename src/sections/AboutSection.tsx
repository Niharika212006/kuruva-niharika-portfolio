import { BrainCircuit, Compass, Layers, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { portfolioData, type FocusCard } from '../data/portfolio';

const iconMap: Record<FocusCard['icon'], typeof BrainCircuit> = {
  brain: BrainCircuit,
  sparkles: Sparkles,
  layers: Layers,
  compass: Compass,
};

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#243044]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
            About Me
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {portfolioData.about.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative */}
          <Reveal className="space-y-4 lg:col-span-5">
            {portfolioData.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-[#CBD5E1]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* 4 Focus Cards */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-7">
            {portfolioData.about.focusCards.map((card, index) => {
              const Icon = iconMap[card.icon];
              const isBlue = card.accent === 'blue';
              return (
                <Reveal key={card.id} delay={index * 0.05}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[#243044] bg-[#111827] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA]/50 sm:p-6">
                    <div>
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isBlue
                            ? 'border-[#60A5FA]/35 bg-[#60A5FA]/10 text-[#60A5FA]'
                            : 'border-[#A78BFA]/35 bg-[#A78BFA]/10 text-[#A78BFA]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-semibold text-[#F8FAFC]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {card.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
