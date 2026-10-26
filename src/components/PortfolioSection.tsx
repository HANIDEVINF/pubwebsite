import React, { useState } from 'react';
import { PortfolioProject, ServiceCategory } from '../types';
import { ExternalLink, Github, Star, Sparkles, Plus, Code2, Check, ArrowRight } from 'lucide-react';

interface PortfolioSectionProps {
  projects: PortfolioProject[];
  onOpenGitHubModal: () => void;
  onOpenConsultation: () => void;
  lang: 'en' | 'fr';
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  projects,
  onOpenGitHubModal,
  onOpenConsultation,
  lang,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const getCategoryLabel = (cat: ServiceCategory) => {
    switch (cat) {
      case 'all':
        return lang === 'en' ? 'All Deliverables' : 'Tous les Projets';
      case 'ai-automation':
        return lang === 'en' ? 'AI Automation' : 'Automatisation IA';
      case 'websites':
        return lang === 'en' ? 'Websites & Platforms' : 'Sites & Plateformes Web';
      case 'mobile':
        return lang === 'en' ? 'Mobile Apps' : 'Applications Mobiles';
      case 'logiciel':
        return lang === 'en' ? 'Custom Logiciel' : 'Logiciels Sur-Mesure';
      default:
        return cat;
    }
  };

  return (
    <section id="portfolio" className="py-20 md:py-28 border-b border-slate-800/80 bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & GitHub Sync Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 uppercase mb-3">
              <span>03. Proven Delivery</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{lang === 'en' ? 'Production Case Studies' : 'Cas Clients & Dépôts'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              {lang === 'en'
                ? 'Flagship Systems & GitHub Open Source Deployments'
                : 'Systèmes Déployés & Réalisations Open Source GitHub'}
            </h2>
            <p className="mt-4 text-base text-slate-300">
              {lang === 'en'
                ? 'Explore real enterprise platforms, autonomous customer service agents, and custom logiciel architectures. You can also sync your own GitHub repositories directly into this portfolio.'
                : 'Découvrez des plateformes d’entreprise, des agents IA autonomes et des logiciels métier sur-mesure. Vous pouvez aussi synchroniser vos propres dépôts GitHub.'}
            </p>
          </div>

          {/* Connect GitHub Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenGitHubModal}
              className="px-4 py-3 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-lg transition-all flex items-center gap-2.5 shadow-sm"
            >
              <Github className="w-4 h-4 text-white" />
              <span>{lang === 'en' ? 'Sync From Your GitHub' : 'Importer Depuis Votre GitHub'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Segmented Filter Controls */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-xl border border-slate-800 w-fit max-w-full overflow-x-auto mb-10">
          {(['all', 'ai-automation', 'websites', 'mobile', 'logiciel'] as ServiceCategory[]).map(
            (cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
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
              className="group rounded-2xl bg-slate-900/40 border border-slate-800/90 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-all duration-300 hover:shadow-xl"
            >
              <div>
                {/* Media frame */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Badges / indicators */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] font-semibold text-blue-300 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-slate-800">
                      {getCategoryLabel(project.category)}
                    </span>

                    {project.source === 'github' ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-amber-300 bg-black/80 px-2 py-0.5 rounded border border-slate-800">
                        <Github className="w-3 h-3" />
                        <span>GitHub Repo</span>
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-emerald-400 bg-black/70 px-2 py-0.5 rounded">
                        Live Client
                      </span>
                    )}
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 space-y-4">
                  {/* Clean unboxed metadata with separators */}
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                    <span>{project.client}</span>
                    {project.language && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-blue-400">{project.language}</span>
                      </>
                    )}
                    {project.stars !== undefined && project.stars > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="flex items-center gap-1 text-amber-400">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{project.stars}</span>
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Quantitative proof metrics */}
                  <div className="grid grid-cols-2 gap-2 py-2 border-y border-slate-800/80">
                    {project.metrics.slice(0, 2).map((m, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-slate-950/60">
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                          {m.label}
                        </div>
                        <div className="text-sm font-bold font-mono text-emerald-400 tabular-nums">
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
                          <span aria-hidden="true" className="text-slate-600">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action footer */}
              <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors"
                >
                  <span>{lang === 'en' ? 'View Architecture' : 'Voir l’Architecture'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
                      title="Inspect GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
                      title="View Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state if user filters to something with 0 */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-slate-900/30 rounded-2xl border border-slate-800 p-8">
            <p className="text-sm text-slate-400">
              {lang === 'en'
                ? 'No projects in this category yet. Click "Sync From Your GitHub" to import your own repositories!'
                : 'Aucun projet dans cette catégorie pour le moment. Cliquez sur "Importer Depuis Votre GitHub" !'}
            </p>
            <button
              onClick={onOpenGitHubModal}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold"
            >
              {lang === 'en' ? 'Import GitHub Projects Now' : 'Importer Vos Dépôts Maintenant'}
            </button>
          </div>
        )}

        {/* Modal for detailed project architecture */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#090d16] border border-slate-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase text-blue-400">
                    {getCategoryLabel(selectedProject.category)}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                  <div className="text-xs text-slate-400 mt-1 font-mono">
                    Client: {selectedProject.client}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>{selectedProject.fullDescription}</p>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                    {lang === 'en' ? 'Verified Outcomes' : 'Résultats Mesurés'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedProject.metrics.map((m, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-slate-900">
                        <div className="text-[11px] text-slate-400">{m.label}</div>
                        <div className="text-base font-bold font-mono text-emerald-400 mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                    {lang === 'en' ? 'Engineering Stack' : 'Stack Technique'}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository on GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div />
                )}

                <button
                  onClick={() => {
                    setSelectedProject(null);
                    onOpenConsultation();
                  }}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition-colors"
                >
                  {lang === 'en' ? 'Request Similar Build' : 'Demander un Système Similaire'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
