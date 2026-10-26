import React from 'react';
import { ArrowRight, Github, Sparkles, ShieldCheck, ChevronRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/agencyData';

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
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-slate-800/60 overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 radial-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Proposition & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Subtle editorial kicker (clean unboxed text) */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 uppercase">
              <span>{lang === 'en' ? 'Bespoke Software' : 'Logiciels Sur-Mesure'}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{lang === 'en' ? 'Mobile & Web' : 'Web & Mobile'}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{lang === 'en' ? 'Autonomous AI Agents' : 'Agents IA Autonomes'}</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.12] text-balance">
              {lang === 'en' ? (
                <>
                  Engineering High-Impact <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400">Web, Mobile, Logiciel</span> & AI Automation Systems
                </>
              ) : (
                <>
                  Conception de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400">Sites Web, Applications, Logiciels</span> & Systèmes d’IA
                </>
              )}
            </h1>

            {/* Value Proposition */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {lang === 'en'
                ? 'We partner with growing companies and enterprises to build mission-critical web platforms, native mobile applications, custom desktop logiciel, and autonomous AI systems that resolve 70%+ of customer service inquiries and automate internal business operations.'
                : 'Nous concevons des plateformes web haute performance, des applications mobiles natives, des logiciels d’entreprise sur-mesure et des systèmes d’automatisation IA qui résolvent plus de 70% des requêtes clients et optimisent vos opérations internes.'}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
              >
                <span>{lang === 'en' ? 'Start Your Project' : 'Lancer Votre Projet'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenGitHubModal}
                className="px-5 py-3.5 text-sm font-medium text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-lg transition-all flex items-center gap-2.5"
              >
                <Github className="w-4 h-4 text-slate-300" />
                <span>{lang === 'en' ? 'Connect GitHub Repos' : 'Connecter Vos Projets GitHub'}</span>
              </button>

              <button
                onClick={onOpenEstimator}
                className="px-4 py-3.5 text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
              >
                <span>{lang === 'en' ? 'Instant Cost Estimator' : 'Calculer un Devis'}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            {/* Guarantee trust note */}
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {lang === 'en'
                  ? 'Production-grade codebases, full intellectual property transfer, and dedicated SLA support.'
                  : 'Code source de qualité production, transfert complet de propriété intellectuelle et support SLA dédié.'}
              </span>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Studio Visual Anchor (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/70 shadow-2xl group">
              <img
                src={HERO_IMAGE}
                alt="Kinetix Systems software engineering and AI automation studio"
                className="w-full h-[320px] sm:h-[400px] object-cover transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              {/* Measured contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-[#07090e]/40 to-transparent" />

              {/* Live telemetry overlay badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800/90 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-white">
                    {lang === 'en' ? 'Autonomous AI Core & Logiciel' : 'Cœur IA Autonome & Logiciel'}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {lang === 'en' ? 'Customer Support & Ops Workflow Engine' : 'Moteur de Support Client & Workflows'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-semibold text-emerald-400 tabular-nums">
                    &lt; 3.8s latency
                  </div>
                  <div className="text-[11px] text-slate-500">99.8% uptime SLA</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column KPI / Proof Strip in full-width row below hero */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-slate-800/80 pt-10">
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              74.2%
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'en' ? 'Avg Customer Support Deflection' : 'Déviation Moyenne des Tickets Support'}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              &lt; 4.0s
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'en' ? 'End-to-End Query Resolution' : 'Temps Moyen de Résolution de Requête'}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              100%
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'en' ? 'Code Ownership & Zero Vendor Lock' : 'Propriété du Code & Zéro Verrouillage'}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              €2.4M+
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'en' ? 'Operational Client Savings' : 'Économies Réalisées par nos Clients'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
