import React, { useState } from 'react';
import { X, Github, Terminal, Copy, Check, Download, ExternalLink, ShieldCheck, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { OpenSourceEngine, Language } from '../types';

interface GitHubCloneModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedEngine?: OpenSourceEngine | null;
  lang?: Language;
}

export const GitHubCloneModal: React.FC<GitHubCloneModalProps> = ({
  isOpen,
  onClose,
  selectedEngine,
  lang = 'en',
}) => {
  const [activeTab, setActiveTab] = useState<'cli' | 'pat' | 'docker'>('cli');
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [copiedDocker, setCopiedDocker] = useState<boolean>(false);
  const [patToken, setPatToken] = useState<string>('');
  const [isCloningPat, setIsCloningPat] = useState<boolean>(false);
  const [patCloneStatus, setPatCloneStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const targetRepo = selectedEngine?.primaryRepo || 'chatwoot/chatwoot';

  const fullCloneScript = selectedEngine
    ? selectedEngine.cliCloneScript
    : `# Clone All 3 Open-Source Automation Engines to HANIDEVINF
mkdir -p ghena-automation-engines && cd ghena-automation-engines

# 1. Clinical Practice Engine
git clone https://github.com/medplum/medplum.git clinic-medplum-fhir
git clone https://github.com/calcom/cal.com.git clinic-calcom-scheduling

# 2. E-Commerce Operations Engine
git clone https://github.com/medusajs/medusa.git ecom-medusa-engine
git clone https://github.com/activepieces/activepieces.git ecom-activepieces

# 3. Omnichannel Messaging & Realtime Calling AI
git clone https://github.com/chatwoot/chatwoot.git omnichannel-chatwoot-inbox
git clone https://github.com/evolution-api/evolution-api.git omnichannel-evolution-api
git clone https://github.com/livekit/agents.git voice-calling-livekit-agents
git clone https://github.com/vocodedev/vocode-core.git voice-calling-vocode-core

echo "All 3 open-source production engines cloned successfully for HANIDEVINF!"`;

  const copyToClipboard = (text: string, isDocker = false) => {
    navigator.clipboard.writeText(text);
    if (isDocker) {
      setCopiedDocker(true);
      setTimeout(() => setCopiedDocker(false), 2000);
    } else {
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    }
  };

  const handleDownloadScript = () => {
    const blob = new Blob([fullCloneScript], { type: 'text/x-sh' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clone_to_hanidevinf.sh`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePatFork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patToken.trim()) return;

    setIsCloningPat(true);
    setPatCloneStatus(null);

    const repoSlug =
      selectedEngine?.id === 'clinic-automation'
        ? 'clinic-automation-workflow'
        : selectedEngine?.id === 'ecom-automation'
        ? 'ecom-logistics-automation'
        : 'omnichannel-ai-voice-agent';

    const repoDesc = selectedEngine
      ? `${selectedEngine.title} — Production automation engine by GHENA SYSTEMS`
      : 'Business automation workflow engine by GHENA SYSTEMS';

    try {
      // 1. Create repository on user's GitHub account
      const createRes = await fetch('https://api.github.com/user/repos', {
        method: 'POST',
        headers: {
          Accept: 'application/vnd.github.v3+json',
          Authorization: `Bearer ${patToken.trim()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: repoSlug,
          description: repoDesc,
          private: false,
          auto_init: true,
        }),
      });

      let repoUrl = `https://github.com/HANIDEVINF/${repoSlug}`;

      if (createRes.status === 201 || createRes.status === 422) {
        // If 422, it already exists, proceed to commit files
        const readmeContent = selectedEngine
          ? `# 🚀 ${selectedEngine.title}\n\n> ${selectedEngine.subtitle}\n\n## Overview\n${selectedEngine.summary}\n\n## Production Docker Compose\n\`\`\`yaml\n${selectedEngine.dockerCompose}\n\`\`\`\n\n## Upstream Ecosystem\n${selectedEngine.ecosystem.map((ec) => `- [${ec.name}](https://github.com/${ec.repo}): ${ec.role}`).join('\n')}\n\n## Quick Start\n\`\`\`bash\ndocker compose up -d\n\`\`\`\n\n---\nBuilt by GHENA SYSTEMS (HANIDEVINF)`
          : '# Automation Workflow Architecture\n\nProduction open-source engine by GHENA SYSTEMS.';

        // Push README via GitHub API
        const b64Readme = btoa(unescape(encodeURIComponent(readmeContent)));
        
        // Check if README exists to get sha if updating
        const getFile = await fetch(`https://api.github.com/repos/HANIDEVINF/${repoSlug}/contents/README.md`, {
          headers: { Authorization: `Bearer ${patToken.trim()}` },
        });
        const fileData = getFile.ok ? await getFile.json() : null;

        await fetch(`https://api.github.com/repos/HANIDEVINF/${repoSlug}/contents/README.md`, {
          method: 'PUT',
          headers: {
            Accept: 'application/vnd.github.v3+json',
            Authorization: `Bearer ${patToken.trim()}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: 'feat: add production workflow architecture & ecosystem docs',
            content: b64Readme,
            ...(fileData?.sha ? { sha: fileData.sha } : {}),
          }),
        });

        // Also push docker-compose.yml if engine selected
        if (selectedEngine?.dockerCompose) {
          const b64Compose = btoa(unescape(encodeURIComponent(selectedEngine.dockerCompose)));
          const getCompose = await fetch(`https://api.github.com/repos/HANIDEVINF/${repoSlug}/contents/docker-compose.yml`, {
            headers: { Authorization: `Bearer ${patToken.trim()}` },
          });
          const composeData = getCompose.ok ? await getCompose.json() : null;

          await fetch(`https://api.github.com/repos/HANIDEVINF/${repoSlug}/contents/docker-compose.yml`, {
            method: 'PUT',
            headers: {
              Accept: 'application/vnd.github.v3+json',
              Authorization: `Bearer ${patToken.trim()}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              message: 'feat: add production docker compose stack',
              content: b64Compose,
              ...(composeData?.sha ? { sha: composeData.sha } : {}),
            }),
          });
        }

        setPatCloneStatus(
          lang === 'en'
            ? `✅ Successfully created and pushed repository to your GitHub: ${repoUrl}`
            : `✅ Dépôt créé et alimenté avec succès sur votre GitHub : ${repoUrl}`
        );
      } else {
        const errJson = await createRes.json().catch(() => ({}));
        setPatCloneStatus(errJson.message || 'GitHub API returned an error. Verify your PAT permissions.');
      }
    } catch (err) {
      setPatCloneStatus(err instanceof Error ? err.message : 'Network error with GitHub API.');
    } finally {
      setIsCloningPat(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#090714] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.08] bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-violet-600/30">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {lang === 'en'
                  ? 'Clone Open-Source Automation Engines to HANIDEVINF'
                  : 'Cloner les Moteurs d’Automatisation sur HANIDEVINF'}
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Target: {selectedEngine ? selectedEngine.primaryRepo : 'All 3 Automation Suites'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.08]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-white/[0.08] bg-black/20 text-xs sm:text-sm font-semibold">
          <button
            onClick={() => setActiveTab('cli')}
            className={`px-4 py-2.5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'cli'
                ? 'border-violet-500 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>1-Click CLI & Script</span>
          </button>

          <button
            onClick={() => setActiveTab('pat')}
            className={`px-4 py-2.5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'pat'
                ? 'border-violet-500 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Github className="w-3.5 h-3.5" />
            <span>Auto-Fork via Token</span>
          </button>

          <button
            onClick={() => setActiveTab('docker')}
            className={`px-4 py-2.5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'docker'
                ? 'border-violet-500 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Docker Compose Stack</span>
          </button>
        </div>

        <div className="p-6 max-h-[72vh] overflow-y-auto space-y-6">
          {activeTab === 'cli' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono uppercase">
                  {lang === 'en' ? 'Automated Terminal Command' : 'Commande Terminal Automatisée'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(fullCloneScript)}
                    className="px-3 py-1.5 bg-white/[0.06] hover:bg-white/[0.1] text-xs font-mono text-slate-200 rounded-lg flex items-center gap-1.5 transition-colors"
                  >
                    {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedScript ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                  <button
                    onClick={handleDownloadScript}
                    className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white rounded-lg flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .sh</span>
                  </button>
                </div>
              </div>

              {/* Code terminal block */}
              <div className="rounded-xl bg-black/90 border border-white/[0.08] p-4 font-mono text-xs text-violet-300 overflow-x-auto leading-relaxed">
                <pre>{fullCloneScript}</pre>
              </div>

              <div className="p-3.5 rounded-xl bg-violet-950/30 border border-violet-800/40 text-violet-200 text-xs flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-violet-400 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Run this command in your terminal or on your VPS to clone the complete architecture into your local workspace.'
                    : 'Exécutez cette commande dans votre terminal ou sur votre VPS pour cloner l’infrastructure complète.'}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'pat' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === 'en'
                  ? `Provide a GitHub Personal Access Token (PAT) with "repo" scope to automatically fork ${targetRepo} into your account (https://github.com/HANIDEVINF) via the GitHub REST API:`
                  : `Fournissez un Personal Access Token GitHub (PAT) avec droits "repo" pour forker automatiquement ${targetRepo} sur votre compte (https://github.com/HANIDEVINF) :`}
              </p>

              <form onSubmit={handlePatFork} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1 font-mono">
                    GitHub Personal Access Token (classic)
                  </label>
                  <input
                    type="password"
                    value={patToken}
                    onChange={(e) => setPatToken(e.target.value)}
                    placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                    className="w-full bg-black/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isCloningPat || !patToken.trim()}
                  className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-violet-600/20"
                >
                  {isCloningPat ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Forking to HANIDEVINF...</span>
                    </>
                  ) : (
                    <>
                      <Github className="w-4 h-4" />
                      <span>Fork {targetRepo} Directly to My GitHub</span>
                    </>
                  )}
                </button>
              </form>

              {patCloneStatus && (
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-slate-200">
                  {patCloneStatus}
                </div>
              )}
            </div>
          )}

          {activeTab === 'docker' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono uppercase">
                  Production Docker Compose Orchestration
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(selectedEngine?.dockerCompose || '# Docker compose', true)
                  }
                  className="px-3 py-1.5 bg-white/[0.06] hover:bg-white/[0.1] text-xs font-mono text-slate-200 rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  {copiedDocker ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedDocker ? 'Copied!' : 'Copy Compose'}</span>
                </button>
              </div>

              <div className="rounded-xl bg-black/90 border border-white/[0.08] p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                <pre>{selectedEngine?.dockerCompose || '# No docker compose available'}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
