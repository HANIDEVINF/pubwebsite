import React from 'react';
import { ArrowRight, Globe, Github, Sparkles } from 'lucide-react';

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
    <header className="sticky top-0 z-40 bg-[#07050d]/85 backdrop-blur-xl border-b border-white/[0.08] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          {/* Zone 1: Brand wordmark (single text element) */}
          <a
            href="#"
            className="flex items-center gap-3 text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 group"
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 flex items-center justify-center text-white font-mono text-sm font-black shadow-lg shadow-violet-600/30 group-hover:scale-105 transition-transform">
                H
              </div>
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 opacity-0 group-hover:opacity-40 blur transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-extrabold tracking-tight group-hover:text-violet-200 transition-colors">
                GHENA SYSTEMS
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-violet-400/80 -mt-0.5">
                Web · Mobile · Logiciel
              </span>
            </div>
          </a>

          {/* Zone 2: 4-5 single-line nav links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <a
              href="#portfolio"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <span>{lang === 'en' ? 'Client Websites & Logiciel' : 'Sites & Logiciels Clients'}</span>
            </a>
            <a
              href="#capabilities"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Pillars & Tech' : 'Expertises & Piliers'}
            </a>
            <a
              href="#ai-systems"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'AI Automations' : 'Automatisations IA'}
            </a>
            <a
              href="#roi-calculator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'ROI Model' : 'Modèle de Rentabilité'}
            </a>
            <a
              href="#estimator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Project Pricing' : 'Devis Immédiat'}
            </a>
          </nav>

          {/* Zone 3: Primary action + Lang switcher */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-white/[0.1] rounded-lg hover:bg-white/[0.04] transition-all"
              title="Toggle English / Français"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-violet-400" />
              <span className="uppercase font-mono text-[11px] font-semibold">{lang}</span>
            </button>

            {/* Quick GitHub Sync */}
            <button
              onClick={onOpenGitHubModal}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] rounded-lg transition-all whitespace-nowrap shrink-0"
            >
              <Github className="w-3.5 h-3.5 text-slate-300" />
              <span>{lang === 'en' ? 'GitHub Repos' : 'Dépôts GitHub'}</span>
            </button>

            {/* 1 Primary Action */}
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 rounded-lg transition-all shadow-lg shadow-violet-600/25 hover:shadow-violet-600/40 whitespace-nowrap shrink-0"
            >
              <span>{lang === 'en' ? 'Commission a Build' : 'Démarrer un Projet'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
