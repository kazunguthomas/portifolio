import { useEffect, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import {
  HERO_HIGHLIGHTS,
  IMAGES,
  PROFILE,
  RESUME_DOWNLOAD_FILENAME,
  RESUME_PDF_PATH,
} from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/downloadResume';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [bgError, setBgError] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const handleHeroDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setDownloading(true);
    await triggerResumeDownload();
    setTimeout(() => setDownloading(false), 1800);
  };

  return (
    <section id="hero" className="relative bg-[#040B14] text-white border-b border-slate-800">
      {/* Full-Bleed Atmospheric iPortfolio Hero Canvas */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden">
        {!bgError ? (
          <img
            src={IMAGES.heroBackdrop}
            alt="Graduates gathered outside a training institution"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-[#07111E] hero-grid-bg" aria-hidden="true" />
        )}

        {/* Measured Contrast Scrim for >= 4.5:1 Text Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#040B14]/95 via-[#040B14]/82 to-[#040B14]/50"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">
              {PROFILE.location}{' '}
              <span aria-hidden="true" className="mx-1.5 text-slate-500">
                ·
              </span>{' '}
              Full-Stack Engineering &amp; Technical Mentorship
            </p>

            <h1
              className="mt-4 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4rem)', lineHeight: 1.08 }}
            >
              {PROFILE.fullName}
            </h1>

            <p className="mt-5 text-xl font-medium text-slate-100 sm:text-2xl">
              <span className="text-slate-300">I&apos;m </span>
              <span className="border-b-2 border-blue-500 pb-0.5 text-white">
                {PROFILE.headlineRoles[roleIndex]}
              </span>
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200">
              Spearheading intensive MERN and PERN stack curricula, standardizing CI/CD
              workflows, and building dependable ICT and AWS cloud systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_DOWNLOAD_FILENAME}
                onClick={handleHeroDownload}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{downloading ? 'Downloading CV...' : 'Download Resume (PDF)'}</span>
              </a>

              <a
                href="#portfolio"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-500/80 bg-[#040B14]/70 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors duration-150 hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
              >
                <span>View Portfolio</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Highlights Strip Below Hero */}
      <div className="border-t border-slate-800 bg-[#060F1C]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">
                {item.value}
              </p>
              <p className="font-display text-sm font-semibold text-blue-400">{item.label}</p>
              <p className="text-xs leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
