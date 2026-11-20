import { useEffect, useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  RESUME_DOWNLOAD_FILENAME,
  RESUME_PDF_PATH,
} from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/downloadResume';

export default function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    await triggerResumeDownload();
  };

  return (
    <section
      id="resume"
      className="bg-[var(--bg-page)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-text)]">03. Curriculum Vitae</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl [text-wrap:balance]">
              Education, certifications &amp; work experience
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
            >
              <Eye className="h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <span>Preview Original CV</span>
            </button>

            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              onClick={handleDownload}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Two-Column Editorial Resume Grid */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Summary + Education & Certifications */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Executive Summary
              </h3>
              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-6">
                <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--accent-text)]">
                  Software Development Trainer · ICT Specialist · AWS Cloud Practitioner
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Mentoring full-stack cohorts on MERN &amp; PERN architectures while delivering
                  resilient ICT infrastructure, AI automation, and visual communication workflows.
                </p>
                <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)] font-mono tabular-nums">
                  {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Education &amp; Certifications
              </h3>
              <div className="mt-4 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                {EDUCATION.map((item) => (
                  <article key={item.id} className="py-5">
                    <p className="text-xs font-semibold text-[var(--accent-text)]">{item.type}</p>
                    <h4 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                      {item.credential}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                      {item.institution}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.focus}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Chronological Work Experience */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Professional Experience
            </h3>

            <div className="mt-4 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {EXPERIENCE.map((job) => (
                <article key={job.id} className="py-6 first:pt-5 last:pb-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {job.role}
                    </h4>
                    <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums shrink-0">
                      {job.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {job.organization}{' '}
                    <span aria-hidden="true" className="mx-1.5 text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="text-[var(--text-muted)]">{job.location}</span>
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {job.achievements.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Original CV PDF Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-preview-title"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-5 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-4 w-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                <h3
                  id="cv-preview-title"
                  className="font-display text-sm font-semibold text-[var(--text-primary)] truncate"
                >
                  {RESUME_DOWNLOAD_FILENAME}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_DOWNLOAD_FILENAME}
                  onClick={handleDownload}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 dark:bg-slate-900">
              <object
                data={RESUME_PDF_PATH}
                type="application/pdf"
                className="h-full w-full"
                aria-label="Thomas Kazungu Kenga Resume PDF"
              >
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <p className="text-sm text-[var(--text-secondary)]">
                    Your browser could not embed the PDF inline. You can download the original CV
                    directly below.
                  </p>
                  <a
                    href={RESUME_PDF_PATH}
                    download={RESUME_DOWNLOAD_FILENAME}
                    onClick={handleDownload}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download {RESUME_DOWNLOAD_FILENAME}</span>
                  </a>
                </div>
              </object>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
