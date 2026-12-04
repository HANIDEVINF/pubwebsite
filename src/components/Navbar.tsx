import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from './ui/Logo';
import { BRAND } from '../brand';
import { GlobalSwitcher } from './GlobalSwitcher';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface NavbarProps {
  onOpenConsultation: () => void;
  lang?: Language;
  setLang?: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, lang: propLang }) => {
  const { language: contextLang } = useLanguage();
  const lang = propLang || contextLang;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const T3 = (en: string, fr: string, ar: string) => (lang === 'ar' ? ar : lang === 'fr' ? fr : en);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  const links: [string, string][] = [
    ['#portfolio', T3('Work', 'Réalisations', 'أعمالنا')],
    ['#workflows', T3('Live demos', 'Démos live', 'عروض حية')],
    ['#ai-systems', T3('Systems', 'Systèmes', 'الأنظمة')],
    ['#process', T3('Process', 'Méthode', 'المنهجية')],
    ['#commitments', T3('Commitments', 'Engagements', 'التزاماتنا')],
    ['#contact', T3('Contact', 'Contact', 'تواصل')],
  ];
  const cta = T3('Book a demo', 'Réserver une démo', 'احجز عرضاً');

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
      <div className={`mx-auto max-w-6xl rounded-full border transition-all duration-500 ${scrolled ? 'bg-[#0a0c13]/80 border-white/[0.1] shadow-[0_10px_40px_-10px_rgba(0,0,0,.7)]' : 'bg-white/[0.02] border-white/[0.06]'} backdrop-blur-xl`}>
        <div className="flex items-center justify-between gap-4 h-14 ps-5 pe-2">
          <a href="#home" className="shrink-0" aria-label={BRAND.NAME}><Logo size={28} tagline="" /></a>

          <nav className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-slate-300">
            {links.map(([h, l]) => (
              <a key={h} href={h} className="px-4 py-2 rounded-full hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap">{l}</a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <GlobalSwitcher className="hidden sm:block" />
            <button onClick={onOpenConsultation} className="btn-primary hidden sm:inline-flex items-center gap-2 ps-5 pe-4 py-2.5 text-[13px] rounded-full whitespace-nowrap cursor-pointer">
              {cta}<ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
            <button onClick={() => setOpen(true)} aria-label="Menu" className="lg:hidden p-2.5 text-white cursor-pointer"><Menu className="w-6 h-6" /></button>
          </div>
        </div>
      </div>

      {open && createPortal(
        <div className="fixed inset-0 z-[120] bg-[#06070b] flex flex-col px-6 pt-5 pb-8 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="absolute inset-x-0 top-0 h-72 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(124,106,255,.3), transparent 70%)' }} />
          <div className="relative flex items-center justify-between"><Logo size={30} tagline="" /><button onClick={() => setOpen(false)} aria-label="Close menu" className="p-3 text-white cursor-pointer"><X className="w-7 h-7" /></button></div>
          <nav className="relative mt-10 flex flex-col">
            {links.map(([h, l], i) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4 border-b border-white/10 text-4xl font-semibold tracking-tight text-white">
                <span className="mono text-xs text-blue-300">0{i + 1}</span>{l}
              </a>
            ))}
          </nav>
          <div className="relative mt-auto pt-10 flex items-center gap-3"><GlobalSwitcher /></div>
          <button onClick={() => { setOpen(false); onOpenConsultation(); }} className="btn-primary relative mt-6 w-full rounded-full py-4 cursor-pointer">{cta}</button>
        </div>, document.body)}
    </header>
  );
};
