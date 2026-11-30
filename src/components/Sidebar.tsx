import { useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  FileText,
  FolderKanban,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  Phone,
  Send,
  User,
  Wrench,
} from 'lucide-react';
import { IMAGES, PROFILE } from '../data/portfolioData';

interface SidebarProps {
  activeSection: string;
}

const SIDEBAR_LINKS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'portfolio', label: 'Portfolio', icon: FolderKanban },
  { id: 'services', label: 'Services', icon: Layers },
  { id: 'contact', label: 'Contact', icon: Send },
];

export default function Sidebar({ activeSection }: SidebarProps) {
  const [imgError, setImgError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <aside
      aria-label="Profile sidebar navigation"
      className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:w-[280px] lg:flex-col lg:justify-between bg-[#040B14] border-r border-slate-800/90 text-slate-200 px-6 py-7 overflow-y-auto"
    >
      <div>
        {/* Circular Portrait Avatar (iPortfolio Signature) */}
        <div className="flex flex-col items-center text-center">
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-slate-800 bg-slate-900">
            {!imgError ? (
              <img
                src={IMAGES.portrait}
                alt="Thomas Kazungu Kenga portrait"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-900 font-display text-2xl font-bold text-blue-400">
                TK
              </div>
            )}
          </div>

          <h2 className="mt-4 font-display text-lg font-bold tracking-tight text-white">
            {PROFILE.fullName}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Software Development Trainer · ICT
          </p>

          {/* Quick Contact Action Icons */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              title={PROFILE.email}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800/90 text-slate-300 transition-colors hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              aria-label="Call phone number"
              title={PROFILE.phone}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800/90 text-slate-300 transition-colors hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub"
              title="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800/90 text-slate-300 transition-colors hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LinkedIn"
              title="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800/90 text-slate-300 transition-colors hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              title={copiedEmail ? 'Email copied' : 'Copy email address'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800/90 text-slate-300 transition-colors hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {copiedEmail ? (
                <Check className="h-4 w-4 text-blue-300" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <a
              href="#resume"
              aria-label="Jump to resume section"
              title="Curriculum Vitae"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800/90 text-slate-300 transition-colors hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Briefcase className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Vertical iPortfolio Section Menu */}
        <nav aria-label="Sidebar Section Menu" className="mt-8 space-y-1">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group flex min-h-[42px] items-center gap-3.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'bg-slate-800/80 text-white'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-blue-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Clean Sidebar Footer */}
      <div className="mt-8 border-t border-slate-800/80 pt-4 text-center text-xs text-slate-500">
        <p>{PROFILE.location}</p>
        <p className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
          {PROFILE.phone}
        </p>
      </div>
    </aside>
  );
}
