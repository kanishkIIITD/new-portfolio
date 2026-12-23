import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Info, X } from 'lucide-react';
import type { ArchitectureDiagramId, Project } from '../types/portfolio';
import { ArchitectureDiagram } from './diagrams/ArchitectureDiagram';
import { GitHubIcon } from './icons/SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface ModalContentProps {
  project: Project;
  onClose: () => void;
}

function ProjectModalContent({ project, onClose }: ModalContentProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeDiagram, setActiveDiagram] = useState<ArchitectureDiagramId>(
    project.diagrams[0]?.id ?? project.previewDiagram,
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const selectedDiagram =
    project.diagrams.find((d) => d.id === activeDiagram) ?? project.diagrams[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <div
        className="animate-fade-in fixed inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div
        ref={panelRef}
        className="animate-drawer-in relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-line bg-canvas shadow-modal"
      >
        {/* Sticky drawer header */}
        <div className="flex items-start justify-between gap-4 border-b border-line bg-canvas/95 px-6 py-5 backdrop-blur-sm sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted">
              <span className="font-medium text-accent">{project.index}</span>
              <span className="text-line">/</span>
              <span className="uppercase tracking-[0.06em]">{project.category}</span>
              <span className="text-line">/</span>
              <span>{project.timeframe}</span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close architecture breakdown"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent/60 hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {/* Code-verified specifications grid */}
          <section aria-label="Verified specifications">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              Verified Specifications
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="bg-surface px-4 py-3">
                  <div className="font-mono text-[10px] text-muted">{metric.label}</div>
                  <div className="mt-1 font-mono text-xs font-medium text-ink">{metric.value}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Architecture diagram viewer */}
          {selectedDiagram ? (
            <section className="mt-8" aria-label="Architecture diagram">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Architecture Diagram
                </h3>

                {project.diagrams.length > 1 ? (
                  <div
                    role="tablist"
                    aria-label="Switch diagram view"
                    className="inline-flex rounded-md border border-line bg-surface p-0.5"
                  >
                    {project.diagrams.map((tab) => {
                      const isSelected = tab.id === selectedDiagram.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setActiveDiagram(tab.id)}
                          className={`rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                            isSelected ? 'bg-accent-solid text-white' : 'text-muted hover:text-ink'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>

              <div className="diagram-grid mt-3 overflow-x-auto rounded-lg border border-line p-4 sm:p-5">
                <ArchitectureDiagram
                  id={selectedDiagram.id}
                  className="mx-auto h-auto w-full min-w-[560px]"
                />
              </div>
              <p className="mt-1.5 font-mono text-[10px] text-muted sm:hidden">
                Scroll horizontally to inspect the full diagram.
              </p>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
                {selectedDiagram.caption}
              </p>
            </section>
          ) : null}

          {/* Code-level breakdown */}
          <section className="mt-8 space-y-6" aria-label="Implementation breakdown">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              Code-Level Implementation
            </h3>

            {project.architectureSections.map((section) => (
              <div key={section.heading} className="rounded-lg border border-line bg-surface p-5">
                <h4 className="text-sm font-semibold text-ink">{section.heading}</h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Engineering trade-offs & honest notes */}
          <section className="mt-8" aria-label="Trade-offs and implementation notes">
            <div className="rounded-lg border border-line bg-surface/70 p-5">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink">
                  Trade-offs, Scope &amp; Hardening Notes
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted sm:text-sm">
                {project.tradeoffs.map((note) => (
                  <li key={note} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted/60"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Stack summary */}
          <section className="mt-8" aria-label="Technologies used">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">Stack</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky drawer footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas/95 px-6 py-4 backdrop-blur-sm sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
              >
                <span>{project.liveLabel ?? 'Open Live Demo'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-hover"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>View on GitHub</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[11px] text-muted transition-colors hover:text-ink"
          >
            Esc to close
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;
  return <ProjectModalContent key={project.id} project={project} onClose={onClose} />;
}
