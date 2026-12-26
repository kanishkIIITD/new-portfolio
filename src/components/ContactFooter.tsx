import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, FileText, Mail } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { SocialIcon } from './icons/SocialIcons';

interface ContactFooterProps {
  profile: Profile;
}

export function ContactFooter({ profile }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    }
  }, [profile.email]);

  const externalLinks = profile.socialLinks.filter((link) => link.id !== 'email');

  return (
    <>
      <section id="contact" className="scroll-mt-16 py-20 sm:py-24">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-line bg-surface p-7 shadow-card sm:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                  Contact
                </div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  Open to software engineering roles.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Reach out directly for full-stack, backend, or systems engineering opportunities.
                  Always happy to walk through any repository or architectural trade-off in depth.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span className="font-mono text-xs sm:text-sm">
                    {copied ? 'Email copied' : profile.email}
                  </span>
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-hover"
                >
                  <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-hover"
                >
                  <FileText className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-subtle pt-6">
              {externalLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink"
                >
                  <SocialIcon platform={link.id} className="h-3.5 w-3.5" />
                  <span>{link.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line-subtle bg-canvas py-8">
        <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-3 px-5 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <div className="font-mono">
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </div>
          <div className="font-mono text-[11px]">
            Built with React, TypeScript, Vite &amp; Tailwind CSS
          </div>
        </div>
      </footer>

      {/* Accessible copied feedback toast */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-200 ${
          copied ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        {copied ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs font-medium text-ink shadow-modal">
            <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>Copied {profile.email} to clipboard</span>
          </div>
        ) : null}
      </div>
    </>
  );
}
