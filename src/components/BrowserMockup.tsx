import { ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { useState } from 'react';
import type { ProjectScreenshot } from '../data/portfolio';

interface BrowserMockupProps {
  screenshots: ProjectScreenshot[];
  urlLabel: string;
}

export function BrowserMockup({ screenshots, urlLabel }: BrowserMockupProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (screenshots.length === 0) return null;

  const current = screenshots[activeIndex] ?? screenshots[0];
  const hasMultiple = screenshots.length > 1;

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % screenshots.length);

  return (
    <div className="overflow-hidden rounded-xl border border-[#243044] bg-[#0B101D] shadow-2xl shadow-black/45">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#243044] bg-[#101827] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#334155]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#334155]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#334155]" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center">
          <div className="inline-flex max-w-full items-center gap-1.5 truncate rounded-md border border-[#243044] bg-[#080C16] px-3 py-1 font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
            <Lock className="h-3 w-3 shrink-0 text-emerald-400" aria-hidden="true" />
            <span className="truncate">{urlLabel}</span>
          </div>
        </div>

        {hasMultiple && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous application screenshot"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#243044] bg-[#080C16] text-[#94A3B8] transition-colors hover:border-[#60A5FA]/60 hover:text-[#F8FAFC]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[2.5rem] text-center font-['JetBrains_Mono'] text-[11px] text-[#94A3B8] tabular-nums">
              {activeIndex + 1}/{screenshots.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next application screenshot"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#243044] bg-[#080C16] text-[#94A3B8] transition-colors hover:border-[#60A5FA]/60 hover:text-[#F8FAFC]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Role/View selector pills when multiple screenshots */}
      {hasMultiple && (
        <div
          className="flex flex-wrap gap-1.5 border-b border-[#243044]/80 bg-[#0D1424] px-3 py-2"
          role="tablist"
          aria-label="Application view switcher"
        >
          {screenshots.map((shot, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-md px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] transition-colors ${
                  isSelected
                    ? 'bg-[#60A5FA]/15 text-[#60A5FA] ring-1 ring-[#60A5FA]/40'
                    : 'text-[#94A3B8] hover:bg-[#111827] hover:text-[#F8FAFC]'
                }`}
              >
                {shot.roleTag ?? `View ${idx + 1}`}
              </button>
            );
          })}
        </div>
      )}

      {/* Screenshot viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080C16]">
        {screenshots.map((shot, idx) => {
          const isVisible = idx === activeIndex;
          return (
            <img
              key={shot.id}
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              fetchPriority={idx === 0 ? undefined : 'low'}
              className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
                isVisible ? 'relative opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'
              }`}
              aria-hidden={!isVisible}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#243044]/80 bg-[#0D1424] px-3.5 py-2">
        <p className="truncate text-xs text-[#94A3B8]">{current.caption}</p>
        <span className="shrink-0 font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-emerald-400">
          Verified Capture
        </span>
      </div>
    </div>
  );
}
