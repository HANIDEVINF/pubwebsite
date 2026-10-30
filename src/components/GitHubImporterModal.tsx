import React, { useState } from 'react';
import { X, Github, Key, Check, AlertCircle, ArrowRight, ExternalLink, RefreshCw, Star, Layers, ShieldCheck } from 'lucide-react';
import { fetchUserRepos, convertRepoToProject } from '../services/githubService';
import { GitHubRepo, PortfolioProject, Language } from '../types';

interface GitHubImporterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportProjects: (projects: PortfolioProject[]) => void;
  lang?: Language;
}

export const GitHubImporterModal: React.FC<GitHubImporterModalProps> = ({
  isOpen,
  onClose,
  onImportProjects,
  lang = 'en',
}) => {
  const [activeTab, setActiveTab] = useState<'import' | 'guide'>('import');
  const [username, setUsername] = useState<string>('HANIDEVINF');
  const [token, setToken] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fetchedRepos, setFetchedRepos] = useState<GitHubRepo[]>([]);
  const [selectedRepoIds, setSelectedRepoIds] = useState<Set<number>>(new Set());
  const [importedSuccessCount, setImportedSuccessCount] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setImportedSuccessCount(null);
    setLoading(true);

    const result = await fetchUserRepos(username, token);
    setLoading(false);

    if (!result.success) {
      setError(result.error || 'Failed to fetch repositories from GitHub.');
      setFetchedRepos([]);
    } else {
      setFetchedRepos(result.repos || []);
      // Pre-select first 3 repos by default
      const initialIds = new Set<number>((result.repos || []).slice(0, 3).map((r) => r.id));
      setSelectedRepoIds(initialIds);
    }
  };

  const toggleSelectRepo = (id: number) => {
    setSelectedRepoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleConfirmImport = () => {
    const reposToImport = fetchedRepos.filter((r) => selectedRepoIds.has(r.id));
    if (reposToImport.length === 0) return;

    const newProjects = reposToImport.map((r) => convertRepoToProject(r));
    onImportProjects(newProjects);
    setImportedSuccessCount(newProjects.length);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-[#090d16] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-white">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {lang === 'en'
                  ? 'Connect & Import Your GitHub Projects'
                  : 'Connecter & Importer Vos Projets GitHub'}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === 'en'
                  ? 'Showcase your real repositories on your company portfolio in 1 click'
                  : 'Affichez vos vrais dépôts sur votre portfolio d’agence en 1 clic'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Sub-Tabs */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-slate-800 bg-slate-950/40">
          <button
            onClick={() => setActiveTab('import')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 transition-all ${
              activeTab === 'import'
                ? 'border-blue-500 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {lang === 'en' ? 'Live Importer' : 'Importateur Direct'}
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 transition-all ${
              activeTab === 'guide'
                ? 'border-blue-500 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {lang === 'en'
              ? 'How to Give Access (Instructions)'
              : 'Comment Donner Accès (Guide)'}
          </button>
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {activeTab === 'import' ? (
            <>
              {/* Filter Active Notice */}
              <div className="p-3 rounded-lg bg-violet-950/30 border border-violet-800/40 text-violet-300 text-xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Smart Filter Active: Only pulling Websites, Mobile Apps & Enterprise Logiciel (AI models excluded).'
                      : 'Filtre Actif : Importation exclusive des sites web, apps mobiles et logiciels (modèles IA exclus).'}
                  </span>
                </div>
                <span className="font-mono text-[10px] bg-violet-900/50 px-2 py-0.5 rounded text-violet-200">
                  Strict Mode
                </span>
              </div>

              {/* Fetch Form */}
              <form onSubmit={handleFetch} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                  <div className="sm:col-span-7">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      {lang === 'en'
                        ? 'GitHub Username or Repo URL'
                        : 'Identifiant GitHub ou URL du dépôt'}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. HANIDEVINF or username/my-repo"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-5">
                    <button
                      type="submit"
                      disabled={loading || !username.trim()}
                      className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      {loading ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>{lang === 'en' ? 'Connecting...' : 'Connexion...'}</span>
                        </>
                      ) : (
                        <>
                          <Github className="w-4 h-4" />
                          <span>{lang === 'en' ? 'Fetch Repositories' : 'Récupérer les Dépôts'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Optional Token Accordion */}
                <details className="text-xs text-slate-400 bg-slate-950/60 p-3.5 rounded-lg border border-slate-800/80">
                  <summary className="cursor-pointer font-medium hover:text-slate-200 flex items-center gap-1.5 select-none">
                    <Key className="w-3.5 h-3.5 text-blue-400" />
                    <span>
                      {lang === 'en'
                        ? 'Need to import Private Repositories or avoid rate limits? (Click to add Token)'
                        : 'Besoin d’importer des dépôts privés ou contourner la limite d’API ? (Cliquez)'}
                    </span>
                  </summary>
                  <div className="pt-3 space-y-2">
                    <p className="text-[11px] text-slate-400">
                      {lang === 'en'
                        ? 'Enter a GitHub Personal Access Token (classic with repo scope or fine-grained read-only). Your token stays in memory and is never shared.'
                        : 'Saisissez un Personal Access Token GitHub (portée repo en lecture seule). Votre clé reste confidentielle et n’est jamais enregistrée sur un serveur tiers.'}
                    </p>
                    <input
                      type="password"
                      value={token}
                      onChange={(e) => setToken(e.target.value)}
                      placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </details>
              </form>

              {/* Error Message */}
              {error && (
                <div className="p-3.5 rounded-lg bg-red-950/30 border border-red-900/60 text-red-300 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  <div>{error}</div>
                </div>
              )}

              {/* Success Notification */}
              {importedSuccessCount !== null && (
                <div className="p-3.5 rounded-lg bg-emerald-950/30 border border-emerald-900/60 text-emerald-300 text-xs flex items-center gap-2.5">
                  <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                  <div>
                    {lang === 'en'
                      ? `Successfully imported ${importedSuccessCount} project(s) into your live portfolio!`
                      : `${importedSuccessCount} projet(s) importé(s) avec succès dans votre portfolio !`}
                  </div>
                </div>
              )}

              {/* Fetched Repos List */}
              {fetchedRepos.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>
                      {lang === 'en'
                        ? `Found ${fetchedRepos.length} repositories for ${username}:`
                        : `${fetchedRepos.length} dépôts trouvés pour ${username} :`}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (selectedRepoIds.size === fetchedRepos.length) {
                          setSelectedRepoIds(new Set());
                        } else {
                          setSelectedRepoIds(new Set(fetchedRepos.map((r) => r.id)));
                        }
                      }}
                      className="text-blue-400 hover:text-blue-300 font-medium"
                    >
                      {selectedRepoIds.size === fetchedRepos.length
                        ? lang === 'en'
                          ? 'Deselect All'
                          : 'Tout désélectionner'
                        : lang === 'en'
                        ? 'Select All'
                        : 'Tout sélectionner'}
                    </button>
                  </div>

                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {fetchedRepos.map((repo) => {
                      const isSelected = selectedRepoIds.has(repo.id);
                      return (
                        <div
                          key={repo.id}
                          onClick={() => toggleSelectRepo(repo.id)}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                            isSelected
                              ? 'bg-slate-900 border-blue-500/80 text-white'
                              : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-xs sm:text-sm text-slate-100">
                                {repo.name}
                              </span>
                              {repo.language && (
                                <span className="text-[11px] font-mono text-blue-400">
                                  {repo.language}
                                </span>
                              )}
                              {repo.private && (
                                <span className="text-[10px] bg-amber-950 text-amber-300 px-1.5 py-0.5 rounded">
                                  Private
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400 line-clamp-1">
                              {repo.description || 'No description provided.'}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            {repo.stargazers_count > 0 && (
                              <div className="flex items-center gap-1 text-xs text-amber-400 font-mono">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                <span>{repo.stargazers_count}</span>
                              </div>
                            )}
                            <div
                              className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                isSelected
                                  ? 'bg-blue-600 border-blue-500 text-white'
                                  : 'border-slate-700 bg-slate-950'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Import Button */}
                  <div className="pt-3 flex items-center justify-between border-t border-slate-800">
                    <span className="text-xs text-slate-400">
                      {selectedRepoIds.size}{' '}
                      {lang === 'en' ? 'repository(ies) selected' : 'dépôt(s) sélectionné(s)'}
                    </span>
                    <button
                      type="button"
                      onClick={handleConfirmImport}
                      disabled={selectedRepoIds.size === 0}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors"
                    >
                      <span>
                        {lang === 'en'
                          ? `Add ${selectedRepoIds.size} to Portfolio`
                          : `Ajouter ${selectedRepoIds.size} au Portfolio`}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Guide Tab: Exact Instructions on How to Give Access */
            <div className="space-y-6 text-slate-300 text-xs sm:text-sm leading-relaxed">
              <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/40 text-blue-200">
                <div className="font-semibold text-sm mb-1">
                  {lang === 'en'
                    ? 'How to share access to your GitHub projects:'
                    : 'Comment partager l’accès à vos projets GitHub :'}
                </div>
                <p className="text-xs text-blue-300/90">
                  {lang === 'en'
                    ? 'Depending on whether your repos are public or private, here are the three cleanest ways to give access:'
                    : 'Selon que vos dépôts soient publics ou privés, voici les 3 méthodes recommandées :'}
                </p>
              </div>

              {/* Method 1 */}
              <div className="space-y-2 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center font-mono text-xs">
                    1
                  </span>
                  <span>
                    {lang === 'en'
                      ? 'Method 1: Make Repository Public (Zero Setup)'
                      : 'Méthode 1 : Rendre le Dépôt Public (Zéro configuration)'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 pl-8">
                  {lang === 'en'
                    ? 'If your project doesn’t contain private company secrets or credentials, simply set its visibility to Public under GitHub Repo > Settings > Danger Zone > Change visibility. Then anyone can view it or import it here just by typing your username.'
                    : 'Si votre projet ne contient pas de données secrètes, changez sa visibilité en Public dans GitHub > Settings > Danger Zone > Change visibility. Il devient alors instantanément importable avec votre nom d’utilisateur.'}
                </p>
              </div>

              {/* Method 2 */}
              <div className="space-y-2 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center font-mono text-xs">
                    2
                  </span>
                  <span>
                    {lang === 'en'
                      ? 'Method 2: Create a Read-Only Personal Access Token (PAT)'
                      : 'Méthode 2 : Créer un Personal Access Token (PAT) en lecture seule'}
                  </span>
                </div>
                <div className="text-xs text-slate-400 pl-8 space-y-1.5">
                  <p>
                    {lang === 'en'
                      ? 'To allow secure private repo importing without sharing your account password:'
                      : 'Pour importer des dépôts privés en toute sécurité sans donner votre mot de passe :'}
                  </p>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-300">
                    <li>Go to GitHub: <strong>Settings &gt; Developer settings &gt; Personal access tokens</strong>.</li>
                    <li>Select <strong>Tokens (classic)</strong> &gt; <strong>Generate new token</strong>.</li>
                    <li>Give it a note (e.g., "Agency Portfolio Sync") and check only the <strong>repo (Full control of private repositories)</strong> or <strong>read:org</strong> checkbox.</li>
                    <li>Copy the generated token string (starts with <code>ghp_</code>) and paste it into the token box in this Live Importer tab!</li>
                  </ol>
                </div>
              </div>

              {/* Method 3 */}
              <div className="space-y-2 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center font-mono text-xs">
                    3
                  </span>
                  <span>
                    {lang === 'en'
                      ? 'Method 3: Invite as a Collaborator'
                      : 'Méthode 3 : Inviter en tant que Collaborateur'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 pl-8">
                  {lang === 'en'
                    ? 'If you want our engineering team to review, audit, or deploy your code directly, navigate to your GitHub Repository > Settings > Collaborators > "Add people" and enter our GitHub username or email address. You can set permissions to Read, Triage, or Write.'
                    : 'Pour qu’un ingénieur puisse auditer, optimiser ou déployer votre code, rendez-vous dans le dépôt GitHub > Settings > Collaborators > "Add people" et invitez notre adresse ou identifiant avec les droits en lecture ou écriture.'}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveTab('import')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-2"
                >
                  <span>{lang === 'en' ? 'Back to Live Importer' : 'Retour à l’Importateur'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
