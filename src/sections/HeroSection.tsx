import { ArrowDownToLine, ArrowRight, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolio';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#243044]/70 pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-20"
    >
      {/* Subtle ambient lighting via cheap radial gradients (no expensive blur filters) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(420px circle at 25% 12%, rgba(96, 165, 250, 0.11), transparent 70%), radial-gradient(380px circle at 82% 80%, rgba(167, 139, 250, 0.10), transparent 70%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Intro & Actions */}
        <div className="min-w-0 lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#243044] bg-[#101827]/90 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#60A5FA]" aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.18em] text-[#60A5FA]">
              {portfolioData.hero.introLabel}
            </span>
          </div>

          <h1 className="mt-5 font-['Space_Grotesk'] text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            {portfolioData.hero.heading}
          </h1>

          <p className="mt-3 font-['Space_Grotesk'] text-xl font-medium text-[#CBD5E1] sm:text-2xl">
            {portfolioData.hero.title}
          </p>

          <p className="mt-4 bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#A78BFA] bg-clip-text font-['Space_Grotesk'] text-lg font-semibold text-transparent sm:text-xl">
            {portfolioData.hero.tagline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-[17px]">
            {portfolioData.hero.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              {portfolioData.candidate.location}
            </span>
            <span>B.Tech CSE (AI &amp; ML) · Expected {portfolioData.candidate.expectedGraduation}</span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#60A5FA] px-5 py-2.5 text-sm font-semibold text-[#080C16] shadow-lg shadow-[#60A5FA]/20 transition-all hover:bg-[#93C5FD]"
            >
              <span>{portfolioData.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={portfolioData.candidate.resumeUrl}
              download={portfolioData.candidate.resumeFileName}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#243044] bg-[#111827] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
            >
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              <span>{portfolioData.hero.secondaryCta}</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#243044] bg-transparent px-4 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC]"
            >
              <span>{portfolioData.hero.tertiaryCta}</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-3">
            <span className="font-['JetBrains_Mono'] text-xs text-[#94A3B8]">Connect:</span>
            <a
              href={portfolioData.candidate.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kuruva Niharika on GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#243044] bg-[#101827] text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.candidate.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kuruva Niharika on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#243044] bg-[#101827] text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolioData.candidate.email}`}
              aria-label={`Email Kuruva Niharika at ${portfolioData.candidate.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#243044] bg-[#101827] text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Editorial Portrait Frame */}
        <div className="mx-auto w-full max-w-md min-w-0 lg:col-span-5 lg:max-w-none">
          <div className="relative rounded-2xl border border-[#243044] bg-gradient-to-b from-[#111827] to-[#0B1120] p-3 shadow-2xl shadow-black/50">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#243044]/80 bg-[#0D1426]">
              {!imgError ? (
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/images/niharika-portrait-640.webp 640w, /images/niharika-portrait-1024.webp 1024w"
                    sizes="(max-width: 1023px) 360px, 480px"
                  />
                  <img
                    src="/images/niharika-portrait.jpg"
                    alt={portfolioData.candidate.portraitAlt}
                    width={640}
                    height={640}
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#0D1426] p-8 text-center">
                  <span className="font-['Space_Grotesk'] text-6xl font-bold tracking-tight text-[#60A5FA]">
                    {portfolioData.candidate.monogram}
                  </span>
                  <span className="mt-3 font-['JetBrains_Mono'] text-xs uppercase tracking-widest text-[#94A3B8]">
                    {portfolioData.candidate.fullName}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#243044]/80 bg-[#080C16]/90 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-['Space_Grotesk'] text-sm font-semibold text-[#F8FAFC]">
                  {portfolioData.candidate.fullName}
                </p>
                <p className="truncate font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                  KARE · CSE (AI &amp; ML) · 2023–2027
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-[#60A5FA]/35 bg-[#60A5FA]/10 px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] font-medium text-[#60A5FA]">
                CGPA {portfolioData.candidate.cgpa}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
