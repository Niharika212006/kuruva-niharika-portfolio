import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { MonogramLogo } from './MonogramLogo';

export function Navbar() {
  const sectionIds = useMemo(
    () => portfolioData.navigation.map((item) => item.id),
    []
  );
  const activeId = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    if (!drawer.open) {
      drawer.showModal();
    }

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' as ScrollBehavior });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }, []);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    const drawer = drawerRef.current;
    if (!drawer?.open) return;

    if (!scroller || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      drawer.close();
      setDrawerOpen(false);
      return;
    }

    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = Math.max(0.001, 1 / Math.max(window.innerWidth, 320));

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99 && drawer.open) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );

    observer.observe(sheet);

    const handleScrollFallback = () => {
      if (CSS.supports('animation-timeline: scroll()')) return;
      const width = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    };

    scroller.addEventListener('scroll', handleScrollFallback, { passive: true });

    const handleCancel = (e: Event) => {
      if (e.cancelable) {
        e.preventDefault();
        closeDrawer();
      } else {
        setDrawerOpen(false);
      }
    };

    const handleClose = () => {
      setDrawerOpen(false);
    };

    drawer.addEventListener('cancel', handleCancel);
    drawer.addEventListener('close', handleClose);

    return () => {
      observer.disconnect();
      scroller.removeEventListener('scroll', handleScrollFallback);
      drawer.removeEventListener('cancel', handleCancel);
      drawer.removeEventListener('close', handleClose);
    };
  }, [closeDrawer]);

  const handleNavSelect = (id: string) => {
    closeDrawer();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#243044]/90 bg-[#080C16]/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-[#080C16]/60 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="group inline-flex items-center gap-3 rounded-lg py-1 pr-2 text-left transition-opacity hover:opacity-95"
            aria-label="Kuruva Niharika — Return to top"
          >
            <MonogramLogo size={36} className="shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <div className="hidden sm:block">
              <span className="block font-['Space_Grotesk'] text-sm font-semibold tracking-tight text-[#F8FAFC]">
                Kuruva Niharika
              </span>
              <span className="block font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                AI/ML &amp; Full-Stack
              </span>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {portfolioData.navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex min-h-9 items-center rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#60A5FA]/14 text-[#60A5FA]'
                          : 'text-[#94A3B8] hover:bg-[#111827] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={portfolioData.candidate.resumeUrl}
              download={portfolioData.candidate.resumeFileName}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#60A5FA] px-3.5 py-2 text-xs font-semibold text-[#080C16] shadow-sm shadow-[#60A5FA]/20 transition-all hover:bg-[#93C5FD] sm:px-4 sm:text-sm"
            >
              <ArrowDownToLine className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="hidden min-[380px]:inline">Download </span>Resume
              </span>
            </a>

            <button
              ref={openBtnRef}
              type="button"
              id="mobile-menu-open"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={openDrawer}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#243044] bg-[#111827] text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Native <dialog> Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Navigation menu"
        className="nav-drawer"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <nav ref={sheetRef} aria-label="Mobile" className="nav-drawer-sheet p-5">
            <div className="flex items-center justify-between border-b border-[#243044] pb-4">
              <div className="flex items-center gap-2.5">
                <MonogramLogo size={32} />
                <div>
                  <p className="font-['Space_Grotesk'] text-sm font-semibold text-[#F8FAFC]">
                    Kuruva Niharika
                  </p>
                  <p className="font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                    Portfolio Navigation
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close navigation menu"
                autoFocus
                onClick={closeDrawer}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#243044] bg-[#111827] text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="my-6 flex flex-col gap-1.5">
              {portfolioData.navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavSelect(item.id);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-11 items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#60A5FA]/35 bg-[#60A5FA]/12 text-[#60A5FA]'
                          : 'text-[#94A3B8] hover:bg-[#111827] hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-[#243044] pt-4">
              <a
                href={portfolioData.candidate.resumeUrl}
                download={portfolioData.candidate.resumeFileName}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#60A5FA] px-4 py-2.5 text-sm font-semibold text-[#080C16] hover:bg-[#93C5FD]"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
