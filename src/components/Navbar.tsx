import React from 'react';
import { ArrowRight, Globe } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenGitHubModal: () => void;
  lang: 'en' | 'fr';
  setLang: (lang: 'en' | 'fr') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsultation,
  onOpenGitHubModal,
  lang,
  setLang,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#07090e]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-18">
          {/* Zone 1: Brand wordmark (single text element) */}
          <a
            href="#"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 group"
          >
            <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-mono text-sm font-extrabold shadow-sm group-hover:bg-blue-500 transition-colors">
              K
            </span>
            <span>Kinetix Systems</span>
          </a>

          {/* Zone 2: 4-5 single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#capabilities"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Capabilities' : 'Expertises'}
            </a>
            <a
              href="#ai-systems"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'AI Automation' : 'Automatisation IA'}
            </a>
            <a
              href="#portfolio"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Portfolio & GitHub' : 'Portfolio & GitHub'}
            </a>
            <a
              href="#roi-calculator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'ROI Calculator' : 'Calculateur ROI'}
            </a>
            <a
              href="#estimator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Project Estimator' : 'Estimation'}
            </a>
          </nav>

          {/* Zone 3: Primary action + Lang switcher */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-slate-700/80 rounded-md transition-colors"
              title="Toggle English / Français"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span className="uppercase font-mono">{lang}</span>
            </button>

            {/* Quick GitHub Access Guide shortcut */}
            <button
              onClick={onOpenGitHubModal}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-700 hover:border-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'en' ? 'GitHub Sync' : 'Synchro GitHub'}</span>
            </button>

            {/* 1 Primary Action */}
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-all shadow-sm hover:shadow-blue-500/20 whitespace-nowrap shrink-0"
            >
              <span>{lang === 'en' ? 'Book Consultation' : 'Prendre Rendez-vous'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
