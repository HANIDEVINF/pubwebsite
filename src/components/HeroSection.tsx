import React from 'react';
import { ArrowRight, Github, ExternalLink, Sparkles, ShieldCheck, ChevronRight, CheckCircle2 } from 'lucide-react';
import { SHOWCASE_TADJMEEL, SHOWCASE_ERP_DZD } from '../data/agencyData';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onOpenGitHubModal: () => void;
  onOpenEstimator: () => void;
  lang: 'en' | 'fr';
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onOpenGitHubModal,
  onOpenEstimator,
  lang,
}) => {
  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-white/[0.08] overflow-hidden bg-[#07050d]">
      {/* Ambient luxury lighting mesh */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[550px] bg-gradient-to-b from-violet-600/15 via-indigo-600/10 to-transparent pointer-events-none blur-3xl" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Proposition & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Subtle editorial kicker */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-violet-950/40 border border-violet-800/50 text-[11px] font-mono font-semibold tracking-wider text-violet-300">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              <span>{lang === 'en' ? 'PRODUCTION CLIENT PLATFORMS & SOFTWARE' : 'SYSTÈMES CLIENTS & LOGICIELS DE PRODUCTION'}</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.12] text-balance">
              {lang === 'en' ? (
                <>
                  High-Impact <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300">Websites, Mobile Apps, Enterprise Logiciel</span> & AI Systems
                </>
              ) : (
                <>
                  Conception de <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300">Sites Web, Applications Mobiles, Logiciels</span> & IA
                </>
              )}
            </h1>

            {/* Value Proposition referencing real production work */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {lang === 'en'
                ? 'We architect bespoke digital platforms, native-speed commerce storefronts, multi-role desktop software (Electron suites & DZD ERPs), and autonomous AI automation systems for customer support and back-office operations.'
                : 'Nous concevons des plateformes web sur-mesure, des boutiques e-commerce haute vélocité, des suites logicielles multi-rôles (Electron & ERP en DZD) et des systèmes d’automatisation IA pour le support client et les opérations métier.'}
            </p>

            {/* Live Client Proof Pills */}
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs font-mono">
              <a
                href="https://hanidevinf.github.io/clinicatajmeel/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-200 hover:text-white hover:border-violet-500/50 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Tadjmeel Clinica (Algiers)</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href="https://hanidevinf.github.io/ecom-dashboard/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-200 hover:text-white hover:border-violet-500/50 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Enterprise DZD ERP & POS</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href="https://hanidevinf.github.io/allure/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-200 hover:text-white hover:border-violet-500/50 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>ALLURE HOMME Storefront</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 rounded-xl transition-all shadow-xl shadow-violet-600/25 flex items-center gap-2"
              >
                <span>{lang === 'en' ? 'Explore Client Production Sites' : 'Voir les Réalisations Clients'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenGitHubModal}
                className="px-5 py-3.5 text-xs sm:text-sm font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.2] rounded-xl transition-all flex items-center gap-2.5"
              >
                <Github className="w-4 h-4 text-slate-200" />
                <span>{lang === 'en' ? 'Import Your GitHub Repos' : 'Importer Vos Dépôts GitHub'}</span>
              </button>

              <button
                onClick={onOpenEstimator}
                className="px-4 py-3.5 text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
              >
                <span>{lang === 'en' ? 'Instant Quote Calculator' : 'Calculateur de Devis'}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
            </div>
          </div>

          {/* Right Column: High-Impact Studio Visual Anchor (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.1] bg-slate-900 shadow-2xl group">
              <img
                src={SHOWCASE_TADJMEEL}
                alt="Tadjmeel Clinica aesthetic medicine platform and doctor desktop software"
                className="w-full h-[320px] sm:h-[400px] object-cover transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              {/* Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07050d] via-[#07050d]/30 to-transparent" />

              {/* Floating Live Badge */}
              <div className="absolute top-4 left-4 p-2.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/[0.1] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-semibold text-white">Live Client Production</span>
              </div>

              {/* Bottom Card Summary */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/90 backdrop-blur-md border border-white/[0.1] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">
                    Tadjmeel Clinica & Multi-Role Suite
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    Doctor & Receptionist Workspaces · Algiers
                  </div>
                </div>
                <a
                  href="https://hanidevinf.github.io/clinicatajmeel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <span>Visit</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column KPI strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/[0.08] pt-10">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              58 Wilayas
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'en' ? 'Cash-on-Delivery & Carrier Integration' : 'Livraison & Logistique Nationale'}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-2xl sm:text-3xl font-extrabold text-violet-400 font-mono tabular-nums">
              4 Roles ERP
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'en' ? 'Gérant, POS, Magasinier, Comptable G50' : 'Gérant, Caissier POS, Magasinier, G50'}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
              &lt; 0.8s
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'en' ? 'Average Storefront Loading Speed' : 'Temps de Chargement Moyen'}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono tabular-nums">
              100%
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'en' ? 'Source Code Ownership & Custom Logiciel' : 'Code Propriétaire & Sur-Mesure'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
