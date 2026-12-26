import { ArrowDownRight, FileText } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { scrollToSection } from '../utils/scroll';
import { SocialIcon } from './icons/SocialIcons';

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-line-subtle bg-canvas pb-16 pt-16 sm:pb-20 sm:pt-24"
    >
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] font-medium text-muted shadow-card">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>{profile.eyebrow}</span>
            <span className="text-line" aria-hidden="true">
              /
            </span>
            <span>{profile.location}</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.85rem] sm:leading-[1.09]">
            {profile.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 rounded-md bg-accent-solid px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink shadow-card transition-colors hover:border-accent/60 hover:bg-surface-hover"
            >
              <FileText className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>View Resume</span>
            </a>
          </div>

          {/* Social icon links */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {profile.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                aria-label={`${link.label} (${link.handle})`}
                className="inline-flex items-center gap-1.5 rounded-md border border-transparent px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
              >
                <SocialIcon platform={link.id} className="h-3.5 w-3.5" />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Verified engineering footprint strip (strictly code-verified counts) */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:mt-16 lg:grid-cols-4">
          {profile.heroStats.map((stat) => (
            <div key={stat.label} className="bg-surface px-5 py-4">
              <div className="font-mono text-2xl font-medium tracking-tight text-ink">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-ink/90">{stat.label}</div>
              {stat.detail ? (
                <div className="mt-0.5 font-mono text-[10px] text-muted">{stat.detail}</div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
