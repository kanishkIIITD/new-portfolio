import { ArrowUpRight, Layers, Maximize2 } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { ArchitectureDiagram } from './diagrams/ArchitectureDiagram';
import { GitHubIcon } from './icons/SocialIcons';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  if (project.isSideExperiment) {
    return (
      <article className="group rounded-xl border border-line bg-surface p-5 shadow-card transition-colors duration-200 hover:border-accent/40 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-muted">
              <span className="text-accent">{project.index}</span>
              <span className="text-line">/</span>
              <span className="uppercase tracking-[0.06em]">{project.category}</span>
              <span className="text-line">/</span>
              <span>{project.timeframe}</span>
            </div>

            <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.problem}</p>

            {project.note ? (
              <p className="mt-3 rounded-md border border-line-subtle bg-canvas px-3 py-2 font-mono text-[11px] leading-relaxed text-muted">
                {project.note}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-line-subtle bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-stretch">
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-hover"
            >
              <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Architecture &amp; Details</span>
            </button>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-line bg-transparent px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-line hover:bg-surface-hover hover:text-ink"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Source Code</span>
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-line bg-surface shadow-card transition-colors duration-200 hover:border-accent/40">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left narrative column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-muted">
              <span className="font-medium text-accent">{project.index}</span>
              <span className="text-line">/</span>
              <span className="uppercase tracking-[0.06em]">{project.category}</span>
              <span className="text-line">/</span>
              <span>{project.timeframe}</span>
            </div>

            <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-muted">{project.subtitle}</p>

            <p className="mt-4 text-sm leading-relaxed text-ink/90">{project.problem}</p>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/80"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-line-subtle bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Card actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line-subtle pt-5">
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3.5 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Architecture &amp; Implementation</span>
            </button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-hover"
              >
                <span>{project.liveLabel ?? 'Live Demo'}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </a>
            ) : null}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-transparent px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:bg-surface-hover hover:text-ink"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Source</span>
            </a>
          </div>
        </div>

        {/* Right architecture preview column */}
        <div className="flex flex-col border-t border-line lg:col-span-5 lg:border-l lg:border-t-0">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="diagram-grid group/preview relative flex flex-1 flex-col justify-between p-4 text-left transition-colors hover:bg-surface-hover sm:p-5"
            aria-label={`Open full architecture diagram and implementation breakdown for ${project.title}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                {project.diagrams[0]?.label ?? 'Architecture'}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover/preview:border-accent/60 group-hover/preview:text-ink">
                <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                <span>Inspect</span>
              </span>
            </div>

            <div className="my-4 w-full">
              <ArchitectureDiagram id={project.previewDiagram} className="h-auto w-full" />
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-line-subtle pt-3">
              {project.metrics.slice(0, 4).map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <div className="truncate font-mono text-[10px] text-muted">{metric.label}</div>
                  <div className="truncate font-mono text-xs font-medium text-ink">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </button>
        </div>
      </div>
    </article>
  );
}
