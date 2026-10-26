import React from 'react';
import { Github, Globe, ArrowUp, Mail, ShieldCheck } from 'lucide-react';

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
    <footer className="bg-[#05070a] border-t border-slate-800 text-slate-400 text-xs py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white font-mono text-xs font-bold">
                K
              </span>
              <span>Kinetix Systems</span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              {lang === 'en'
                ? 'Engineering high-performance websites, native mobile applications, tailor-made enterprise logiciel, and autonomous AI automation systems.'
                : 'Conception de sites web haute performance, applications mobiles natives, logiciels d’entreprise sur-mesure et systèmes d’automatisation IA.'}
            </p>
            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={onOpenGitHubModal}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Sync Studio</span>
              </button>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <a
                href="mailto:contact@kinetixsystems.com"
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>contact@kinetixsystems.com</span>
              </a>
            </div>
          </div>

          {/* Core Services Links */}
          <div className="space-y-3">
            <div className="font-semibold text-white uppercase tracking-wider font-mono text-[11px]">
              {lang === 'en' ? 'Core Capabilities' : 'Expertises'}
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Web Platforms & SaaS' : 'Plateformes Web & SaaS'}
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'iOS & Android Mobile Apps' : 'Applications Mobiles iOS & Android'}
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Custom Logiciel & ERP' : 'Logiciels Sur-Mesure & ERP'}
                </a>
              </li>
              <li>
                <a href="#ai-systems" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'AI Customer Service Agents' : 'Agents de Support Client IA'}
                </a>
              </li>
              <li>
                <a href="#ai-systems" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Internal Ops Automation' : 'Automatisation des Opérations'}
                </a>
              </li>
            </ul>
          </div>

          {/* Tools & Resources */}
          <div className="space-y-3">
            <div className="font-semibold text-white uppercase tracking-wider font-mono text-[11px]">
              {lang === 'en' ? 'Interactive Tools' : 'Outils Interactifs'}
            </div>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenGitHubModal} className="hover:text-white transition-colors text-left">
                  {lang === 'en' ? 'GitHub Repo Importer' : 'Importateur de Dépôts GitHub'}
                </button>
              </li>
              <li>
                <a href="#roi-calculator" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Automation ROI Calculator' : 'Calculateur de Rentabilité'}
                </a>
              </li>
              <li>
                <a href="#ai-systems" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'AI Support Agent Sandbox' : 'Simulateur d’Agent IA'}
                </a>
              </li>
              <li>
                <button onClick={onOpenConsultation} className="hover:text-white transition-colors text-left">
                  {lang === 'en' ? 'Book Discovery Call' : 'Réserver un Échange'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Kinetix Systems Inc. All rights reserved. Intellectual property transferred in full upon delivery.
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
