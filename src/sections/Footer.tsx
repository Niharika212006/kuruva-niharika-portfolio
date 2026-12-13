import { ArrowUp, Mail } from 'lucide-react';
import { MonogramLogo } from '../components/MonogramLogo';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <footer className="bg-[#080C16] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <MonogramLogo size={34} />
          <div>
            <p className="font-['Space_Grotesk'] text-sm font-semibold text-[#F8FAFC]">
              {portfolioData.footer.name}
            </p>
            <p className="text-xs text-[#94A3B8]">{portfolioData.footer.tagline}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={portfolioData.candidate.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#243044] bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolioData.candidate.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#243044] bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${portfolioData.candidate.email}`}
            aria-label="Send email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#243044] bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#243044] bg-[#111827] px-3 py-1.5 font-['JetBrains_Mono'] text-xs text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[#243044]/60 px-4 pt-6 sm:px-6 lg:px-8">
        <p className="font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
          &copy; {CURRENT_YEAR} {portfolioData.footer.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
