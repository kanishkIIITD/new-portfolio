import type { Project } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  featuredProjects: Project[];
  sideExperiments: Project[];
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({
  featuredProjects,
  sideExperiments,
  onSelectProject,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className="scroll-mt-16 border-b border-line-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
            Selected Work
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Every claim, stack tag, and architecture diagram below is verified directly against the
            source repositories — including honest trade-offs and known limitations.
          </p>
        </div>

        <div className="mt-10 space-y-6 sm:mt-12 sm:space-y-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenDetails={onSelectProject} />
          ))}
        </div>

        {sideExperiments.length > 0 ? (
          <div className="mt-14 pt-10 border-t border-line-subtle">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                Side Experiment
              </div>
              <span className="font-mono text-[11px] text-muted">
                Optional systems study · separate from core web/backend work
              </span>
            </div>

            <div className="space-y-4">
              {sideExperiments.map((experiment) => (
                <ProjectCard
                  key={experiment.id}
                  project={experiment}
                  onOpenDetails={onSelectProject}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
