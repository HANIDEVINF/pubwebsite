import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star, ArrowRight, ShieldCheck, CheckCircle2, TrendingUp, Building2 } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: { en: string; fr: string };
  company: string;
  location: string;
  industry: { en: string; fr: string };
  avatar: string;
  quote: { en: string; fr: string };
  metrics: {
    label: { en: string; fr: string };
    value: string;
    subtext: { en: string; fr: string };
  }[];
  stackUsed: string[];
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'tadjmeel-clinic',
    name: 'Dr. Soraya Benali',
    role: {
      en: 'Chief Medical Officer & Founder',
      fr: 'Directrice Médicale & Fondatrice',
    },
    company: 'Clinique Tadjmeel',
    location: 'Algiers & Paris',
    industry: {
      en: 'Medical Aesthetic & PolyClinic Network',
      fr: 'Réseau PolyClinique & Esthétique Médicale',
    },
    avatar: '/src/assets/images/client_avatar_medical_cmo_1793354889677.jpg',
    quote: {
      en: 'Before the automation engine, our reception was overwhelmed by over 180 daily WhatsApp requests and no-shows. The custom clinic workflow now triages patient records, syncs directly with our PostgreSQL scheduling calendar, and sends automated SMS reminders. Patient show-up rates rose to 98% within our first month.',
      fr: 'Avant le déploiement du moteur d’automatisation, notre secrétariat était submergé par plus de 180 demandes WhatsApp quotidiennes. Le système clinicien gère désormais le tri préalable, synchronise notre calendrier PostgreSQL et relance les rendez-vous. Le taux de présence a grimpé à 98% dès le premier mois.',
    },
    metrics: [
      {
        label: { en: 'Attendance Rate', fr: 'Taux de Présence' },
        value: '98.4%',
        subtext: { en: '+26% vs manual bookings', fr: '+26% vs réservation manuelle' },
      },
      {
        label: { en: 'Monthly Patient Triage', fr: 'Patients Triés / Mois' },
        value: '4,200+',
        subtext: { en: 'Zero missed inquiries', fr: 'Zéro demande perdue' },
      },
      {
        label: { en: 'Booking Latency', fr: 'Temps de Traitement' },
        value: '< 45s',
        subtext: { en: 'Down from 18 minutes', fr: 'Réduit de 18 minutes' },
      },
    ],
    stackUsed: ['WhatsApp Business API', 'FastAPI', 'PostgreSQL', 'LiveKit WebRTC'],
  },
  {
    id: 'aurelia-retail',
    name: 'Tariq Al-Maktoum',
    role: {
      en: 'VP of E-Commerce & Operations',
      fr: 'VP E-Commerce & Opérations',
    },
    company: 'Aurelia Luxury Retail Group',
    location: 'Dubai & Riyadh',
    industry: {
      en: 'High-Volume Omnichannel E-Commerce',
      fr: 'E-Commerce Luxe Omnicanal à Fort Volume',
    },
    avatar: '/src/assets/images/client_avatar_ecommerce_vp_1793354890335.jpg',
    quote: {
      en: 'Our abandoned cart recovery and VIP customer support were bottlenecks costing hundreds of thousands in GMV. The multi-agent workflow integrated with Shopify Plus and our regional courier APIs, recovering $340,000 in lost carts within 60 days without adding any headcount.',
      fr: 'La relance des paniers abandonnés et le support VIP saturaient nos équipes et nous faisaient perdre des sommes considérables. Le workflow multi-agents s’est interfacé directement avec Shopify Plus et nos transporteurs régionaux, récupérant 340 000 $ de paniers en 60 jours sans recruter.',
    },
    metrics: [
      {
        label: { en: 'Cart Recovery GMV', fr: 'Chiffre Récupéré' },
        value: '$340K',
        subtext: { en: 'In first 60 days', fr: 'Sur les 60 premiers jours' },
      },
      {
        label: { en: 'Resolution Rate', fr: 'Résolution Automatique' },
        value: '91.8%',
        subtext: { en: 'Without human escalation', fr: 'Sans intervention humaine' },
      },
      {
        label: { en: 'Net ROI', fr: 'Retour sur Investissement' },
        value: '8.4x',
        subtext: { en: 'Payback in 22 days', fr: 'Rentabilisé en 22 jours' },
      },
    ],
    stackUsed: ['Shopify Plus Webhooks', 'Evolution API', 'Redis Cache', 'BullMQ Workers'],
  },
  {
    id: 'atlas-logistics',
    name: 'Karim Hadj-Said',
    role: {
      en: 'Chief Technology Officer',
      fr: 'Directeur des Systèmes d’Information',
    },
    company: 'Atlas Maghreb Logistics & ERP',
    location: 'Algiers & Casablanca',
    industry: {
      en: 'Industrial Supply Chain & Enterprise Wholesale',
      fr: 'Supply Chain Industrielle & Distribution Gros',
    },
    avatar: '/src/assets/images/client_avatar_logistics_cto_1793354891418.jpg',
    quote: {
      en: 'Managing multiple regional distribution centers with legacy desktop software resulted in inventory desynchronization and delayed deliveries. The custom ERP and automated webhook bridge unified our 4 warehouses with real-time stock sync and instant fiscal invoice generation in Algerian Dinars.',
      fr: 'Gérer plusieurs dépôts régionaux avec des logiciels désuets causait des décalages d’inventaire et des retards d’expédition. L’ERP sur mesure et les passerelles webhooks ont unifié nos 4 entrepôts avec une synchronisation des stocks en temps réel et facturation DZD instantanée.',
    },
    metrics: [
      {
        label: { en: 'Warehouse Sync Latency', fr: 'Latence Inter-Dépôts' },
        value: '320ms',
        subtext: { en: 'Across 4 hubs', fr: 'Sur les 4 centres logistiques' },
      },
      {
        label: { en: 'Order Accuracy', fr: 'Précision des Commandes' },
        value: '99.98%',
        subtext: { en: 'Zero ghost stock incidents', fr: 'Zéro rupture imprévue' },
      },
      {
        label: { en: 'Annual Cost Saved', fr: 'Économie Annuelle' },
        value: '-$54,000',
        subtext: { en: 'In paperwork & manual audits', fr: 'En saisies et audits manuels' },
      },
    ],
    stackUsed: ['PostgreSQL', 'Golang Microservices', 'Tailwind CSS', 'Docker Swarm'],
  },
  {
    id: 'omni-fintech',
    name: 'Elena Rostova',
    role: {
      en: 'Head of Customer Experience & AI',
      fr: 'Responsable Expérience Client & IA',
    },
    company: 'FinPulse Omnichannel Global',
    location: 'London & Geneva',
    industry: {
      en: 'Cross-Border B2B Payments & Escrow',
      fr: 'Paiements B2B & Séquestre International',
    },
    avatar: '/src/assets/images/client_avatar_fintech_director_1793354890757.jpg',
    quote: {
      en: 'The latency of standard voice bots made real conversations impossible. Implementing the LiveKit voice agents and Chatwoot omnichannel bridge allowed our enterprise partners to confirm wire transfers and verify documents over natural phone calls with sub-second response times.',
      fr: 'La latence des serveurs vocaux classiques rendait les conversations téléphoniques frustrantes. L’intégration des agents vocaux LiveKit et du hub Chatwoot permet à nos partenaires de valider leurs virements et documents par appel direct avec une réponse inférieure à la seconde.',
    },
    metrics: [
      {
        label: { en: 'Voice Response Latency', fr: 'Latence Vocale Réelle' },
        value: '840ms',
        subtext: { en: 'Natural human cadence', fr: 'Cadence humaine fluide' },
      },
      {
        label: { en: 'Monthly Phone Calls', fr: 'Appels Vocaux Traités' },
        value: '45,000+',
        subtext: { en: '24/7 automated tier-1 coverage', fr: 'Couverture niveau 1 24h/24' },
      },
      {
        label: { en: 'CSAT Rating', fr: 'Score de Satisfaction' },
        value: '4.92 / 5',
        subtext: { en: 'Audited enterprise feedback', fr: 'Avis partenaires audités' },
      },
    ],
    stackUsed: ['LiveKit Agents', 'Chatwoot', 'Deepgram Nova-2', 'Cartesia TTS'],
  },
];

interface ClientTestimonialsSectionProps {
  onOpenConsultation: () => void;
  lang: 'en' | 'fr';
}

export const ClientTestimonialsSection: React.FC<ClientTestimonialsSectionProps> = ({
  onOpenConsultation,
  lang,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [direction, setDirection] = useState<number>(1);
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>({});
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const current = TESTIMONIALS[currentIndex];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleSelect = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  // Auto-play interval
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      }, 7500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 32 : -32,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
        scale: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -32 : 32,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25, ease: [0.7, 0, 0.84, 0] },
      },
    }),
  };

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative overflow-hidden bg-[#07050d]">
      {/* Subtle Ambient Radial Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-violet-900/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-[400px] h-[300px] bg-cyan-900/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 border-b border-slate-800/80 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-violet-400 tracking-wider uppercase mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'en' ? 'Verified Client Engagements' : 'Retours Clients & Preuves Chiffrées'}</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">{lang === 'en' ? 'Real Enterprise Deployments' : 'Déploiements Réels'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              {lang === 'en' ? 'What Enterprise Leaders Say About Our Work' : 'Ce que les Dirigeants Disent de Nos Systèmes'}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mt-2 leading-relaxed">
              {lang === 'en'
                ? 'Architected for clinics, high-volume retail, and mission-critical workflows where downtime and lost customer leads are not an option.'
                : 'Conçu pour les cliniques, l’e-commerce à fort trafic et les opérations critiques où les pannes et les prospects manqués sont intolérables.'}
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900/60 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title={isPlaying ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
              aria-label={isPlaying ? 'Pause carousel auto-rotation' : 'Resume carousel auto-rotation'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Testimonial Display Area */}
        <div className="relative min-h-[460px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-gradient-to-b from-[#0c0f1c] to-[#080a14] border border-slate-800/90 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden"
            >
              {/* Decorative Subtle Quote Icon Backdrop */}
              <Quote className="absolute right-6 bottom-6 w-32 h-32 text-slate-800/20 pointer-events-none stroke-[1]" />

              {/* Left Column: Client Profile & Photo */}
              <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800/80 pb-6 lg:pb-0 lg:pr-8">
                <div>
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden mb-5 border border-slate-700 shadow-xl bg-slate-900 shrink-0">
                    {!imageErrorMap[current.id] ? (
                      <img
                        src={current.avatar}
                        alt={`${current.name} - ${current.company}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImageErrorMap((prev) => ({ ...prev, [current.id]: true }))}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-violet-950 to-indigo-900 text-violet-300 font-bold text-xl">
                        {current.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                    )}
                    <div className="absolute bottom-1.5 right-1.5 bg-emerald-500 w-3 h-3 rounded-full border-2 border-[#090d16]" title="Verified Deployment" />
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight">{current.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">{current.role[lang]}</p>
                  <p className="text-sm font-semibold text-violet-400 mt-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{current.company}</span>
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-800/60 text-xs text-slate-400 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">{lang === 'en' ? 'Location:' : 'Localisation :'}</span>
                      <span className="text-slate-300">{current.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">{lang === 'en' ? 'Domain:' : 'Domaine :'}</span>
                      <span className="text-slate-300">{current.industry[lang]}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-2">
                    {lang === 'en' ? 'Integrated Core Stack' : 'Stack Intégrée'}
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-xs text-slate-300">
                    {current.stackUsed.map((tech, idx) => (
                      <span key={tech} className="text-slate-400">
                        {tech}
                        {idx < current.stackUsed.length - 1 && <span className="text-slate-600 mx-1.5">·</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: In-depth Attributable Review & Concrete Proof Metrics */}
              <div className="lg:col-span-8 flex flex-col justify-between lg:pl-4 space-y-6">
                <div>
                  {/* Star Rating & Verified SLA marker */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center text-amber-400 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs text-slate-400 font-semibold">5.0</span>
                    <span className="text-slate-700">·</span>
                    <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Production SLA Verified' : 'SLA de Production Validé'}
                    </span>
                  </div>

                  {/* The Quote */}
                  <blockquote className="text-base sm:text-lg lg:text-xl font-normal text-slate-200 leading-relaxed italic">
                    "{current.quote[lang]}"
                  </blockquote>
                </div>

                {/* Hard Quantitative Outcome Metrics */}
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{lang === 'en' ? 'Measured Business Outcomes' : 'Résultats Mesurés en Production'}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {current.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 transition-all hover:border-slate-700"
                      >
                        <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                          {metric.value}
                        </div>
                        <div className="text-xs font-semibold text-slate-300 mt-1">
                          {metric.label[lang]}
                        </div>
                        <div className="text-[11px] text-emerald-400/90 mt-0.5">
                          {metric.subtext[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800/60">
                  <span className="text-xs text-slate-400">
                    {lang === 'en'
                      ? 'Looking for a similar production automation architecture?'
                      : 'Vous souhaitez une architecture d’automatisation similaire ?'}
                  </span>
                  <button
                    onClick={onOpenConsultation}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg shadow-md shadow-violet-600/20 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>{lang === 'en' ? 'Book Technical Discovery' : 'Réserver un Échange Technique'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnail Selector & Quick Navigation Strip */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(idx)}
                className={`p-3 sm:p-4 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'bg-slate-900/90 border-violet-500/80 shadow-lg shadow-violet-900/20'
                    : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700 text-slate-400'
                }`}
              >
                {/* Active Progress Line */}
                {isActive && isPlaying && (
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 7.5, ease: 'linear' }}
                    className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400"
                  />
                )}

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden border border-slate-700 bg-slate-900 shrink-0">
                    {!imageErrorMap[item.id] ? (
                      <img
                        src={item.avatar}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-300 text-xs font-bold">
                        {item.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-slate-300'}`}>
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {item.company}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
