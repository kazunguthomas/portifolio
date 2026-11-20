import { useState } from 'react';
import { SKILL_METRICS, SOFT_SKILLS } from '../data/portfolioData';

type SkillFilter = 'all' | 'languages' | 'cloud' | 'design';

const FILTER_OPTIONS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'languages', label: 'Languages & Web' },
  { id: 'cloud', label: 'Cloud, Tools & ICT' },
  { id: 'design', label: 'Design & Leadership' },
];

export default function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const visibleSkills =
    filter === 'all'
      ? SKILL_METRICS
      : SKILL_METRICS.filter((skill) => skill.category === filter);

  return (
    <section
      id="skills"
      className="bg-[var(--bg-subtle)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-text)]">02. Technical Stack</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl [text-wrap:balance]">
              Languages, cloud foundations &amp; creative tooling
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Hands-on fluency across full-stack software engineering, modern AI-assisted developer
              workflows, AWS cloud concepts, and print-ready visual design.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Progress Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {visibleSkills.map((skill) => (
            <div
              key={skill.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-200"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {skill.name}
                </h3>
                <span className="font-mono text-sm font-semibold text-[var(--accent-text)] tabular-nums shrink-0">
                  {skill.proficiency}%
                </span>
              </div>

              <div
                className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                role="progressbar"
                aria-valuenow={skill.proficiency}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <div
                  className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-300"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {skill.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>

        {/* Additional & Soft Skills Strip */}
        <div className="mt-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 transition-colors duration-200">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="shrink-0">
              <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                Professional &amp; Interpersonal Strengths
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Core traits supporting engineering teams &amp; student cohorts
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] lg:text-right">
              {SOFT_SKILLS.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
