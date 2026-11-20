import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { CORE_PILLARS, IMAGES, PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const [portraitError, setPortraitError] = useState(false);

  const leftFacts = [
    { label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone}`, mono: true },
    { label: 'City', value: PROFILE.location },
    { label: 'Education', value: "Murang'a University (ICT)" },
  ];

  const rightFacts = [
    { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: 'Cloud Cert', value: 'AWS Certified Cloud Practitioner' },
    { label: 'Availability', value: 'Open to Full-Time & Contract' },
  ];

  return (
    <section
      id="about"
      className="bg-[var(--bg-page)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[var(--accent-text)]">01. About</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl [text-wrap:balance]">
            Software Development Trainer &amp; Full-Stack ICT Specialist
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.summary}
          </p>
        </div>

        {/* Classic iPortfolio 2-Column Portrait + Personal Details Split */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Portrait Image Container */}
          <div className="lg:col-span-4">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]">
              {!portraitError ? (
                <img
                  src={IMAGES.portrait}
                  alt="Thomas Kazungu Kenga, Software Development Trainer and ICT Specialist"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-slate-900 p-8 text-center">
                  <span className="font-display text-4xl font-bold text-blue-400">TK</span>
                  <span className="mt-2 text-sm text-slate-300">{PROFILE.fullName}</span>
                </div>
              )}
            </div>
          </div>

          {/* Structured Bio & Personal Details */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Full-Stack Engineering, Mentorship &amp; Cloud Solutions
              </h3>
              <p className="mt-3 text-sm italic leading-relaxed text-[var(--text-secondary)]">
                Dedicated problem-solver and lifelong learner committed to delivering high-impact
                ICT systems and mentoring the next generation of production software engineers.
              </p>

              {/* iPortfolio 2-Column Facts List */}
              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-b border-[var(--border-subtle)] py-6 sm:grid-cols-2">
                <ul className="space-y-3.5 text-sm">
                  {leftFacts.map((item) => (
                    <li key={item.label} className="flex items-start gap-2">
                      <ChevronRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <div>
                        <strong className="font-semibold text-[var(--text-primary)]">
                          {item.label}:{' '}
                        </strong>
                        {item.href ? (
                          <a
                            href={item.href}
                            className={`text-[var(--accent-text)] hover:underline ${
                              item.mono ? 'font-mono tabular-nums' : ''
                            }`}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-[var(--text-secondary)]">{item.value}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <ul className="space-y-3.5 text-sm">
                  {rightFacts.map((item) => (
                    <li key={item.label} className="flex items-start gap-2">
                      <ChevronRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <strong className="font-semibold text-[var(--text-primary)]">
                          {item.label}:{' '}
                        </strong>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-[var(--accent-text)] hover:underline break-all"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-[var(--text-secondary)]">{item.value}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 4 Core Competency Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CORE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5 transition-colors duration-200"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
                      {pillar.index}
                    </span>
                    <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
