import React from 'react';
import { Github, Globe, ArrowUp, ExternalLink } from 'lucide-react';
import { FooterFAQ } from './FooterFAQ';
import { Language } from '../types';

interface FooterProps {
  onOpenGitHubModal: () => void;
  onOpenConsultation: () => void;
  lang?: Language;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenGitHubModal,
  onOpenConsultation,
  lang = 'en',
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
                  {lang === 'ar' ? 'هندسة برمجيات المؤسسات والأتمتة' : 'Full-Stack Architecture & Logiciel'}
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              {lang === 'ar'
                ? 'هندسة وتطوير منصات الويب فائقة الأداء، وبرمجيات سطح المكتب متعددة الأدوار (Tadjmeel Clinica ونظام ERP بالدينار الجزائري)، وأنظمة الذكاء الاصطناعي الذاتية.'
                : lang === 'fr'
                ? 'Conception de plateformes web haute performance, suites logicielles multi-rôles (Tadjmeel Clinica, ERP en DZD) et systèmes d’automatisation IA.'
                : 'Engineering high-performance web platforms, multi-role desktop software (Tadjmeel Clinica, DZD ERP), and autonomous AI automation systems.'}
            </p>
            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={onOpenGitHubModal}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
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
              {lang === 'ar'
                ? 'أنظمة منشورة للعملاء'
                : lang === 'fr'
                ? 'Sites & Logiciels Déployés'
                : 'Live Client Production'}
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
              {lang === 'ar' ? 'الخدمات والركائز' : lang === 'fr' ? 'Prestations' : 'Core Capabilities'}
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'ar'
                    ? 'منصات ويب فائقة السرعة'
                    : lang === 'fr'
                    ? 'Plateformes Web Sur-Mesure'
                    : 'Bespoke Web Platforms'}
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'ar'
                    ? 'برمجيات مكتبية Electron'
                    : lang === 'fr'
                    ? 'Logiciels Bureau Electron'
                    : 'Electron Desktop & Logiciel'}
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  {lang === 'ar'
                    ? 'نظام ERP ونقاط بيع بالدينار'
                    : lang === 'fr'
                    ? 'ERP DZD & Terminaux POS'
                    : 'Algerian DZD ERP & POS'}
                </a>
              </li>
              <li>
                <a href="#ai-systems" className="hover:text-white transition-colors">
                  {lang === 'ar'
                    ? 'روبوتات طلب واتساب ذكية'
                    : lang === 'fr'
                    ? 'Bots WhatsApp Autonomes'
                    : 'AI WhatsApp Ordering Bots'}
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  {lang === 'ar'
                    ? 'توصيات العملاء والأدلة'
                    : lang === 'fr'
                    ? 'Avis & Preuves Clients'
                    : 'Client Reviews & Proof'}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  {lang === 'ar'
                    ? 'الأسئلة الشائعة للذكاء الاصطناعي'
                    : lang === 'fr'
                    ? 'FAQ Déploiements IA'
                    : 'Enterprise AI FAQ'}
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenConsultation}
                  className="hover:text-white transition-colors text-left rtl:text-right text-violet-400 font-semibold cursor-pointer"
                >
                  {lang === 'ar'
                    ? '← حجز مكالمة اكتشاف تقنية'
                    : lang === 'fr'
                    ? 'Planifier un Rendez-vous →'
                    : 'Book Discovery Call →'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} GHENA SYSTEMS. All rights reserved. {lang === 'ar' ? 'الملكية الفكرية منقولة بالكامل للعميل فور التسليم.' : 'Intellectual property transferred in full upon client delivery.'}
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-slate-300 transition-colors cursor-pointer"
          >
            <span>{lang === 'ar' ? 'العودة للأعلى' : lang === 'fr' ? 'Haut de page' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
