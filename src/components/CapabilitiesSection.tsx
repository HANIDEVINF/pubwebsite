import React, { useState } from 'react';
import { AGENCY_SERVICES } from '../data/agencyData';
import { Check, ArrowRight, Bot, Globe, Smartphone, Server } from 'lucide-react';
import { Language } from '../types';

interface CapabilitiesSectionProps {
  onSelectServiceForEstimate: (serviceId: string) => void;
  lang?: Language;
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onSelectServiceForEstimate,
  lang = 'en',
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

  const getTitle = (s: typeof activeService) => (lang === 'ar' && s.titleAr) ? s.titleAr : lang === 'fr' ? s.titleFr : s.title;
  const getTagline = (s: typeof activeService) => (lang === 'ar' && s.taglineAr) ? s.taglineAr : lang === 'fr' ? s.taglineFr : s.tagline;
  const getDescription = (s: typeof activeService) => (lang === 'ar' && s.descriptionAr) ? s.descriptionAr : lang === 'fr' ? s.descriptionFr : s.description;
  const getDeliverables = (s: typeof activeService) => (lang === 'ar' && s.deliverablesAr) ? s.deliverablesAr : lang === 'fr' ? s.deliverablesFr : s.deliverables;
  const getMetricLabel = (s: typeof activeService) => (lang === 'ar' && s.highlightMetric.labelAr) ? s.highlightMetric.labelAr : lang === 'fr' ? s.highlightMetric.labelFr : s.highlightMetric.label;

  return (
    <section id="capabilities" className="py-20 md:py-28 border-b border-white/[0.08] bg-[#07050d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-400 uppercase mb-3">
            <span>02. {lang === 'ar' ? 'ركائز الهندسة والتطوير' : 'Engineering Pillars'}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>
              {lang === 'ar'
                ? 'هندسة معمارية مخصصة'
                : lang === 'fr'
                ? 'Architectures Sur-Mesure'
                : 'Bespoke Architecture'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            {lang === 'ar'
              ? 'منصات الويب، برمجيات المؤسسات وأنظمة الأتمتة الذكية'
              : lang === 'fr'
              ? 'Plateformes Web, Logiciels Métier & Automatisations'
              : 'Web Platforms, Multi-Role Logiciel & AI Automations'}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {lang === 'ar'
              ? 'مصممة وفق أعلى المعايير المؤسسية دون قوالب جاهزة. كل سطر برمجي مصمم ليتناسب مع عملياتك وواقع السوق المحلي والدفع عند الاستلام بـ 58 ولاية.'
              : lang === 'fr'
              ? 'Conçu selon les standards industriels sans templates génériques. Chaque ligne de code est adaptée à vos processus réels et vos contraintes logistiques.'
              : 'Built to enterprise standard with zero generic templates. Every line of code is tailored to your business operations and local payment realities (including DZD and 58-wilaya COD).'}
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
                className={`flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                {getServiceIcon(service.id)}
                <span className="truncate">{getTitle(service)}</span>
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
                {getTagline(activeService)}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {getTitle(activeService)}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed pt-1">
                {getDescription(activeService)}
              </p>
            </div>

            {/* Key Deliverables */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {lang === 'ar'
                  ? 'المواصفات الفنية والمخرجات المعتمدة'
                  : lang === 'fr'
                  ? 'Spécifications Techniques & Livrables'
                  : 'Verified Specifications & Features'}
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {getDeliverables(activeService).map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                  >
                    <Check className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="pt-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                {lang === 'ar'
                  ? 'حزمة التقنيات والبيئات البرمجية'
                  : lang === 'fr'
                  ? 'Technologies & Frameworks'
                  : 'Core Technology Stack'}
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
                className="px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 rounded-xl transition-all shadow-md shadow-violet-600/20 flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {lang === 'ar'
                    ? `تقدير تكلفة: ${getTitle(activeService)}`
                    : lang === 'fr'
                    ? `Estimer un projet : ${activeService.titleFr}`
                    : `Estimate a ${activeService.title}`}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              <a
                href="#portfolio"
                className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {lang === 'ar'
                  ? 'مشاهدة المشاريع المنجزة'
                  : lang === 'fr'
                  ? 'Voir les Réalisations'
                  : 'See Live Client Work'}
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
                    {getMetricLabel(activeService)}
                  </div>
                  <div className="text-2xl font-bold font-mono text-emerald-400 tabular-nums">
                    {activeService.highlightMetric.value}
                  </div>
                </div>
                <div className="text-xs font-mono text-slate-300 bg-white/[0.05] px-2.5 py-1 rounded border border-white/[0.08]">
                  {lang === 'ar' ? 'معيار إنتاجي' : 'Production Standard'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Trust: Before vs With Ghena Systems */}
        <div className="mt-14 rounded-2xl bg-black/40 border border-white/[0.08] p-6 sm:p-8">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h4 className="text-lg sm:text-xl font-bold text-white">
              {lang === 'ar'
                ? 'الأثر الملموس على أعمال شركتك'
                : lang === 'fr'
                ? 'L’Impact Concret sur Votre Entreprise'
                : 'The Tangible Impact on Your Business'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {lang === 'ar'
                ? 'لماذا تستبدل الشركات الصاعدة الفوضى اليدوية بأنظمتنا المهندسة خصيصاً لهم:'
                : lang === 'fr'
                ? 'Pourquoi nos clients remplacent les processus manuels par nos systèmes sur-mesure :'
                : 'Why growing businesses switch from manual chaos to our bespoke engineering:'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Old Way */}
            <div className="p-5 rounded-xl bg-red-950/20 border border-red-900/40 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400 uppercase">
                <span>{lang === 'ar' ? 'الطريقة اليدوية التقليدية' : 'Traditional Manual Way'}</span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-red-400">✕</span>
                  <span>
                    {lang === 'ar'
                      ? 'تأخر الردود على واتساب من ساعتين إلى 6 ساعات، وفقدان المشترين الجادين في العطلات.'
                      : 'Manual WhatsApp replies with 2 to 6 hours delay, losing high-intent weekend buyers.'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">✕</span>
                  <span>
                    {lang === 'ar'
                      ? 'جداول Excel مشتتة تتسبب في تضارب المخزون بين المحلات والطلبات الإلكترونية.'
                      : 'Scattered Excel spreadsheets causing stock discrepancies between shop and online orders.'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">✕</span>
                  <span>
                    {lang === 'ar'
                      ? 'ساعات تُهدر في كتابة الفواتير يدوياً وإعادة إدخال أرقام التتبع لشركات التوصيل.'
                      : 'Hours spent typing invoices and re-entering tracking numbers for carrier delivery.'}
                  </span>
                </li>
              </ul>
            </div>

            {/* With Ghena Systems */}
            <div className="p-5 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase">
                <span>{lang === 'ar' ? 'مع هندسة GHENA SYSTEMS' : 'With Ghena Systems Engineering'}</span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-200">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>
                    <strong>{lang === 'ar' ? 'رد فوري في 3 ثوانٍ:' : 'Instant 3-Second Responses:'}</strong>{' '}
                    {lang === 'ar'
                      ? 'استقبال آلي على واتساب وإنستغرام والمكالمات الهاتفية على مدار الساعة.'
                      : '24/7 autonomous WhatsApp, Instagram & phone reception.'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>
                    <strong>{lang === 'ar' ? 'برمجيات مكتبية موحدة:' : 'Unified Multi-Role Logiciel:'}</strong>{' '}
                    {lang === 'ar'
                      ? 'مزامنة لحظية للمخزون بين الكاشير POS والمستودع والمتجر الإلكتروني.'
                      : 'Instant stock sync across POS cashiers, warehouse & web.'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>
                    <strong>{lang === 'ar' ? 'ملكية تامة 100%:' : '100% Code Ownership:'}</strong>{' '}
                    {lang === 'ar'
                      ? 'بدون أي اشتراكات شهرية متكررة أو ضرائب لشركات البرمجيات الأمريكية.'
                      : 'Zero monthly subscription tax to third-party American SaaS.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
