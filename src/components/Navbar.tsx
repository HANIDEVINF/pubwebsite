import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ui/ThemeToggle';
import { Logo } from './ui/Logo';
import { BRAND } from '../brand';
import { ArrowRight } from 'lucide-react';
import { GlobalSwitcher } from './GlobalSwitcher';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface NavbarProps {
  onOpenConsultation: () => void;
  lang?: Language;
  setLang?: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsultation,
  lang: propLang,
}) => {
  const { language: contextLang } = useLanguage();
  const lang = propLang || contextLang;
  const [open, setOpen] = useState(false);
  const T3 = (en: string, fr: string, ar: string) => (lang === 'ar' ? ar : lang === 'fr' ? fr : en);
  const links: [string, string][] = [['#portfolio', T3('Work', 'Réalisations', 'أعمالنا')], ['#ai-systems', T3('Systems', 'Systèmes', 'الأنظمة')], ['#process', T3('Process', 'Méthode', 'المنهجية')], ['#commitments', T3('Commitments', 'Engagements', 'التزاماتنا')], ['#contact', T3('Contact', 'Contact', 'تواصل')]];

  return (
    <header className="sticky top-0 z-40 bg-[#05040a]/60 backdrop-blur-2xl border-b border-white/[0.08] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          {/* Zone 1: Brand logo */}
          <a href="#" className="shrink-0" aria-label={BRAND.NAME}>
            <Logo size={36} tagline={lang === 'ar' ? BRAND.TAG_AR : lang === 'fr' ? BRAND.TAG_FR : BRAND.TAGLINE} />
          </a>

          {/* Zone 2: 4-5 single-line nav links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <a
              href="#portfolio"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <span>
                {lang === 'ar'
                  ? 'مواقع وبرمجيات العملاء'
                  : lang === 'fr'
                  ? 'Sites & Logiciels Clients'
                  : 'Client Websites & Logiciel'}
              </span>
            </a>
            <a
              href="#ai-systems"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'ar'
                ? 'أنظمة الأتمتة والذكاء'
                : lang === 'fr'
                ? 'Automatisations IA'
                : 'AI Automations'}
            </a>
            <a
              href="#estimator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'ar'
                ? 'حاسبة العائد والوفر'
                : lang === 'fr'
                ? 'Modèle de Rentabilité'
                : 'Savings Estimator'}
            </a>
            <a
              href="#estimator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'ar'
                ? 'تقدير تكلفة المشروع'
                : lang === 'fr'
                ? 'Devis Immédiat'
                : 'Project Pricing'}
            </a>
          </nav>

          {/* Zone 3: Primary action + Global Switcher */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Global Language Switcher with English, French, and Arabic */}
            <ThemeToggle className="hidden sm:inline-flex" />
            <GlobalSwitcher className="hidden sm:block" />

            {/* 1 Primary Action */}
            <button
              onClick={onOpenConsultation}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 rounded-lg transition-all shadow-lg shadow-violet-600/25 hover:shadow-violet-600/40 whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'ar'
                  ? 'حجز جلسة استشارية'
                  : lang === 'fr'
                  ? 'Démarrer un Projet'
                  : 'Commission a Build'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
            <button onClick={() => setOpen(true)} aria-label="Menu" className="lg:hidden p-2 -me-2 text-white cursor-pointer"><Menu className="w-7 h-7" /></button>
          </div>
        </div>
      </div>
      {open && createPortal(
        <div className="fixed inset-0 z-[120] bg-[#05040a] on-dark flex flex-col px-6 pt-5 pb-8 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between"><Logo size={32} /><button onClick={() => setOpen(false)} aria-label="Close menu" className="p-3 text-white cursor-pointer"><X className="w-7 h-7" /></button></div>
          <nav className="mt-10 flex flex-col">
            {links.map(([h, l], i) => (<a key={h} href={h} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4 border-b border-white/10 text-4xl font-extrabold tracking-tight text-white"><span className="mono text-xs text-cyan-300">0{i + 1}</span>{l}</a>))}
          </nav>
          <div className="mt-auto pt-10 flex items-center gap-3"><ThemeToggle /><GlobalSwitcher /></div>
          <button onClick={() => { setOpen(false); onOpenConsultation(); }} className="mt-6 w-full rounded-full py-4 font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 cursor-pointer">{T3('Commission a Build', 'Démarrer un Projet', 'ابدأ مشروعك')}</button>
        </div>, document.body)}
    </header>
  );
};
