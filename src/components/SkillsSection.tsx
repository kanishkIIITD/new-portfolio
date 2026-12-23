import type { SkillGroup } from '../types/portfolio';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
  foundations: string[];
}

export function SkillsSection({ skillGroups, foundations }: SkillsSectionProps) {
  return (
    <section id="stack" className="scroll-mt-16 border-b border-line-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
            Capabilities
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Technical Stack
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Technologies verified directly in production code, side projects, and this portfolio.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.id} className="bg-surface p-6">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line-subtle bg-canvas px-2.5 py-1 font-mono text-xs text-ink/90 transition-colors hover:border-accent/50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core CS foundations row */}
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3.5">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            CS Foundations
          </span>
          {foundations.map((topic) => (
            <span
              key={topic}
              className="rounded border border-line-subtle bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-muted"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
