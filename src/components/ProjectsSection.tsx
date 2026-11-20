import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderKanban, X } from 'lucide-react';
import { PROJECTS, type ProjectShowcase } from '../data/portfolioData';

type ProjectFilter = 'All' | ProjectShowcase['category'];

const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Full-Stack', 'Cloud & AI', 'Training', 'Design'];

function ProjectImage({ project, aspectClass }: { project: ProjectShowcase; aspectClass: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden bg-slate-900 ${aspectClass}`}>
      {!imgError ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-center text-slate-300">
          <FolderKanban className="h-8 w-8 text-blue-400" aria-hidden="true" />
          <p className="mt-2 font-display text-sm font-semibold text-white">{project.title}</p>
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectShowcase | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="bg-[var(--bg-subtle)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-text)]">04. Portfolio</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl [text-wrap:balance]">
              Selected engineering, cloud &amp; training work
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Real-world technical deliverables across full-stack MERN/PERN systems, AWS cloud
              foundations, coding bootcamp instruction, and commercial brand print design.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter portfolio items by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2x2 Media-First Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left transition-colors duration-150 hover:border-blue-500/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="relative w-full overflow-hidden border-b border-[var(--border-subtle)]">
                <ProjectImage project={project} aspectClass="aspect-[4/3]" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#040B14]/75 via-[#040B14]/30 to-transparent"
                />
                <span className="absolute bottom-3 left-4 font-mono text-xs font-medium text-white/95">
                  {project.category} · {project.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <span className="text-xs text-[var(--text-muted)] truncate">
                    {project.stack.join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] shrink-0">
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox / Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <ProjectImage project={selectedProject} aspectClass="aspect-[16/10]" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#040B14]/85 text-white transition-colors hover:bg-[#040B14]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--accent-text)]">
                  {selectedProject.category}
                </span>
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                <span>{selectedProject.context}</span>
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedProject.summary}
              </p>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Architecture &amp; Execution Highlights
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                  {selectedProject.architectureHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Stack:{' '}
                  <span className="text-[var(--text-primary)]">
                    {selectedProject.stack.join(' · ')}
                  </span>
                </p>

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap"
                >
                  <span>Discuss Similar Work</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
