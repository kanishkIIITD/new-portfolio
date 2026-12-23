import { ArrowUpRight, GraduationCap } from 'lucide-react';
import type { EducationItem, ExperienceItem } from '../types/portfolio';
import { GitHubIcon } from './icons/SocialIcons';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  education: EducationItem;
}

export function ExperienceSection({ experience, education }: ExperienceSectionProps) {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-line-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
            Background
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Experience &amp; Education
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Freelance full-stack engineering engagements and Computer Science foundation.
          </p>
        </div>

        {/* Vertical hairline timeline */}
        <ol className="relative mt-12 space-y-10 border-l border-line pl-6 sm:ml-2 sm:pl-8">
          {experience.map((item) => (
            <li key={item.id} className="relative">
              <span
                className="absolute -left-[24.5px] top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-canvas bg-accent sm:-left-[32.5px]"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-ink sm:text-lg">
                    {item.role}{' '}
                    <span className="font-normal text-muted">· {item.organization}</span>
                  </h3>
                  <div className="mt-0.5 font-mono text-[11px] text-muted">
                    {item.engagement}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted">{item.dateRange}</span>
              </div>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/90">{item.summary}</p>

              <ul className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed text-muted">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-line"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line-subtle bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 font-mono text-[11px]">
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent hover:underline"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                  {item.repoUrl ? (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted hover:text-ink"
                    >
                      <GitHubIcon className="h-3 w-3" />
                      <span>Repo</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          ))}

          {/* Education entry */}
          <li className="relative">
            <span
              className="absolute -left-[24.5px] top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-line bg-surface sm:-left-[32.5px]"
              aria-hidden="true"
            />
            <div className="rounded-lg border border-line bg-surface p-5 sm:p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-ink">{education.degree}</h3>
                    <p className="mt-0.5 text-sm text-muted">{education.institution}</p>
                  </div>
                </div>
                <div className="shrink-0 font-mono text-xs text-muted sm:text-right">
                  <div>{education.dateRange}</div>
                  <div className="mt-0.5 text-[11px]">{education.location}</div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded border border-line-subtle bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
