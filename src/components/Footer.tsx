import React from 'react';
import { Github, Globe, ArrowUp, Mail, ShieldCheck, ExternalLink } from 'lucide-react';
import { FooterFAQ } from './FooterFAQ';

interface FooterProps {
  onOpenGitHubModal: () => void;
  onOpenConsultation: () => void;
  lang: 'en' | 'fr';
}

export const Footer: React.FC<FooterProps> = ({
  onOpenGitHubModal,
  onOpenConsultation,
  lang,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="faq" className="bg-[#05040a] border-t border-white/[0.08] text-slate-400 text-xs py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Collapsible Enterprise AI FAQ */}
        <FooterFAQ onOpenConsultation={onOpenConsultation} lang={lang} />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3 text-lg font-bold text-white">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-mono text-xs font-black shadow-md shadow-violet-600/30">
                H
              </div>
              <div className="flex flex-col">
                <span className="text-white font-extrabold tracking-tight">
                  GHENA SYSTEMS
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-violet-400/80 -mt-0.5">
                  Full-Stack Architecture & Logiciel
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              {lang === 'en'
                ? 'Engineering high-performance web platforms, multi-role desktop software (Tadjmeel Clinica, DZD ERP), and autonomous AI automation systems.'
                : 'Conception de plateformes web haute performance, suites logicielles multi-rôles (Tadjmeel Clinica, ERP en DZD) et systèmes d’automatisation IA.'}
            </p>
            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={onOpenGitHubModal}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>HANIDEVINF GitHub</span>
              </button>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <a
                href="https://hanidevinf.github.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4 text-violet-400" />
                <span>hanidevinf.github.io</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Real Live Systems */}
          <div className="space-y-3">
            <div className="font-semibold text-white uppercase tracking-wider font-mono text-[11px]">
              {lang === 'en' ? 'Live Client Production' : 'Sites & Logiciels Déployés'}
            </div>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://hanidevinf.github.io/clinicatajmeel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Tadjmeel Clinica (Algiers)</span>
                  <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-violet-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://hanidevinf.github.io/ecom-dashboard/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Enterprise DZD ERP & POS</span>
                  <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-violet-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://hanidevinf.github.io/allure/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>ALLURE HOMME Storefront</span>
                  <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-violet-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://hanidevinf.github.io/ecom/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>AURA Luxury Commerce OS</span>
                  <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-violet-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://hanidevinf.github.io/gkstore/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>GK STORE Algiers</span>
                  <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-violet-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Engineering Pillars */}
          <div className="space-y-3">
            <div className="font-semibold text-white uppercase tracking-wider font-mono text-[11px]">
              {lang === 'en' ? 'Core Capabilities' : 'Prestations'}
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Bespoke Web Platforms' : 'Plateformes Web Sur-Mesure'}
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Electron Desktop & Logiciel' : 'Logiciels Bureau Electron'}
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Algerian DZD ERP & POS' : 'ERP DZD & Terminaux POS'}
                </a>
              </li>
              <li>
                <a href="#ai-systems" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'AI WhatsApp Ordering Bots' : 'Bots WhatsApp Autonomes'}
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Client Reviews & Proof' : 'Avis & Preuves Clients'}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Enterprise AI FAQ' : 'FAQ Déploiements IA'}
                </a>
              </li>
              <li>
                <button onClick={onOpenConsultation} className="hover:text-white transition-colors text-left text-violet-400 font-semibold cursor-pointer">
                  {lang === 'en' ? 'Book Discovery Call →' : 'Planifier un Rendez-vous →'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} GHENA SYSTEMS. All rights reserved. Intellectual property transferred in full upon client delivery.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-slate-300 transition-colors"
          >
            <span>{lang === 'en' ? 'Back to top' : 'Haut de page'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
