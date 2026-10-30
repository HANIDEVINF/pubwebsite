import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { OPEN_SOURCE_AUTOMATIONS } from '../data/openSourceAutomations';
import { OpenSourceEngine, Language } from '../types';
import {
  Github,
  Play,
  CheckCircle2,
  PhoneCall,
  Mic,
  MessageSquare,
  FileText,
  Volume2,
  Terminal,
  ExternalLink,
  Zap,
  ArrowRight,
  ShieldCheck,
  Layers,
  Sparkles,
  PhoneForwarded,
  Radio,
  Check
} from 'lucide-react';

interface OpenSourceWorkflowsSectionProps {
  onOpenCloneModal: (engine: OpenSourceEngine) => void;
  lang?: Language;
}

export const OpenSourceWorkflowsSection: React.FC<OpenSourceWorkflowsSectionProps> = ({
  onOpenCloneModal,
  lang = 'en',
}) => {
  const [selectedEngineId, setSelectedEngineId] = useState<
    'clinic-automation' | 'ecom-automation' | 'omnichannel-voice-ai'
  >('omnichannel-voice-ai');

  const [activeSimulationMode, setActiveSimulationMode] = useState<
    'voice-call' | 'voice-note' | 'image-ocr'
  >('voice-call');

  const [isSimulatingCall, setIsSimulatingCall] = useState<boolean>(false);
  const [callDuration, setCallDuration] = useState<number>(0);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  const activeEngine =
    OPEN_SOURCE_AUTOMATIONS.find((e) => e.id === selectedEngineId) ||
    OPEN_SOURCE_AUTOMATIONS[2];

  const handleToggleCall = () => {
    if (isSimulatingCall) {
      setIsSimulatingCall(false);
      setCallDuration(0);
    } else {
      setIsSimulatingCall(true);
      const interval = setInterval(() => {
        setCallDuration((prev) => {
          if (prev >= 8) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
  };

  return (
    <section id="ai-systems" className="py-24 md:py-32 border-b border-white/[0.08] bg-[#07050d] relative overflow-hidden">
      {/* Dynamic ambient cyberpunk glow */}
      <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-[550px] h-[550px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/50 border border-violet-800/60 text-xs font-mono font-semibold text-violet-300 uppercase mb-3">
            <Zap className="w-3.5 h-3.5 text-violet-400" />
            <span>
              {lang === 'ar'
                ? 'معماريات الأتمتة مفتوحة المصدر'
                : lang === 'fr'
                ? 'ARCHITECTURES OPEN SOURCE D’AUTOMATISATION'
                : 'OPEN-SOURCE AUTOMATION ARCHITECTURE'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance leading-tight">
            {lang === 'ar' ? (
              <>
                محركات أتمتة مجربة ميدانياً للـ{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400">
                  عيادات، التجارة الإلكترونية والمكالمات الذكية
                </span>
              </>
            ) : lang === 'fr' ? (
              <>
                Moteurs de Workflows Éprouvés :{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400">
                  Cliniques, E-Com & IA Omnicanale
                </span>
              </>
            ) : (
              <>
                Battle-Tested Workflow Engines for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400">
                  Clinics, E-Com & Omnichannel AI
                </span>
              </>
            )}
          </h2>

          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            {lang === 'ar'
              ? 'نقوم بهندسة وتخصيص ونشر أقوى مستودعات الأتمتة مفتوحة المصدر في العالم. يمكنك تجربة تدفقات البيانات الحية ونشرها على بنيتك التحتية الخاصة واستنساخها لحساب GitHub الخاص بك.'
              : lang === 'fr'
              ? 'Nous concevons et déployons les meilleurs dépôts open source au monde. Testez leurs pipelines en direct, déployez-les sur vos serveurs et clonez-les directement sur votre GitHub.'
              : 'We architect, customize, and deploy the world’s leading open-source automation repositories. You can inspect their live pipelines, deploy them on your private infrastructure, and clone them directly to your GitHub profile.'}
          </p>
        </div>

        {/* 3 Engine Switcher Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
          {OPEN_SOURCE_AUTOMATIONS.map((engine) => {
            const isSelected = selectedEngineId === engine.id;
            return (
              <button
                key={engine.id}
                onClick={() => setSelectedEngineId(engine.id)}
                className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'bg-[#100d22] border-violet-500 shadow-xl shadow-violet-950/40 text-white'
                    : 'bg-[#0a0815]/60 border-white/[0.08] text-slate-400 hover:border-white/[0.18] hover:text-slate-200'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="engine-active-glow"
                    className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-indigo-600/10 pointer-events-none"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}

                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-violet-400">
                    {engine.stars}
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-slate-300">
                    {engine.primaryRepo}
                  </span>
                </div>

                <div className="font-bold text-base sm:text-lg text-white group-hover:text-violet-300 transition-colors">
                  {lang === 'en' ? engine.title : engine.titleFr}
                </div>

                <div className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {lang === 'en' ? engine.subtitle : engine.subtitleFr}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Engine Detail & Crazy Interactive Workflow Studio */}
        <div className="rounded-3xl bg-[#0b0918] border border-white/[0.1] p-6 sm:p-10 shadow-2xl relative overflow-hidden space-y-10">
          {/* Top metadata strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/[0.08]">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-violet-600/20 text-violet-300 border border-violet-500/40 font-semibold">
                  {activeEngine.primaryRepo}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  {activeEngine.stars} on GitHub
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {lang === 'en' ? activeEngine.title : activeEngine.titleFr}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {lang === 'en' ? activeEngine.summary : activeEngine.summaryFr}
              </p>
            </div>

            {/* Actions: GitHub Source + 1-Click Clone to HANIDEVINF */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={activeEngine.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] rounded-xl flex items-center gap-2 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>Official Repo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => onOpenCloneModal(activeEngine)}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-violet-600/30 hover:scale-102"
              >
                <Terminal className="w-4 h-4" />
                <span>{lang === 'en' ? 'Clone to My GitHub (HANIDEVINF)' : 'Cloner sur Mon GitHub'}</span>
              </button>
            </div>
          </div>

          {/* Supported Modalities Pill Bar */}
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              {lang === 'en' ? 'Supported Omnichannel Modalities' : 'Modalités & Canaux Pris en Charge'}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {activeEngine.modalities.map((mod) => (
                <span
                  key={mod}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-medium text-slate-200"
                >
                  <Sparkles className="w-3 h-3 text-violet-400" />
                  <span>{mod}</span>
                </span>
              ))}
              <span className="text-slate-600">|</span>
              {activeEngine.channels.map((ch) => (
                <span
                  key={ch}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-violet-950/30 text-[11px] font-mono text-violet-300 border border-violet-800/40"
                >
                  <span>{ch}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Interactive 4-Node Pipeline Flow */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {lang === 'en' ? 'Production Event Pipeline' : 'Flux Événementiel de Production'}
              </span>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Zero Human Latency</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              {activeEngine.pipelineNodes.map((node, index) => (
                <motion.div
                  key={node.step}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 rounded-2xl bg-black/40 border border-white/[0.08] space-y-3 relative overflow-hidden group hover:border-violet-500/50 transition-all hover:bg-black/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-7 h-7 rounded-lg bg-violet-950/80 border border-violet-800/60 font-mono text-xs font-extrabold text-violet-300 flex items-center justify-center">
                      {node.step}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/[0.05]">
                      {node.tech}
                    </span>
                  </div>

                  <div className="font-bold text-sm text-white group-hover:text-violet-300 transition-colors">
                    {lang === 'en' ? node.name : node.nameFr}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {lang === 'en' ? node.description : node.descriptionFr}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CRAZY MULTIMODAL SIMULATOR: Live Phone Call + WhatsApp Audio Voice Note + Image OCR */}
          {activeEngine.id === 'omnichannel-voice-ai' && (
            <div className="p-6 sm:p-8 rounded-2xl bg-black/70 border border-violet-500/40 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                      Live Multimodal Simulator
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mt-1">
                    {lang === 'en'
                      ? 'Test Realtime Phone Calls, Voice Notes & Multimodal DMs'
                      : 'Testez les Appels Téléphoniques, Vocaux WhatsApp & DMs en Direct'}
                  </h4>
                </div>

                <div className="flex items-center gap-1.5 p-1 bg-white/[0.05] rounded-xl border border-white/[0.08]">
                  <button
                    onClick={() => setActiveSimulationMode('voice-call')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      activeSimulationMode === 'voice-call'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Realtime Phone Call</span>
                  </button>

                  <button
                    onClick={() => setActiveSimulationMode('voice-note')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      activeSimulationMode === 'voice-note'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>WhatsApp Voice Note</span>
                  </button>

                  <button
                    onClick={() => setActiveSimulationMode('image-ocr')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      activeSimulationMode === 'image-ocr'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Prescription/Receipt OCR</span>
                  </button>
                </div>
              </div>

              {/* Mode 1: Realtime Voice Call Simulation */}
              {activeSimulationMode === 'voice-call' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 rounded-2xl bg-[#07050d] border border-white/[0.08]">
                  <div className="lg:col-span-5 flex flex-col items-center justify-center text-center space-y-4">
                    {/* Pulsing avatar */}
                    <div className="relative">
                      <div
                        className={`w-20 h-20 rounded-full flex items-center justify-center text-white transition-all ${
                          isSimulatingCall
                            ? 'bg-emerald-600 shadow-xl shadow-emerald-500/30'
                            : 'bg-violet-600'
                        }`}
                      >
                        <PhoneCall className="w-8 h-8" />
                      </div>
                      {isSimulatingCall && (
                        <div className="absolute -inset-2 rounded-full border border-emerald-400 animate-ping opacity-30" />
                      )}
                    </div>

                    <div>
                      <div className="text-sm font-bold text-white">LiveKit Voice Agent · SIP Telephony</div>
                      <div className="text-xs font-mono text-slate-400 mt-0.5">
                        {isSimulatingCall
                          ? `Call Active · 00:0${callDuration}s · Latency: 420ms`
                          : 'Inbound Line Ready (+213 / +33)'}
                      </div>
                    </div>

                    <button
                      onClick={handleToggleCall}
                      className={`px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                        isSimulatingCall
                          ? 'bg-red-600 hover:bg-red-500 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30'
                      }`}
                    >
                      {isSimulatingCall ? (
                        <span>End Voice Call</span>
                      ) : (
                        <>
                          <PhoneForwarded className="w-4 h-4" />
                          <span>Simulate Inbound Customer Call</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Audio Waveform & Realtime Dialogue */}
                  <div className="lg:col-span-7 bg-black/60 rounded-xl border border-white/[0.08] p-5 space-y-4">
                    {/* Live Waveform graphic */}
                    <div className="flex items-center justify-center gap-1 h-12 px-4 py-2 bg-black/80 rounded-lg border border-white/[0.06]">
                      {[40, 70, 25, 90, 60, 30, 85, 45, 95, 65, 30, 80, 50, 90, 35, 75].map(
                        (h, i) => (
                          <motion.div
                            key={i}
                            className={`w-1.5 rounded-full transition-all ${
                              isSimulatingCall ? 'bg-emerald-400' : 'bg-slate-700'
                            }`}
                            animate={
                              isSimulatingCall
                                ? { height: [`${h}%`, `${Math.max(15, (h * 1.4) % 100)}%`, `${h}%`] }
                                : { height: '20%' }
                            }
                            transition={{
                              repeat: Infinity,
                              duration: 0.6 + (i % 5) * 0.1,
                              ease: 'easeInOut',
                            }}
                          />
                        )
                      )}
                    </div>

                    <div className="space-y-2 text-xs font-mono">
                      <div className="text-slate-400">
                        <strong className="text-white">Customer:</strong> "Bonjour, je cherche une veste sartoriale taille 50 livrable à Alger."
                      </div>
                      <div className="text-emerald-300">
                        <strong className="text-emerald-400">LiveKit Agent (TTS Speech):</strong> "Bonjour! Nous avons la veste sartoriale en laine d’Italie en taille 50 chez ALLURE HOMME. Souhaitez-vous que je valide la commande en contre remboursement pour demain ?"
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Mode 2: WhatsApp Audio Voice Note */}
              {activeSimulationMode === 'voice-note' && (
                <div className="p-6 rounded-2xl bg-[#07050d] border border-white/[0.08] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mic className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-mono text-emerald-400 font-bold">
                        WhatsApp Voice Note (Whisper Speech-to-Text + ElevenLabs Audio Reply)
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-400">Duration: 0:14s</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-black/60 rounded-xl border border-white/[0.08]">
                    <button
                      onClick={() => setAudioPlaying(!audioPlaying)}
                      className="w-10 h-10 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                      {audioPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <Play className="w-5 h-5 ml-0.5" />}
                    </button>
                    <div className="flex-1 flex items-center gap-1 h-6">
                      {[30, 60, 90, 45, 80, 50, 70, 95, 40, 85, 60, 30, 90, 65, 40, 75, 50].map((bar, idx) => (
                        <div
                          key={idx}
                          style={{ height: `${bar}%` }}
                          className={`flex-1 rounded-full ${audioPlaying ? 'bg-emerald-400' : 'bg-slate-700'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-slate-400">0:14</span>
                  </div>

                  <div className="p-3.5 rounded-lg bg-black/40 border border-white/[0.06] text-xs font-mono text-slate-300">
                    <span className="text-slate-400">Whisper Transcript:</span> "Salam, 3andkom rendez-vous ghoudwa pour consultation laser Tadjmeel ?"
                    <br />
                    <span className="text-emerald-400">Agent Voice Note Sent:</span> "Salam! Oui, le créneau de 15h30 est disponible à la clinique d’Alger. Je vous ai envoyé la confirmation."
                  </div>
                </div>
              )}

              {/* Mode 3: Image OCR */}
              {activeSimulationMode === 'image-ocr' && (
                <div className="p-6 rounded-2xl bg-[#07050d] border border-white/[0.08] space-y-4">
                  <div className="text-xs font-mono text-violet-300 font-semibold uppercase">
                    Multimodal Vision OCR: Inbound Prescription / Invoice Slip
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-black/60 border border-white/[0.08] space-y-2">
                      <div className="text-xs text-slate-400 font-mono">Inbound WhatsApp Photo:</div>
                      <div className="h-32 rounded-lg bg-slate-900 border border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-400 text-xs">
                        <FileText className="w-8 h-8 text-violet-400 mb-1" />
                        <span>ordonnance_medicale_alger.jpg</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-black/60 border border-white/[0.08] space-y-2 text-xs font-mono">
                      <div className="text-xs text-emerald-400 font-bold">Extracted Structured JSON:</div>
                      <pre className="text-[11px] text-slate-300 overflow-x-auto leading-relaxed">
{`{
  "doctor": "Dr. Mansouri",
  "patient_name": "Amina B.",
  "treatment": "LifU LinearZ Contouring",
  "session_count": 3,
  "confidence": 0.994
}`}
                      </pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Ecosystem breakdown table */}
          <div className="space-y-4 pt-4 border-t border-white/[0.08]">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
              {lang === 'en' ? 'Open-Source Ecosystem Stack' : 'Composants Open Source Associés'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeEngine.ecosystem.map((comp) => (
                <div
                  key={comp.name}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-white">{comp.name}</span>
                    <span className="text-[11px] font-mono text-violet-400">{comp.stars} ⭐</span>
                  </div>
                  <div className="text-xs text-slate-400">{comp.role}</div>
                  <div className="pt-1">
                    <a
                      href={`https://github.com/${comp.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-violet-400 hover:text-violet-300 flex items-center gap-1"
                    >
                      <span>{comp.repo}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
