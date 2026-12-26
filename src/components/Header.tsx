import { useEffect, useRef, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import type { Profile } from '../types/portfolio';
import { scrollToSection, scrollToTop } from '../utils/scroll';

interface HeaderProps {
  profile: Profile;
}

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ profile }: HeaderProps) {
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Deterministic scroll spy (works reliably on tall sections in both directions)
  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 12);

      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Highlight Contact when scrolled to the bottom of the page
      if (scrollY + viewportHeight >= docHeight - 24 && docHeight > viewportHeight) {
        setActiveSection('contact');
        return;
      }

      // Probe line comfortably below the 64px sticky header
      const probeY = Math.min(viewportHeight * 0.32, 240);
      let current = '';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('load', scheduleUpdate);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('load', scheduleUpdate);
    };
  }, []);

  // Close mobile menu on Escape or when widening past md breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const nextThemeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-line bg-canvas/85 backdrop-blur-md'
          : 'border-line-subtle/70 bg-canvas/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-container items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* Left: Monogram + Name + Status */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group flex items-center gap-3 whitespace-nowrap rounded-md text-left focus-visible:outline-none"
          aria-label={`${profile.name} — back to top`}
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface font-mono text-xs font-semibold tracking-tight text-ink transition-colors group-hover:border-accent/60">
            {profile.monogram}
            <span
              className="absolute -right-1 -top-1 flex h-2.5 w-2.5 items-center justify-center"
              title={profile.statusText}
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full border border-canvas bg-emerald-500" />
            </span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-ink">{profile.name}</span>
            <span className="mt-1 hidden font-mono text-[10px] text-muted sm:inline">
              {profile.statusText}
            </span>
          </div>
        </button>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-surface text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  className={`pointer-events-none absolute inset-x-3 -bottom-px h-px rounded-full bg-accent transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}

          <span className="mx-2 h-4 w-px bg-line" aria-hidden="true" />

          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink shadow-card transition-colors hover:border-accent/60 hover:bg-surface-hover"
          >
            <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={nextThemeLabel}
            aria-pressed={!isDark}
            title={nextThemeLabel}
            className="relative ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/60 hover:text-ink"
          >
            <Sun
              className={`h-4 w-4 transition-all duration-200 ${
                isDark
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'pointer-events-none absolute -rotate-90 scale-0 opacity-0'
              }`}
              aria-hidden="true"
            />
            <Moon
              className={`h-4 w-4 transition-all duration-200 ${
                isDark
                  ? 'pointer-events-none absolute rotate-90 scale-0 opacity-0'
                  : 'rotate-0 scale-100 opacity-100'
              }`}
              aria-hidden="true"
            />
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={nextThemeLabel}
            aria-pressed={!isDark}
            title={nextThemeLabel}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/60 hover:text-ink"
          >
            <Sun
              className={`h-4 w-4 transition-all duration-200 ${
                isDark
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'pointer-events-none absolute -rotate-90 scale-0 opacity-0'
              }`}
              aria-hidden="true"
            />
            <Moon
              className={`h-4 w-4 transition-all duration-200 ${
                isDark
                  ? 'pointer-events-none absolute rotate-90 scale-0 opacity-0'
                  : 'rotate-0 scale-100 opacity-100'
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:bg-surface-hover"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu */}
      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="animate-fade-in border-t border-line bg-canvas px-5 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => {
                    setMobileOpen(false);
                    scrollToSection(item.id);
                  }}
                  className={`w-full rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-surface text-ink'
                      : 'text-muted hover:bg-surface hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60"
            >
              <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>View Resume</span>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
