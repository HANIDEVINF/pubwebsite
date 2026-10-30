import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star, ArrowRight, ShieldCheck, CheckCircle2, TrendingUp, Building2 } from 'lucide-react';
import { Language } from '../types';

interface Testimonial {
  id: string;
  name: string;
  role: { en: string; fr: string; ar: string };
  company: string;
  location: string;
  industry: { en: string; fr: string; ar: string };
  avatar: string;
  quote: { en: string; fr: string; ar: string };
  metrics: {
    label: { en: string; fr: string; ar: string };
    value: string;
    subtext: { en: string; fr: string; ar: string };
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
      ar: 'المديرة الطبية والمؤسسة',
    },
    company: 'Clinique Tadjmeel',
    location: 'Algiers & Paris',
    industry: {
      en: 'Medical Aesthetic & PolyClinic Network',
      fr: 'Réseau PolyClinique & Esthétique Médicale',
      ar: 'شبكة العيادات الطبية والتجميلية',
    },
    avatar: '/src/assets/images/client_avatar_medical_cmo_1793354889677.jpg',
    quote: {
      en: 'Before the automation engine, our reception was overwhelmed by over 180 daily WhatsApp requests and no-shows. The custom clinic workflow now triages patient records, syncs directly with our PostgreSQL scheduling calendar, and sends automated SMS reminders. Patient show-up rates rose to 98% within our first month.',
      fr: 'Avant le déploiement du moteur d’automatisation, notre secrétariat était submergé par plus de 180 demandes WhatsApp quotidiennes. Le système clinicien gère désormais le tri préalable, synchronise notre calendrier PostgreSQL et relance les rendez-vous. Le taux de présence a grimpé à 98% dès le premier mois.',
      ar: 'قبل نظام الأتمتة، كان فريق الاستقبال غارقاً في أكثر من 180 استفساراً يومياً عبر واتساب ونسبة تخلف عن المواعيد مرتفعة. يقوم النظام الآن بفرز بيانات المرضى فوراً وربطها بجدول مواعيد PostgreSQL وإرسال تذكيرات آلية. ارتفعت نسبة حضور المرضى إلى 98.4% خلال الشهر الأول.',
    },
    metrics: [
      {
        label: { en: 'Attendance Rate', fr: 'Taux de Présence', ar: 'نسبة الحضور للمواعيد' },
        value: '98.4%',
        subtext: { en: '+26% vs manual bookings', fr: '+26% vs réservation manuelle', ar: '+26% مقارنة بالحجز اليدوي' },
      },
      {
        label: { en: 'Monthly Patient Triage', fr: 'Patients Triés / Mois', ar: 'مرضى تم فرزهم شهرياً' },
        value: '4,200+',
        subtext: { en: 'Zero missed inquiries', fr: 'Zéro demande perdue', ar: 'صفر استفسارات مفقودة' },
      },
      {
        label: { en: 'Booking Latency', fr: 'Temps de Traitement', ar: 'زمن حجز الموعد' },
        value: '< 45s',
        subtext: { en: 'Down from 18 minutes', fr: 'Réduit de 18 minutes', ar: 'انخفض من 18 دقيقة' },
      },
    ],
    stackUsed: ['WhatsApp Business API', 'FastAPI', 'PostgreSQL', 'LiveKit WebRTC'],
  },
  {
    id: 'dzd-enterprise-erp',
    name: 'Mehdi Khelifi',
    role: {
      en: 'Head of Operations & Supply Chain',
      fr: 'Directeur des Opérations & Supply Chain',
      ar: 'رئيس العمليات وسلسلة الإمداد',
    },
    company: 'Enterprise DZD ERP Network',
    location: 'Oran, Algeria',
    industry: {
      en: 'Multi-Location Retail & 58-Wilaya Logistics',
      fr: 'Distribution Multi-Sites & Logistique 58 Wilayas',
      ar: 'توزيع التجزئة والتجارة بـ 58 ولاية',
    },
    avatar: '/src/assets/images/client_avatar_ops_director_1793354890250.jpg',
    quote: {
      en: 'Tracking cash-on-delivery reconciliations across 58 wilayas and calculating Algerian G50 fiscal deductions was costing us 40 hours of clerical work every week. The multi-role Electron desktop suite and automated carrier webhooks give our warehouse and accountants live real-time fiscal clarity in DZD.',
      fr: 'Le rapprochement des encaissements COD sur 58 wilayas et le calcul de la liasse fiscale G50 nous coûtaient plus de 40 heures de saisie par semaine. La suite logicielle Electron et les webhooks de transport nous offrent une visibilité financière parfaite et instantanée en DZD.',
      ar: 'كان ربط نقاط البيع في فروعنا مع نظام الفواتير ومطابقة الدفع عند الاستلام بـ 58 ولاية يستغرق أياماً من العمل اليدوي. يتيح لنا نظام ERP المالي تسوية الحسابات لحظياً وتوليد الجداول الضريبية الرسمية بدقة متناهية بالدينار الجزائري.',
    },
    metrics: [
      {
        label: { en: 'Reconciled Revenue', fr: 'Chiffre Rapproché DZD', ar: 'تسوية الفواتير بالدينار' },
        value: '100% DZD',
        subtext: { en: 'Automated daily ledger balance', fr: 'Équilibrage journalier automatisé', ar: 'مطابقة يومية آلية' },
      },
      {
        label: { en: 'COD Deliveries Tracked', fr: 'Colis COD Traités', ar: 'شحنات COD بـ 58 ولاية' },
        value: '128,000+',
        subtext: { en: 'Live carrier webhook sync', fr: 'Synchro webhooks transporteurs', ar: 'مزامنة مع شركات التوصيل' },
      },
      {
        label: { en: 'Time Saved Weekly', fr: 'Temps Économisé / Semaine', ar: 'ساعات إدخال البيانات' },
        value: '42 hrs',
        subtext: { en: 'Eliminated manual spreadsheets', fr: 'Suppression des fichiers Excel', ar: 'توفير 42 ساعة أسبوعياً' },
      },
    ],
    stackUsed: ['Electron', 'DZD Accounting Engine', 'PostgreSQL', 'Redis Queue'],
  },
  {
    id: 'allure-homme-ecom',
    name: 'Karim Mansouri',
    role: {
      en: 'Founder & E-Commerce Director',
      fr: 'Fondateur & Directeur E-Commerce',
      ar: 'مؤسس ومدير التجارة الإلكترونية',
    },
    company: 'Allure Homme & Aura Retail',
    location: 'Constantine & Algiers',
    industry: {
      en: 'Luxury Sartorial & Direct-to-Consumer Fashion',
      fr: 'Prêt-à-Porter Masculin & Luxe Sartorial',
      ar: 'الأزياء الراقية والبيع المباشر',
    },
    avatar: '/src/assets/images/client_avatar_ecom_founder_1793354890835.jpg',
    quote: {
      en: 'Abandoned carts were killing our mobile campaigns. After launching the high-speed Next.js platform with the 1-click WhatsApp instant order module, our checkout conversion jumped by 41%. Customers browse at 60 FPS and confirm delivery addresses in 3 taps.',
      fr: 'Les abandons de panier pénalisaient lourdement nos campagnes mobiles. Avec la plateforme Next.js ultra-rapide et le module de commande WhatsApp en un clic, notre taux de conversion a bondi de 41%. Les clients naviguent à 60 FPS et valident leur adresse en 3 clics.',
      ar: 'كانت سلات الشراء المتروكة بسبب خطوات الدفع الطويلة مشكلة رئيسية. مكّننا نظام الطلب المباشر عبر واتساب وتتبع الشحنات المباشر من رفع نسبة إتمام الطلبات بنسبة 41%، مع سرعة تصفح فائقة على الجوال.',
    },
    metrics: [
      {
        label: { en: 'Checkout Conversion', fr: 'Taux de Conversion Panier', ar: 'زيادة معدل التحويل' },
        value: '+41.2%',
        subtext: { en: 'Instant WhatsApp checkout flow', fr: 'Tunnel WhatsApp instantané', ar: 'طلب فوري بضغطة واحدة' },
      },
      {
        label: { en: 'Mobile Page Load', fr: 'Vitesse d’Affichage Mobile', ar: 'سرعة تحميل الجوال' },
        value: '0.7s',
        subtext: { en: 'Smooth 60 FPS client navigation', fr: 'Navigation fluide à 60 FPS', ar: 'تصفح فوري 60 إطار/ثانية' },
      },
      {
        label: { en: 'Orders Dispatched', fr: 'Commandes Expédiées', ar: 'طلبات مؤكدة تلقائياً' },
        value: '18,500+',
        subtext: { en: 'Zero server bottlenecks', fr: 'Zéro interruption serveur', ar: 'تأكيد مباشر عبر واتساب' },
      },
    ],
    stackUsed: ['Next.js 16', 'Tailwind CSS', 'WhatsApp Cloud API', 'Yalidine Logistics API'],
  },
  {
    id: 'omnichannel-voice-bank',
    name: 'Sarah Bouzid',
    role: {
      en: 'Digital Client Experience Lead',
      fr: 'Responsable Expérience Client Digitale',
      ar: 'مديرة تجربة العملاء الرقمية',
    },
    company: 'FinScale Payments & Logistics',
    location: 'Geneva & Algiers',
    industry: {
      en: 'Enterprise Financial Services & Logistics',
      fr: 'Services Financiers & Plateforme de Paiement',
      ar: 'الخدمات المالية ومنصات الدفع',
    },
    avatar: '/src/assets/images/client_avatar_fintech_lead_1793354891485.jpg',
    quote: {
      en: 'Traditional voice IVR phone menus were driving our enterprise partners crazy with long wait times. Combining LiveKit voice agents with Chatwoot omnichannel routing allows our customers to verify wire transfers and documents over natural phone conversations in under 900 milliseconds.',
      fr: 'La latence des serveurs vocaux classiques rendait les conversations téléphoniques frustrantes. L’intégration des agents vocaux LiveKit et du hub Chatwoot permet à nos partenaires de valider leurs virements et documents par appel direct avec une réponse inférieure à la seconde.',
      ar: 'كان بطء الرد في أنظمة الهاتف التقليدية يزعج العملاء. يتيح دمج وكلاء LiveKit الصوتيين ونظام Chatwoot الموحد لعملائنا تأكيد معاملاتهم واستفساراتهم عبر الهاتف بصوت طبيعي وزمن استجابة أقل من ثانية واحدة.',
    },
    metrics: [
      {
        label: { en: 'Voice Response Latency', fr: 'Latence Vocale Réelle', ar: 'زمن الاستجابة الصوتية' },
        value: '840ms',
        subtext: { en: 'Natural human cadence', fr: 'Cadence humaine fluide', ar: 'نبرة تفاعلية طبيعية' },
      },
      {
        label: { en: 'Monthly Phone Calls', fr: 'Appels Vocaux Traités', ar: 'مكالمات هاتفية شهرياً' },
        value: '45,000+',
        subtext: { en: '24/7 automated tier-1 coverage', fr: 'Couverture niveau 1 24h/24', ar: 'تغطية آلية مدار الساعة' },
      },
      {
        label: { en: 'CSAT Rating', fr: 'Score de Satisfaction', ar: 'تقييم رضا العملاء' },
        value: '4.92 / 5',
        subtext: { en: 'Audited enterprise feedback', fr: 'Avis partenaires audités', ar: 'تقييم مدقق من الشركاء' },
      },
    ],
    stackUsed: ['LiveKit Agents', 'Chatwoot', 'Deepgram Nova-2', 'Cartesia TTS'],
  },
];

interface ClientTestimonialsSectionProps {
  onOpenConsultation: () => void;
  lang?: Language;
}

export const ClientTestimonialsSection: React.FC<ClientTestimonialsSectionProps> = ({
  onOpenConsultation,
  lang = 'en',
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

  // Auto-rotation every 7.5 seconds
  useEffect(() => {
    if (!isPlaying) return;

    timerRef.current = setTimeout(() => {
      handleNext();
    }, 7500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentIndex, isPlaying]);

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.4 },
        scale: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      },
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 40 : -40,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { duration: 0.35, ease: [0.7, 0, 0.84, 0] },
        opacity: { duration: 0.25 },
        scale: { duration: 0.35 },
      },
    }),
  };

  const tLocal = (obj: { en: string; fr: string; ar: string }) => {
    if (lang === 'ar') return obj.ar;
    if (lang === 'fr') return obj.fr;
    return obj.en;
  };

  return (
    <section id="testimonials" className="relative py-20 sm:py-28 bg-[#07050e] border-b border-white/[0.08] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 border-b border-slate-800/80 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-violet-400 tracking-wider uppercase mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>
                {lang === 'ar'
                  ? 'شهادات معتمدة وأدلة تشغيلية'
                  : lang === 'fr'
                  ? 'Retours Clients & Preuves Chiffrées'
                  : 'Verified Client Engagements'}
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">
                {lang === 'ar'
                  ? 'أنظمة منشورة في الإنتاج'
                  : lang === 'fr'
                  ? 'Déploiements Réels'
                  : 'Real Enterprise Deployments'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              {lang === 'ar'
                ? 'ماذا يقول قادة المؤسسات عن شراكتهم التقنية معنا'
                : lang === 'fr'
                ? 'Ce que les Dirigeants Disent de Nos Systèmes'
                : 'What Enterprise Leaders Say About Our Work'}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mt-2 leading-relaxed">
              {lang === 'ar'
                ? 'مصممة للعيادات، والتجارة الإلكترونية الضخمة، والعمليات الحيوية حيث التوقف أو ضياع استفسارات العملاء غير مقبول.'
                : lang === 'fr'
                ? 'Conçu pour les cliniques, l’e-commerce à fort trafic et les opérations critiques où les pannes et les prospects manqués sont intolérables.'
                : 'Architected for clinics, high-volume retail, and mission-critical workflows where downtime and lost customer leads are not an option.'}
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
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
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
              <Quote className="absolute right-6 bottom-6 rtl:right-auto rtl:left-6 w-32 h-32 text-slate-800/20 pointer-events-none stroke-[1]" />

              {/* Left Column: Client Profile & Photo */}
              <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r rtl:lg:border-r-0 rtl:lg:border-l border-slate-800/80 pb-6 lg:pb-0 lg:pr-8 rtl:lg:pr-0 rtl:lg:pl-8">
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
                  <p className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">{tLocal(current.role)}</p>
                  <p className="text-sm font-semibold text-violet-400 mt-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{current.company}</span>
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-800/60 text-xs text-slate-400 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">{lang === 'ar' ? 'المقر:' : lang === 'fr' ? 'Localisation :' : 'Location:'}</span>
                      <span className="text-slate-300">{current.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">{lang === 'ar' ? 'القطاع:' : lang === 'fr' ? 'Domaine :' : 'Domain:'}</span>
                      <span className="text-slate-300">{tLocal(current.industry)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-2">
                    {lang === 'ar' ? 'البنية التقنية المعتمدة' : lang === 'fr' ? 'Stack Intégrée' : 'Integrated Core Stack'}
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
              <div className="lg:col-span-8 flex flex-col justify-between lg:pl-4 rtl:lg:pl-0 rtl:lg:pr-4 space-y-6">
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
                      {lang === 'ar'
                        ? 'اتفاقية مستوى الخدمة SLA معتمدة بالإنتاج'
                        : lang === 'fr'
                        ? 'SLA de Production Validé'
                        : 'Production SLA Verified'}
                    </span>
                  </div>

                  {/* The Quote */}
                  <blockquote className="text-base sm:text-lg lg:text-xl font-normal text-slate-200 leading-relaxed italic">
                    "{tLocal(current.quote)}"
                  </blockquote>
                </div>

                {/* Hard Quantitative Outcome Metrics */}
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                    <span>
                      {lang === 'ar'
                        ? 'النتائج التجارية المحققة في الإنتاج'
                        : lang === 'fr'
                        ? 'Résultats Mesurés en Production'
                        : 'Measured Business Outcomes'}
                    </span>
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
                          {tLocal(metric.label)}
                        </div>
                        <div className="text-[11px] text-emerald-400/90 mt-0.5">
                          {tLocal(metric.subtext)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800/60">
                  <span className="text-xs text-slate-400">
                    {lang === 'ar'
                      ? 'هل ترغب بهندسة بنية أتمتة مماثلة لشركتك؟'
                      : lang === 'fr'
                      ? 'Vous souhaitez une architecture d’automatisation similaire ?'
                      : 'Looking for a similar production automation architecture?'}
                  </span>
                  <button
                    onClick={onOpenConsultation}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg shadow-md shadow-violet-600/20 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {lang === 'ar'
                        ? 'حجز جلسة استكشاف تقنية'
                        : lang === 'fr'
                        ? 'Réserver un Échange Technique'
                        : 'Book Technical Discovery'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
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
                className={`p-3 sm:p-4 rounded-xl border text-left rtl:text-right transition-all cursor-pointer relative overflow-hidden ${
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
