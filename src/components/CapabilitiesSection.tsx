import React, { useState } from 'react';
import { AGENCY_SERVICES } from '../data/agencyData';
import { Check, ArrowRight, Bot, Globe, Smartphone, Server } from 'lucide-react';

interface CapabilitiesSectionProps {
  onSelectServiceForEstimate: (serviceId: string) => void;
  lang: 'en' | 'fr';
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onSelectServiceForEstimate,
  lang,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('websites');

  const activeService = AGENCY_SERVICES.find((s) => s.id === selectedServiceId) || AGENCY_SERVICES[0];

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'websites':
        return <Globe className="w-5 h-5 text-violet-400" />;
      case 'logiciel':
        return <Server className="w-5 h-5 text-indigo-400" />;
      case 'mobile':
        return <Smartphone className="w-5 h-5 text-cyan-400" />;
      case 'ai-automation':
        return <Bot className="w-5 h-5 text-emerald-400" />;
      default:
        return <Globe className="w-5 h-5 text-violet-400" />;
    }
  };

  return (
    <section id="capabilities" className="py-20 md:py-28 border-b border-white/[0.08] bg-[#07050d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-400 uppercase mb-3">
            <span>02. Engineering Pillars</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{lang === 'en' ? 'Bespoke Architecture' : 'Architectures Sur-Mesure'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            {lang === 'en'
              ? 'Web Platforms, Multi-Role Logiciel & AI Automations'
              : 'Plateformes Web, Logiciels Métier & Automatisations'}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {lang === 'en'
              ? 'Built to enterprise standard with zero generic templates. Every line of code is tailored to your business operations and local payment realities (including DZD and 58-wilaya COD).'
              : 'Conçu selon les standards industriels sans templates génériques. Chaque ligne de code est adaptée à vos processus réels et vos contraintes logistiques.'}
          </p>
        </div>

        {/* Interactive Capability Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-1.5 bg-white/[0.02] rounded-xl border border-white/[0.08] mb-10">
          {AGENCY_SERVICES.map((service) => {
            const isActive = service.id === selectedServiceId;
            return (
              <button
                key={service.id}
                onClick={() => setSelectedServiceId(service.id)}
                className={`flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                {getServiceIcon(service.id)}
                <span className="truncate">{lang === 'en' ? service.title : service.titleFr}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Service Detailed Breakdown Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0c0a17]/50 rounded-2xl border border-white/[0.08] p-6 sm:p-10">
          {/* Left: Deep Specifications (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold">
                {lang === 'en' ? activeService.tagline : activeService.taglineFr}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {lang === 'en' ? activeService.title : activeService.titleFr}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed pt-1">
                {lang === 'en' ? activeService.description : activeService.descriptionFr}
              </p>
            </div>

            {/* Key Deliverables */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {lang === 'en' ? 'Verified Specifications & Features' : 'Spécifications Techniques & Livrables'}
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(lang === 'en' ? activeService.deliverables : activeService.deliverablesFr).map(
                  (item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                    >
                      <Check className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="pt-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                {lang === 'en' ? 'Core Technology Stack' : 'Technologies & Frameworks'}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300 font-mono">
                {activeService.technologies.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    <span className="hover:text-violet-300 transition-colors">{tech}</span>
                    {idx < activeService.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-slate-700">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onSelectServiceForEstimate(activeService.id)}
                className="px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 rounded-xl transition-all shadow-md shadow-violet-600/20 flex items-center gap-2"
              >
                <span>
                  {lang === 'en'
                    ? `Estimate a ${activeService.title}`
                    : `Estimer un projet : ${activeService.titleFr}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#portfolio"
                className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {lang === 'en' ? 'See Live Client Work' : 'Voir les Réalisations'}
              </a>
            </div>
          </div>

          {/* Right: Marquee Visual Asset + Highlight Metric (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-slate-950 relative shadow-2xl">
              <img
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-[280px] sm:h-[340px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Bottom Metric Tag */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/90 backdrop-blur-md border border-white/[0.1] flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">
                    {lang === 'en'
                      ? activeService.highlightMetric.label
                      : activeService.highlightMetric.labelFr}
                  </div>
                  <div className="text-2xl font-bold font-mono text-emerald-400 tabular-nums">
                    {activeService.highlightMetric.value}
                  </div>
                </div>
                <div className="text-xs font-mono text-slate-300 bg-white/[0.05] px-2.5 py-1 rounded border border-white/[0.08]">
                  Production Standard
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
