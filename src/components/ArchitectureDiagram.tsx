import { ArrowRight } from 'lucide-react';
import type { ArchitectureLayer } from '../data/portfolio';

interface ArchitectureDiagramProps {
  title?: string;
  subtitle?: string;
  layers: ArchitectureLayer[];
  compact?: boolean;
}

const accentStyles: Record<NonNullable<ArchitectureLayer['accent']>, string> = {
  blue: 'border-[#60A5FA]/35 bg-[#60A5FA]/[0.07] text-[#93C5FD]',
  violet: 'border-[#A78BFA]/35 bg-[#A78BFA]/[0.07] text-[#C4B5FD]',
  emerald: 'border-emerald-400/35 bg-emerald-400/[0.07] text-emerald-300',
  slate: 'border-[#243044] bg-[#111827] text-[#E2E8F0]',
};

export function ArchitectureDiagram({
  title,
  subtitle,
  layers,
  compact = false,
}: ArchitectureDiagramProps) {
  return (
    <figure className="rounded-xl border border-[#243044] bg-[#0B1120]/90 p-4 sm:p-5">
      {(title || subtitle) && (
        <figcaption className="mb-4 flex flex-col gap-1 border-b border-[#243044]/70 pb-3">
          {title && (
            <span className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
              {title}
            </span>
          )}
          {subtitle && (
            <span className="text-xs leading-relaxed text-[#94A3B8]">{subtitle}</span>
          )}
        </figcaption>
      )}

      <ol
        className={`flex flex-wrap items-stretch gap-2 ${
          compact ? 'sm:gap-2' : 'sm:gap-2.5'
        }`}
      >
        {layers.map((layer, index) => {
          const styleClass = accentStyles[layer.accent ?? 'slate'];
          return (
            <li key={layer.id} className="flex min-w-0 flex-1 basis-[140px] items-center gap-2">
              <div
                className={`flex h-full w-full flex-col justify-between rounded-lg border px-3 py-2.5 transition-colors hover:border-[#60A5FA]/60 ${styleClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-wider opacity-75">
                    0{index + 1}
                  </span>
                  <span
                    className="pipeline-pulse h-1.5 w-1.5 rounded-full bg-current"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-1.5">
                  <p className="font-['Space_Grotesk'] text-xs font-semibold leading-snug text-[#F8FAFC]">
                    {layer.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#94A3B8]">
                    {layer.subtitle}
                  </p>
                </div>
              </div>

              {index < layers.length - 1 && (
                <ArrowRight
                  className="hidden h-3.5 w-3.5 shrink-0 text-[#60A5FA]/65 sm:block"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
