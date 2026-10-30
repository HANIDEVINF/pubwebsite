import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  PhoneCall,
  Bot,
  Zap,
  Play,
  Volume2,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import { HERO_AI_INTERFACE, SHOWCASE_TADJMEEL, SHOWCASE_ERP_DZD } from '../data/agencyData';
import { HeroParticles } from './HeroParticles';
import { Language } from '../types';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onOpenGitHubModal: () => void;
  onOpenEstimator: () => void;
  lang?: Language;
}

type HeroScenario = 'clinic' | 'ecom' | 'voice-phone';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onOpenGitHubModal,
  onOpenEstimator,
  lang = 'en',
}) => {
  const [activeScenario, setActiveScenario] = useState<HeroScenario>('clinic');
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  return (
    <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 border-b border-white/[0.08] bg-[#06050b] overflow-hidden">
      {/* Laser aura & luxury mesh glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-violet-600/20 via-indigo-600/10 to-transparent pointer-events-none blur-[120px]" />
      <div className="absolute top-20 right-0 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Interactive Neural Particle Constellation Overlay */}
      <HeroParticles particleDensity={65} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Executive Announcement Pill */}
        <div className="flex items-center justify-between mb-8">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-violet-950/60 border border-violet-700/60 text-xs font-mono text-violet-300 shadow-lg shadow-violet-900/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold">
              {lang === 'ar'
                ? 'أنظمة إنتاجية مؤسسية جاهزة للشركات'
                : lang === 'fr'
                ? 'SYSTÈMES DE PRODUCTION POUR ENTREPRISES'
                : 'PRODUCTION-READY SYSTEMS FOR BUSINESSES'}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs font-mono text-slate-400">
            <span>{lang === 'ar' ? 'شيفرة برمجية مخصصة' : 'Bespoke Codebase'}</span>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span>{lang === 'ar' ? 'بدون احتكار تقني' : 'Zero Vendor Lock'}</span>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span className="text-emerald-400">{lang === 'ar' ? 'ملكية 100% للعميل' : '100% Client Ownership'}</span>
          </div>
        </div>

        {/* Hero Grid: Left Executive Value Prop / Right Interactive AI Assistant Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column (6 cols): The Pitch */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-white leading-[1.12] text-balance">
              {lang === 'ar' ? (
                <>
                  نبني مواقع الويب، البرمجيات المخصصة و{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-emerald-400">
                    أنظمة الذكاء الاصطناعي الذاتية
                  </span>{' '}
                  التي تقود أعمالك بكفاءة فائقة.
                </>
              ) : lang === 'fr' ? (
                <>
                  Nous Créons des Sites Web, Logiciels Métier &{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-emerald-400">
                    Systèmes d’IA Autonomes
                  </span>{' '}
                  qui Pilotent Vos Opérations.
                </>
              ) : (
                <>
                  We Build Websites, Custom Logiciel &{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-emerald-400">
                    Autonomous AI Systems
                  </span>{' '}
                  That Run Your Business.
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'من العيادات الطبية إلى كبرى العلامات التجارية بـ 58 ولاية، نقوم بهندسة منصات ويب عالية التحويل، وبرمجيات مكتبية مخصصة، ووكلاء ذكاء اصطناعي يعملون 24/7 للرد على واتساب، إنستغرام، والمكالمات الهاتفية في أقل من 3 ثوانٍ.'
                : lang === 'fr'
                ? 'Des cliniques médicales aux marques e-commerce nationales, nous concevons des plateformes web haute conversion, des logiciels bureau sur-mesure et des agents IA 24/7 qui répondent sur WhatsApp, Instagram et par téléphone en moins de 3 secondes.'
                : 'From aesthetic clinics to nationwide e-commerce brands, we engineer high-converting web platforms, tailor-made desktop logiciel, and 24/7 AI agents that answer WhatsApp, Instagram, and phone calls in under 3 seconds.'}
            </p>

            {/* Live Client Badges */}
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-slate-400">{lang === 'ar' ? 'منشور لصالح:' : 'Deployed for:'}</span>
              <a
                href="https://hanidevinf.github.io/clinicatajmeel/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-200 hover:text-white hover:border-violet-500/50 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Tadjmeel Clinica (Algiers)</span>
              </a>

              <a
                href="https://hanidevinf.github.io/ecom-dashboard/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-200 hover:text-white hover:border-violet-500/50 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Enterprise DZD ERP</span>
              </a>

              <a
                href="https://hanidevinf.github.io/allure/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-200 hover:text-white hover:border-violet-500/50 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>ALLURE HOMME</span>
              </a>
            </div>

            {/* CTAs */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="px-6 py-4 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 rounded-xl transition-all shadow-xl shadow-violet-600/30 flex items-center gap-2 hover:scale-102 cursor-pointer"
              >
                <span>
                  {lang === 'ar'
                    ? 'حجز جلسة استشارة تقنية'
                    : lang === 'fr'
                    ? 'Prendre Rendez-vous Technique'
                    : 'Book Technical Consultation'}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              <button
                onClick={onOpenEstimator}
                className="px-5 py-4 text-xs sm:text-sm font-semibold text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.2] rounded-xl transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {lang === 'ar'
                    ? 'حساب تكلفة مشروعك'
                    : lang === 'fr'
                    ? 'Calculer le Coût du Projet'
                    : 'Calculate Project Cost'}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
              </button>
            </div>

            {/* Trust highlights */}
            <div className="pt-2 flex items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'ar' ? 'نقل كامل للشيفرة المصدرية' : 'Full Source Code Transfer'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-violet-400" />
                <span>{lang === 'ar' ? 'دعم الدفع عند الاستلام بـ 58 ولاية والدينار' : '58-Wilaya COD & DZD Support'}</span>
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): LIVE INTERACTIVE PRODUCT CONSOLE */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl bg-[#0b0918] border border-white/[0.12] p-5 sm:p-7 shadow-2xl shadow-violet-950/40 space-y-5 relative overflow-hidden backdrop-blur-xl">
              {/* Header Selector: 3 Scenarios */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    {lang === 'en' ? 'Live AI Automation Console' : 'Console IA en Direct'}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/60">
                  Response: &lt; 320ms
                </span>
              </div>

              {/* Scenario Toggle Tabs */}
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-black/40 rounded-xl border border-white/[0.06]">
                <button
                  onClick={() => setActiveScenario('clinic')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    activeScenario === 'clinic'
                      ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="truncate">Clinic WhatsApp</span>
                </button>

                <button
                  onClick={() => setActiveScenario('ecom')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    activeScenario === 'ecom'
                      ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="truncate">E-Com 58-Wilayas</span>
                </button>

                <button
                  onClick={() => setActiveScenario('voice-phone')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    activeScenario === 'voice-phone'
                      ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span className="truncate">Voice Phone Agent</span>
                </button>
              </div>

              {/* Live Chat & Audio Simulation Screen */}
              <div className="p-4 sm:p-5 rounded-2xl bg-black/70 border border-white/[0.08] space-y-4">
                {activeScenario === 'clinic' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>WhatsApp · Tadjmeel Clinica Channel</span>
                      <span className="text-emerald-400">Verified Clinic AI</span>
                    </div>

                    {/* Inbound Customer Message */}
                    <div className="flex items-start gap-2 max-w-[85%]">
                      <div className="p-3 rounded-2xl rounded-tl-none bg-white/[0.08] text-xs text-slate-200">
                        "Bonjour, est-ce que le Dr Mansouri a un créneau pour consultation laser ce jeudi après-midi à Alger ?"
                      </div>
                    </div>

                    {/* AI Agent Automated Instant Response */}
                    <div className="flex items-start gap-2 max-w-[90%] ml-auto justify-end">
                      <div className="p-3.5 rounded-2xl rounded-tr-none bg-violet-950/60 border border-violet-800/60 text-xs text-slate-100 space-y-2">
                        <p>
                          "Bonjour ! Le Dr Mansouri a exactement un créneau libre ce jeudi à <strong>14h30</strong>. Je l’ai pré-réservé dans le logiciel bureau du médecin. Souhaitez-vous confirmer ?"
                        </p>
                        <div className="p-2 rounded bg-black/40 border border-white/[0.06] text-[10px] font-mono text-emerald-400 flex items-center justify-between">
                          <span>Action: Cal.com & Medplum Synced</span>
                          <span>✓ Scheduled</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeScenario === 'ecom' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>WhatsApp · ALLURE HOMME / GK STORE</span>
                      <span className="text-emerald-400">58-Wilaya Dispatch</span>
                    </div>

                    {/* Customer query */}
                    <div className="flex items-start gap-2 max-w-[85%]">
                      <div className="p-3 rounded-2xl rounded-tl-none bg-white/[0.08] text-xs text-slate-200">
                        "Salam, j'ai commandé le costume sartorial taille 52 pour Oran. Quel est le montant contre remboursement ?"
                      </div>
                    </div>

                    {/* AI Agent reply */}
                    <div className="flex items-start gap-2 max-w-[90%] ml-auto justify-end">
                      <div className="p-3.5 rounded-2xl rounded-tr-none bg-violet-950/60 border border-violet-800/60 text-xs text-slate-100 space-y-2">
                        <p>
                          "Salam ! Votre commande #AL-9241 est confirmée. Livraison Yalidine à domicile sur Oran (Wilaya 31). Montant total contre remboursement : <strong>19 500 DZD</strong> (livraison incluse)."
                        </p>
                        <div className="p-2 rounded bg-black/40 border border-white/[0.06] text-[10px] font-mono text-cyan-300 flex items-center justify-between">
                          <span>Tracking: ZR-ORAN-9241</span>
                          <span>✓ ERP Stock Reserved</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeScenario === 'voice-phone' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>LiveKit Conversational Telephony · SIP Bridge</span>
                      <span className="text-emerald-400">Realtime Audio (&lt; 400ms)</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#090714] border border-white/[0.08] space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <PhoneCall className="w-4 h-4 text-emerald-400 animate-pulse" />
                          <span className="text-xs font-bold text-white">Inbound Phone Call Connected</span>
                        </div>
                        <span className="text-xs font-mono text-slate-400">00:24s</span>
                      </div>

                      {/* Animated audio bar */}
                      <div className="flex items-center gap-1 h-8 px-3 bg-black/60 rounded-lg border border-white/[0.06]">
                        {[35, 75, 45, 95, 60, 30, 85, 55, 90, 70, 40, 80, 50, 95, 45].map((h, i) => (
                          <div
                            key={i}
                            style={{ height: `${h}%` }}
                            className="flex-1 bg-gradient-to-t from-violet-500 to-emerald-400 rounded-full"
                          />
                        ))}
                      </div>

                      <div className="text-xs font-mono text-slate-300 leading-relaxed">
                        <strong className="text-emerald-400">AI Voice (Speaks in natural French/Arabic):</strong> "Bienvenue chez Ghena Systems. Je consulte immédiatement les disponibilités de nos ingénieurs pour votre projet."
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom quick action */}
              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="text-slate-400 font-mono">
                  {lang === 'ar'
                    ? 'قابل للنشر على أعمالك خلال 7 أيام'
                    : lang === 'fr'
                    ? 'Déployable sur votre entreprise en 7 jours'
                    : 'Deployable on your business in 7 days'}
                </span>
                <button
                  onClick={onOpenConsultation}
                  className="text-violet-400 hover:text-violet-300 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>
                    {lang === 'ar'
                      ? 'طلب هذا النظام لشركتك'
                      : lang === 'fr'
                      ? 'Demander ce Système'
                      : 'Commission This System'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stat Proof Strip directly below hero */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/[0.08] pt-10">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              &lt; 3.0s
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'ar'
                ? 'متوسط زمن الرد عبر القنوات'
                : lang === 'fr'
                ? 'Temps de Réponse Omnicanal Moyen'
                : 'Average Omnichannel Answer Latency'}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
              76.4%
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'ar'
                ? 'نسبة الحل التلقائي للطلبات'
                : lang === 'fr'
                ? 'Taux de Résolution Support Automatique'
                : 'Automated Customer Resolution Rate'}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-2xl sm:text-3xl font-extrabold text-violet-400 font-mono tabular-nums">
              {lang === 'ar' ? '58 ولاية' : '58 Wilayas'}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'ar'
                ? 'أتمتة التوصيل والدفع عند الاستلام'
                : lang === 'fr'
                ? 'Logistique & Paiement à la Livraison'
                : 'COD & Carrier Logistics Automation'}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono tabular-nums">
              100%
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === 'ar'
                ? 'ملكية تامة للشيفرة والبرمجيات'
                : lang === 'fr'
                ? 'Propriété Intégrale du Code Source'
                : 'Full Codebase & IP Ownership'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
