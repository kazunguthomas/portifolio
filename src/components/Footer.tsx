import { ArrowUp, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE, RESUME_DOWNLOAD_FILENAME, RESUME_PDF_PATH } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/downloadResume';

export default function Footer() {
  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    await triggerResumeDownload();
  };

  return (
    <footer className="border-t border-slate-800 bg-[#07111E] text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © 2026 {PROFILE.fullName} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#resume" className="hover:text-white transition-colors">
            Resume
          </a>
          <a href="#portfolio" className="hover:text-white transition-colors">
            Portfolio
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={RESUME_PDF_PATH}
            download={RESUME_DOWNLOAD_FILENAME}
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
