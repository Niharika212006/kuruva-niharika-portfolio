import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { portfolioData, type ImpactMetric } from '../data/portfolio';

function AnimatedMetricValue({ metric }: { metric: ImpactMetric }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(metric.value);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !inView || hasAnimated) return;

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(metric.value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(metric.value);
        setHasAnimated(true);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [hasAnimated, inView, metric.value, prefersReducedMotion]);

  if (metric.displayOverride) {
    return <span className="tabular-nums">{metric.displayOverride}</span>;
  }

  const activeValue = prefersReducedMotion ? metric.value : displayValue;
  const formatted =
    metric.decimals !== undefined
      ? activeValue.toFixed(metric.decimals)
      : Math.round(activeValue).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {metric.prefix ?? ''}
      {formatted}
      {metric.suffix ?? ''}
    </span>
  );
}

export function ImpactSection() {
  return (
    <section
      aria-label="Verified Engineering and Academic Metrics"
      className="border-b border-[#243044]/70 bg-[#0A0F1D]/80 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {portfolioData.impactMetrics.map((metric) => (
            <div
              key={metric.id}
              className="group rounded-xl border border-[#243044] bg-[#111827]/85 p-4 transition-colors hover:border-[#60A5FA]/50"
            >
              <p className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                <span className="bg-gradient-to-r from-[#F8FAFC] to-[#93C5FD] bg-clip-text text-transparent">
                  <AnimatedMetricValue metric={metric} />
                </span>
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#E2E8F0] sm:text-sm">
                {metric.label}
              </p>
              <p className="mt-1 font-['JetBrains_Mono'] text-[11px] leading-snug text-[#94A3B8]">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
