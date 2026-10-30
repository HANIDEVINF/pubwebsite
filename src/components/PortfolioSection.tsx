import React, { useState } from 'react';
import { PortfolioProject, ServiceCategory, Language } from '../types';
import { ExternalLink, Github, Star, CheckCircle2, ArrowRight, Eye, Monitor, Smartphone, Maximize2, X } from 'lucide-react';

interface PortfolioSectionProps {
  projects: PortfolioProject[];
  onOpenGitHubModal: () => void;
  onOpenConsultation: () => void;
  lang?: Language;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  projects,
  onOpenGitHubModal,
  onOpenConsultation,
  lang = 'en',
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const getCategoryLabel = (cat: ServiceCategory) => {
    switch (cat) {
      case 'all':
        return lang === 'ar' ? 'جميع الأعمال والأنظمة' : lang === 'fr' ? 'Toutes les Réalisations' : 'All Live Deliverables';
      case 'websites':
        return lang === 'ar' ? 'مواقع وتجارة إلكترونية' : lang === 'fr' ? 'Sites Web & E-Commerce' : 'Websites & E-Commerce';
      case 'logiciel':
        return lang === 'ar' ? 'برمجيات مؤسسات وERP' : lang === 'fr' ? 'Logiciels & ERP' : 'Enterprise Logiciel & ERP';
      case 'mobile':
        return lang === 'ar' ? 'متاجر وتطبيقات جوال' : lang === 'fr' ? 'Boutiques Mobiles' : 'Mobile Storefronts';
      case 'ai-automation':
        return lang === 'ar' ? 'أنظمة أتمتة الذكاء' : lang === 'fr' ? 'Automatisations IA' : 'AI Automations';
      default:
        return cat;
    }
  };

  return (
    <section id="portfolio" className="py-20 md:py-28 border-b border-white/[0.08] bg-[#07050d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-400 uppercase mb-3">
              <span>01. {lang === 'ar' ? 'دراسات الحالة للمشاريع' : 'Production Case Studies'}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>
                {lang === 'ar'
                  ? 'أنظمة حقيقية منشورة للعملاء'
                  : lang === 'fr'
                  ? 'Systèmes Déployés en Production'
                  : 'Real Client Systems'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
              {lang === 'ar'
                ? 'مواقع العملاء، برمجيات المؤسسات ومنصات التجارة الرقمية'
                : lang === 'fr'
                ? 'Sites Web Clients, Logiciels Métier & Plateformes E-Commerce'
                : 'Client Websites, Multi-Role Logiciel & E-Commerce Platforms'}
            </h2>
            <p className="mt-4 text-base text-slate-300">
              {lang === 'ar'
                ? 'استكشف سجل إنجازاتنا البرمجية الميدانية، من منصة عيادات تجميل كلينيكا إلى أنظمة ERP بالدينار الجزائري وتطبيقات التجارة الفاخرة.'
                : lang === 'fr'
                ? 'Explorez nos réalisations réelles : de la plateforme médicale Tadjmeel Clinica aux suites logicielles ERP algériennes en DZD et boutiques de luxe.'
                : 'Explorez nos réalisations réelles : de la plateforme médicale Tadjmeel Clinica aux suites logicielles ERP algériennes en DZD et boutiques de luxe.'}
            </p>
          </div>

          {/* GitHub Sync Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenGitHubModal}
              className="px-4 py-3 text-xs sm:text-sm font-semibold text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-violet-500/50 rounded-xl transition-all flex items-center gap-2.5 shadow-sm cursor-pointer"
            >
              <Github className="w-4 h-4 text-white" />
              <span>
                {lang === 'ar'
                  ? 'مزامنة من مستودعات GitHub'
                  : lang === 'fr'
                  ? 'Synchroniser Depuis GitHub'
                  : 'Sync From HANIDEVINF GitHub'}
              </span>
            </button>
          </div>
        </div>

        {/* Interactive Segmented Filter Controls */}
        <div className="flex items-center gap-1.5 p-1 bg-white/[0.03] rounded-xl border border-white/[0.08] w-fit max-w-full overflow-x-auto mb-10">
          {(['all', 'websites', 'logiciel'] as ServiceCategory[]).map(
            (cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  {getCategoryLabel(cat)}
                </button>
              );
            }
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl bg-[#0c0a17]/60 border border-white/[0.08] overflow-hidden flex flex-col justify-between hover:border-violet-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-900/10"
            >
              <div>
                {/* Media frame */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a17] via-[#0c0a17]/20 to-transparent" />

                  {/* Header badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] font-bold text-violet-300 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/[0.1]">
                      {getCategoryLabel(project.category)}
                    </span>

                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-emerald-400 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-md border border-emerald-900/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>Live Client Production</span>
                    </span>
                  </div>

                  {/* Quick Preview Hover Trigger */}
                  {project.liveDemoUrl && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs">
                      <button
                        onClick={() => setPreviewProject(project)}
                        className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xl transition-transform hover:scale-105"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{lang === 'en' ? 'Open Live Preview' : 'Aperçu en Direct'}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Content body */}
                <div className="p-6 space-y-4">
                  {/* Clean unboxed metadata */}
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                    <span className="text-violet-300 font-semibold">{project.client}</span>
                    {project.language && (
                      <>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span>{project.language}</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors line-clamp-1">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Quantitative proof metrics */}
                  <div className="grid grid-cols-2 gap-2 py-2 border-y border-white/[0.08]">
                    {project.metrics.slice(0, 2).map((m, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-black/40 border border-white/[0.04]">
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                          {m.label}
                        </div>
                        <div className="text-xs sm:text-sm font-bold font-mono text-emerald-400 mt-0.5 tabular-nums">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Unboxed tech tags with typographic separators */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-400 font-mono">
                    {project.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span>{tag}</span>
                        {idx < project.tags.length - 1 && (
                          <span aria-hidden="true" className="text-slate-700">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action footer */}
              <div className="px-6 py-4 bg-black/30 border-t border-white/[0.08] flex items-center justify-between">
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1.5 transition-colors"
                  >
                    <span>{lang === 'en' ? 'Launch Website' : 'Ouvrir le Site'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    onClick={() => setPreviewProject(project)}
                    className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1.5 transition-colors"
                  >
                    <span>{lang === 'en' ? 'Inspect Details' : 'Détails du Projet'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPreviewProject(project)}
                    className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-white/[0.06] transition-colors"
                    title="Interactive Preview"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-white/[0.06] transition-colors"
                      title="Inspect GitHub Source"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Live In-App Preview Modal */}
        {previewProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
            <div className="bg-[#090714] border border-white/[0.1] rounded-2xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden shadow-2xl">
              {/* Top bar of modal */}
              <div className="px-6 py-4 border-b border-white/[0.08] bg-black/40 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      {previewProject.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono">
                      Client: {previewProject.client}
                    </p>
                  </div>
                </div>

                {/* Device viewport switcher + direct link + close */}
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-1 p-1 bg-white/[0.04] rounded-lg border border-white/[0.08]">
                    <button
                      onClick={() => setPreviewDevice('desktop')}
                      className={`p-1.5 rounded text-xs transition-colors ${
                        previewDevice === 'desktop'
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Desktop View"
                    >
                      <Monitor className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPreviewDevice('mobile')}
                      className={`p-1.5 rounded text-xs transition-colors ${
                        previewDevice === 'mobile'
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Mobile View"
                    >
                      <Smartphone className="w-4 h-4" />
                    </button>
                  </div>

                  {previewProject.liveDemoUrl && (
                    <a
                      href={previewProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <span>{lang === 'en' ? 'Open in New Tab' : 'Ouvrir'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    onClick={() => setPreviewProject(null)}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.08]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Viewport frame */}
              <div className="flex-1 bg-black/60 p-4 sm:p-6 overflow-y-auto flex items-center justify-center">
                {previewProject.liveDemoUrl ? (
                  <div
                    className={`transition-all duration-300 h-full rounded-xl overflow-hidden border border-white/[0.1] bg-white shadow-2xl ${
                      previewDevice === 'mobile' ? 'w-[375px]' : 'w-full'
                    }`}
                  >
                    <iframe
                      src={previewProject.liveDemoUrl}
                      title={previewProject.title}
                      className="w-full h-full border-0"
                      sandbox="allow-scripts allow-same-origin allow-forms"
                    />
                  </div>
                ) : (
                  <div className="max-w-2xl text-center space-y-4 p-8 bg-[#0c0a17] border border-white/[0.08] rounded-2xl">
                    <img
                      src={previewProject.image}
                      alt={previewProject.title}
                      className="w-full h-64 object-cover rounded-xl"
                    />
                    <h3 className="text-xl font-bold text-white">{previewProject.title}</h3>
                    <p className="text-sm text-slate-300">{previewProject.fullDescription}</p>
                  </div>
                )}
              </div>

              {/* Bottom Project Architecture Bar */}
              <div className="px-6 py-3.5 border-t border-white/[0.08] bg-black/40 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <div className="flex items-center gap-3 text-slate-400">
                  <span>Stack:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {previewProject.tags.slice(0, 4).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-white/[0.05] text-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {previewProject.githubUrl && (
                    <a
                      href={previewProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{previewProject.githubUrl.replace('https://github.com/', '')}</span>
                    </a>
                  )}

                  <button
                    onClick={() => {
                      setPreviewProject(null);
                      onOpenConsultation();
                    }}
                    className="px-3.5 py-1.5 bg-white text-slate-900 rounded-md font-semibold hover:bg-slate-200 transition-colors"
                  >
                    {lang === 'en' ? 'Commission Similar System' : 'Demander un Système Similaire'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
