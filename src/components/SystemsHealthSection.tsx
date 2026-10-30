import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  CheckCircle2,
  Server,
  Zap,
  Radio,
  Clock,
  ShieldCheck,
  RefreshCw,
  Cpu,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Sliders,
  Globe2
} from 'lucide-react';

import { Language } from '../types';

interface SystemsHealthSectionProps {
  lang?: Language;
}

interface ServiceNode {
  id: string;
  name: string;
  nameFr: string;
  category: string;
  protocol: string;
  latencyBase: number;
  uptime: string;
  status: 'healthy' | 'warning' | 'busy';
  requestsToday: number;
  throughput: string;
}

const INITIAL_NODES: ServiceNode[] = [
  {
    id: 'node-whatsapp',
    name: 'Omnichannel WhatsApp & Instagram Ingest',
    nameFr: 'Passerelle Omnicanale WhatsApp & Instagram',
    category: 'Messaging & Voice Notes',
    protocol: 'Evolution API + Meta Cloud Webhooks',
    latencyBase: 18,
    uptime: '99.99%',
    status: 'healthy',
    requestsToday: 482104,
    throughput: '340 req/s',
  },
  {
    id: 'node-voice',
    name: 'Real-Time Voice AI Telephony & SIP Server',
    nameFr: 'Serveur Téléphonie IA Vocale Temps Réel SIP',
    category: 'Conversational Voice AI',
    protocol: 'LiveKit WebRTC + Deepgram STT + ElevenLabs',
    latencyBase: 285,
    uptime: '99.97%',
    status: 'healthy',
    requestsToday: 352246,
    throughput: '48 concurrent calls',
  },
  {
    id: 'node-ecom',
    name: 'E-Com 58-Wilaya Logistics & COD Webhooks',
    nameFr: 'Logistique E-Com 58 Wilayas & Webhooks COD',
    category: 'Retail & Dispatch Automation',
    protocol: 'Medusa.js Engine + Yalidine / ZR Express API',
    latencyBase: 32,
    uptime: '100.0%',
    status: 'healthy',
    requestsToday: 690120,
    throughput: '510 dispatches/m',
  },
  {
    id: 'node-clinic',
    name: 'Clinical FHIR EHR & Doctor Workspace Sync',
    nameFr: 'Dossier FHIR Médical & Synchro Bureau Médecin',
    category: 'Healthcare & Patient Journey',
    protocol: 'Medplum FHIR R4 + Cal.com Slot Reserver',
    latencyBase: 24,
    uptime: '99.98%',
    status: 'healthy',
    requestsToday: 318440,
    throughput: '120 syncs/s',
  },
];

const LIVE_EVENTS = [
  {
    source: 'WHATSAPP_DZ',
    badge: 'Evolution API',
    text: 'Patient voice note transcribed via Whisper (260ms) -> Clinic slot reserved',
    textFr: 'Note vocale patient transcrite via Whisper (260ms) -> Créneau clinique réservé',
    type: 'success',
  },
  {
    source: 'LOGISTICS_ZR',
    badge: 'Carrier Webhook',
    text: '58-Wilaya COD tracking generated for ALLURE HOMME (#DZ-98124) -> Customer notified',
    textFr: 'Suivi COD 58 Wilayas généré pour ALLURE HOMME (#DZ-98124) -> Client notifié',
    type: 'success',
  },
  {
    source: 'VOICE_SIP',
    badge: 'LiveKit WebRTC',
    text: 'Inbound customer telephone call picked up autonomously, 340ms voice latency',
    textFr: 'Appel téléphonique entrant décroché en direct par l’IA, latence vocale 340ms',
    type: 'success',
  },
  {
    source: 'ERP_DZD',
    badge: 'Fiscal Ledger',
    text: 'Warehouse stock decremented, G50 monthly accounting entry recorded',
    textFr: 'Stock magasin décrémenté, écriture comptable G50 enregistrée',
    type: 'success',
  },
  {
    source: 'CLINICA_FHIR',
    badge: 'Medplum Sync',
    text: 'HydraFacial post-operative prescription auto-sent to patient WhatsApp',
    textFr: 'Ordonnance post-soin HydraFacial auto-envoyée sur le WhatsApp du patient',
    type: 'success',
  },
];

export const SystemsHealthSection: React.FC<SystemsHealthSectionProps> = ({ lang }) => {
  const [nodes, setNodes] = useState<ServiceNode[]>(INITIAL_NODES);
  const [selectedRegion, setSelectedRegion] = useState<'global' | 'north-africa' | 'europe'>('global');
  const [isPinging, setIsPinging] = useState<boolean>(false);
  const [pingCount, setPingCount] = useState<number>(0);
  const [activeEventIndex, setActiveEventIndex] = useState<number>(0);
  const [totalProcessed, setTotalProcessed] = useState<number>(1842910);
  const [avgLatency, setAvgLatency] = useState<number>(38);

  // Live telemetry jitter simulation (every 2.5s)
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          const delta = (Math.random() - 0.5) * 4;
          const newLatency = Math.max(12, Math.round(node.latencyBase + delta));
          return {
            ...node,
            latencyBase: newLatency,
            requestsToday: node.requestsToday + Math.floor(Math.random() * 8) + 1,
          };
        })
      );

      setTotalProcessed((prev) => prev + Math.floor(Math.random() * 12) + 4);
      setAvgLatency((prev) => {
        const next = Math.round(36 + (Math.random() - 0.5) * 6);
        return next;
      });

      setActiveEventIndex((prev) => (prev + 1) % LIVE_EVENTS.length);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const handleManualPing = () => {
    setIsPinging(true);
    setPingCount((prev) => prev + 1);

    // Pulse nodes
    setNodes((prevNodes) =>
      prevNodes.map((node) => ({
        ...node,
        status: 'busy',
        latencyBase: Math.max(10, node.latencyBase - Math.floor(Math.random() * 6)),
      }))
    );

    setTimeout(() => {
      setNodes((prevNodes) =>
        prevNodes.map((node) => ({
          ...node,
          status: 'healthy',
        }))
      );
      setIsPinging(false);
    }, 750);
  };

  return (
    <section id="systems-health" className="py-20 md:py-28 border-b border-white/[0.08] bg-[#07050d] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-violet-600/[0.07] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-emerald-500/[0.05] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-xs font-mono font-semibold text-emerald-400 uppercase mb-3 shadow-lg shadow-emerald-950/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>
                {lang === 'ar'
                  ? 'مراقبة حية وتيليمتري الأنظمة'
                  : lang === 'fr'
                  ? 'TÉLÉMÉTRIE EN DIRECT & ÉTAT DES SYSTÈMES'
                  : 'LIVE TELEMETRY & SYSTEMS MONITOR'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
              {lang === 'ar'
                ? 'مراقبة صحة أنظمة المؤسسات وسرعة الاستجابة اللحظية'
                : lang === 'fr'
                ? 'Santé des Systèmes Entreprise & Télémétrie de Latence'
                : 'Real-Time Enterprise Systems Health & Latency Telemetry'}
            </h2>

            <p className="mt-3 text-base text-slate-300">
              {lang === 'ar'
                ? 'مراقبة مستمرة لنبضات الأنظمة عبر بنيتنا التحتية: معالجة واتساب بأقل من ثانية، مكالمات هاتفية ذكية، ولوجستيات 58 ولاية.'
                : lang === 'fr'
                ? 'Surveillance continue de nos infrastructures déployées : déclencheurs WhatsApp sub-seconde, pipelines vocaux téléphoniques et logistique sur 58 wilayas.'
                : 'Continuous heartbeat monitoring across our deployed client infrastructure: sub-second WhatsApp triggers, phone call voice pipelines, and 58-wilaya logistics.'}
            </p>
          </div>

          {/* Interactive Ping & Cluster Region Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono">
              <button
                onClick={() => setSelectedRegion('global')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedRegion === 'global'
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Global Edge
              </button>
              <button
                onClick={() => setSelectedRegion('north-africa')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedRegion === 'north-africa'
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                DZ Cloud (Algiers)
              </button>
              <button
                onClick={() => setSelectedRegion('europe')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedRegion === 'europe'
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                EU (Frankfurt)
              </button>
            </div>

            <button
              onClick={handleManualPing}
              disabled={isPinging}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 text-violet-300 text-xs font-mono font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isPinging ? 'animate-spin' : ''}`} />
              <span>{isPinging ? 'Pinging Nodes...' : 'Probe All Clusters'}</span>
            </button>
          </div>
        </div>

        {/* Top 4 KPI Metric Cards with Framer Motion Pulses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* KPI 1: Latency */}
          <motion.div
            layout
            className="p-5 rounded-2xl bg-[#0d0b1d]/70 border border-white/[0.08] relative overflow-hidden group hover:border-violet-500/40 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-violet-400" />
                {lang === 'ar' ? 'متوسط سرعة الاستجابة Edge' : lang === 'fr' ? 'Latence Moyenne Edge' : 'Average Edge Latency'}
              </span>
              <span className="text-emerald-400 font-bold">{lang === 'ar' ? 'ممتاز' : 'Optimal'}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono text-white tracking-tight">
                {avgLatency}
              </span>
              <span className="text-xs font-mono text-violet-400 font-bold">ms</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>99th percentile: 68ms</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> -12% vs standard
              </span>
            </div>
            {/* Subtle animated bottom glow */}
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 to-indigo-500"
            />
          </motion.div>

          {/* KPI 2: Uptime */}
          <motion.div
            layout
            className="p-5 rounded-2xl bg-[#0d0b1d]/70 border border-white/[0.08] relative overflow-hidden group hover:border-emerald-500/40 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                {lang === 'ar' ? 'جاهزية SLA (90 يوماً)' : lang === 'fr' ? 'Disponibilité SLA (90j)' : 'SLA Availability (90d)'}
              </span>
              <span className="text-emerald-400 font-bold">{lang === 'ar' ? 'مؤسسي' : 'Enterprise'}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono text-white tracking-tight">
                99.992%
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>{lang === 'ar' ? 'صفر انقطاعات غير مجدولة' : 'Zero unscheduled outage'}</span>
              <span className="text-emerald-400">{lang === 'ar' ? '4 مناطق احتياطية' : '4 redundant zones'}</span>
            </div>
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500"
            />
          </motion.div>

          {/* KPI 3: Requests Processed */}
          <motion.div
            layout
            className="p-5 rounded-2xl bg-[#0d0b1d]/70 border border-white/[0.08] relative overflow-hidden group hover:border-cyan-500/40 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                {lang === 'ar' ? 'المعاملات المعالجة اليوم' : lang === 'fr' ? 'Requêtes Aujourd’hui' : 'Transactions Today'}
              </span>
              <span className="text-cyan-400 font-bold">{lang === 'ar' ? 'مباشر' : 'Live Stream'}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono text-white tracking-tight tabular-nums">
                {totalProcessed.toLocaleString()}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Peak: 1,420 req/sec</span>
              <span className="text-cyan-400">{lang === 'ar' ? 'مؤتمت 100%' : '100% automated'}</span>
            </div>
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500"
            />
          </motion.div>

          {/* KPI 4: Active Autonomous Agents */}
          <motion.div
            layout
            className="p-5 rounded-2xl bg-[#0d0b1d]/70 border border-white/[0.08] relative overflow-hidden group hover:border-purple-500/40 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-purple-400" />
                {lang === 'ar' ? 'وكلاء الذكاء الاصطناعي النشطين' : lang === 'fr' ? 'Agents IA Autonomes' : 'Autonomous AI Agents'}
              </span>
              <span className="text-purple-400 font-bold">{lang === 'ar' ? 'نشط' : 'Active'}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono text-white tracking-tight">
                48 / 48
              </span>
              <span className="text-xs font-mono text-slate-400">{lang === 'ar' ? 'متصل' : 'Online'}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>{lang === 'ar' ? 'جاهزية كاملة بدون تدخل بشري' : '0 degraded · 0 human fallback'}</span>
              <span className="text-emerald-400">{lang === 'ar' ? 'سليم 100%' : '100% Healthy'}</span>
            </div>
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500"
            />
          </motion.div>
        </div>

        {/* Live Animated Telemetry Stream Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0b0918] border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            </div>
            <div className="overflow-hidden">
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <span>Real-Time Event Dispatch</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-emerald-400 font-bold">{LIVE_EVENTS[activeEventIndex].badge}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEventIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs sm:text-sm font-medium text-slate-200 truncate mt-0.5"
                >
                  {lang === 'en'
                    ? LIVE_EVENTS[activeEventIndex].text
                    : LIVE_EVENTS[activeEventIndex].textFr}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Animated Heartbeat Waveform SVG */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-36 h-6 flex items-center">
              <svg className="w-full h-full" viewBox="0 0 120 20" preserveAspectRatio="none">
                <motion.path
                  d="M0,10 L30,10 L35,2 L40,18 L45,6 L50,14 L55,10 L80,10 L85,4 L90,16 L95,10 L120,10"
                  fill="none"
                  stroke="rgba(52, 211, 153, 0.8)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{
                    pathLength: [0, 1, 1, 0],
                    opacity: [0.4, 1, 1, 0.4],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </svg>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
              HEARTBEAT 60BPM
            </span>
          </div>
        </div>

        {/* 4 Production Automation Nodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {nodes.map((node) => {
            return (
              <motion.div
                key={node.id}
                layout
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="p-6 rounded-2xl bg-[#0a0815]/90 border border-white/[0.08] hover:border-violet-500/40 transition-all shadow-xl shadow-black/40 relative overflow-hidden"
              >
                {/* Node status light */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-violet-600/20 text-violet-300 border border-violet-500/30 font-semibold">
                        {node.category}
                      </span>
                      <span className="text-slate-500 font-mono text-xs">·</span>
                      <span className="text-xs font-mono text-slate-400">{node.throughput}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {lang === 'en' ? node.name : node.nameFr}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 shrink-0">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase">
                      100% OPERATIONAL
                    </span>
                  </div>
                </div>

                <div className="text-xs font-mono text-slate-400 mb-5 flex items-center gap-2 bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
                  <Server className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span className="truncate">Stack: {node.protocol}</span>
                </div>

                {/* Real-time telemetry metrics */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.06] text-xs font-mono">
                  <div>
                    <div className="text-slate-400 text-[11px] uppercase">Latency</div>
                    <div className="text-sm font-bold text-violet-300 mt-0.5 flex items-center gap-1">
                      <span>{node.latencyBase}ms</span>
                      <motion.span
                        animate={{ scale: [1, 1.4, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1.5 h-1.5 rounded-full bg-violet-400"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="text-slate-400 text-[11px] uppercase">Uptime</div>
                    <div className="text-sm font-bold text-emerald-400 mt-0.5">
                      {node.uptime}
                    </div>
                  </div>

                  <div>
                    <div className="text-slate-400 text-[11px] uppercase">Today's Ingest</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5 tabular-nums">
                      {node.requestsToday.toLocaleString()}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
