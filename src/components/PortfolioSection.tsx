import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  CarFront,
  GraduationCap,
  Glasses,
  Hotel,
  Lock,
  Plane,
  ShoppingBag,
  Stethoscope,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { PortfolioProject, Language } from '../types';
import { SHOW_LIVE_LINKS } from '../brand';

interface Props { projects: PortfolioProject[]; onOpenConsultation: () => void; lang?: Language }

const ACCENTS = ['#7c6aff', '#38bdf8', '#f472b6', '#34d399', '#fbbf24', '#60a5fa'];
const CAT: Record<string, string> = { websites: 'Web', mobile: 'Mobile', logiciel: 'Software', 'ai-automation': 'AI' };
const T = {
  en: { h: 'Selected systems', sub: 'Selected projects and working demos. Open a project to explore the current build.', open: 'Open live demo', priv: 'Request a private demo', badge: 'Private deployment', cta: 'Start your project', ask: 'Your business could be next.' },
  fr: { h: 'Systèmes sélectionnés', sub: 'Projets sélectionnés et démonstrations consultables.', open: 'Voir la démo', priv: 'Demander une démo privée', badge: 'Déploiement privé', cta: 'Démarrer mon projet', ask: 'Votre entreprise pourrait être la prochaine.' },
  ar: { h: 'أنظمة مختارة', sub: 'مشاريع مختارة وعروض تجريبية قابلة للاستكشاف.', open: 'افتح العرض المباشر', priv: 'اطلب عرضاً خاصاً', badge: 'نشر خاص', cta: 'ابدأ مشروعك', ask: 'قد تكون شركتك التالية.' },
};

type Artwork = {
  kicker: string;
  detail: string;
  badge: string;
  Icon: LucideIcon;
  tint: string;
};

const PROJECT_ART: Record<string, Artwork> = {
  clinicatajmeel: { kicker: 'AESTHETIC MEDICINE', detail: 'Patient experience • Clinical workspace • Appointments', badge: 'HEALTHCARE', Icon: Stethoscope, tint: '#35c8b2' },
  'ecom-dashboard': { kicker: 'BUSINESS OPERATIONS', detail: 'ERP • POS • Inventory • Fiscal reporting', badge: 'ENTERPRISE', Icon: Building2, tint: '#6f8bff' },
  'allure-homme': { kicker: 'SARTORIAL RETAIL', detail: 'Editorial storefront • WhatsApp orders • Store operations', badge: 'E-COMMERCE', Icon: ShoppingBag, tint: '#d4a96d' },
  'aura-luxury-commerce': { kicker: 'MULTI-VERTICAL RETAIL', detail: 'Luxury commerce • Inventory • Financial reporting', badge: 'RETAIL OS', Icon: ShoppingBag, tint: '#c49a68' },
  'gkstore-algiers': { kicker: 'MENSWEAR STOREFRONT', detail: 'Product catalogue • Mobile shopping • Order flow', badge: 'FASHION', Icon: ShoppingBag, tint: '#8aa3c7' },
  'casual-29-mascara': { kicker: 'RETAIL EXPERIENCE', detail: 'Collection showcase • Size variants • Store operations', badge: 'FASHION', Icon: ShoppingBag, tint: '#c18a79' },
  'educational-platform': { kicker: 'DIGITAL LEARNING', detail: 'Courses • Student journeys • Content management', badge: 'EDTECH', Icon: GraduationCap, tint: '#8b83ff' },
  'medical-platform': { kicker: 'PATIENT SERVICES', detail: 'Clinic information • Appointment requests • Care access', badge: 'HEALTHCARE', Icon: Stethoscope, tint: '#39c9bd' },
  'maison-orea': { kicker: 'GOURMET HOSPITALITY', detail: 'Brand experience • Menu presentation • Customer enquiries', badge: 'HOSPITALITY', Icon: UtensilsCrossed, tint: '#e4a46c' },
  'maison-verault': { kicker: 'LUXURY EYEWEAR', detail: 'Curated collections • Product discovery • E-commerce', badge: 'LUXURY RETAIL', Icon: Glasses, tint: '#a88be8' },
  cars: { kicker: 'VALENCOURT AUTOMOTIVE', detail: 'Rare supercars • Hypercars • Curated vehicle marketplace', badge: 'AUTOMOTIVE', Icon: CarFront, tint: '#55d4ae' },
  kalisto: { kicker: 'KALLISTO COLLECTION', detail: 'Luxury stays • Bespoke experiences • Reservations', badge: 'HOSPITALITY', Icon: Hotel, tint: '#58c6db' },
  'maison-ringo': { kicker: 'PRIVATE RESIDENCES', detail: 'Architectural villas • Penthouses • Global property discovery', badge: 'REAL ESTATE', Icon: Building2, tint: '#d6b27c' },
  cielmar: { kicker: 'PRIVATE TRAVEL HOUSE', detail: 'Jet charters • Superyachts • Tailored itineraries', badge: 'CONCIERGE', Icon: Plane, tint: '#70a9e8' },
  'agence-promotion': { kicker: 'REAL ESTATE OPERATIONS', detail: 'Property listings • Agency CRM • WhatsApp enquiries', badge: 'AGENCY CRM', Icon: Building2, tint: '#7d9cba' },
};

const DEFAULT_ART: Artwork = {
  kicker: 'DIGITAL EXPERIENCE',
  detail: 'A tailored digital platform, designed around the business.',
  badge: 'WEB PLATFORM',
  Icon: Building2,
  tint: '#7c6aff',
};

/** Uses an agency-hosted image when available and a self-contained branded cover otherwise.
 * The portfolio deliberately avoids embedding third-party websites: many sites block iframes.
 */
const ProjectPreview: React.FC<{
  projectId: string;
  title: string;
  img?: string;
  accent: string;
  category: string;
}> = ({ projectId, title, img, accent, category }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const art = PROJECT_ART[projectId] || DEFAULT_ART;
  const Icon = art.Icon;

  if (img && !imageFailed) {
    return (
      <img
        src={img}
        alt={title + ' project preview'}
        loading="eager"
        onError={() => setImageFailed(true)}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      role="img"
      aria-label={title + ' project cover'}
      style={{ background: 'radial-gradient(circle at 78% 18%, ' + art.tint + '55, transparent 37%), linear-gradient(135deg, #080b14 0%, #121a2a 54%, #090d17 100%)' }}
    >
      <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10" />
      <div className="absolute right-[12%] top-[15%] h-56 w-56 rounded-full border border-white/[0.07]" />
      <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)', backgroundSize: '42px 42px' }} />
      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mono text-[10px] font-bold tracking-[0.32em] text-white/80">DZYNAPSE</p>
            <p className="mono mt-1 text-[9px] tracking-[0.2em] text-white/40">SELECTED DIGITAL PROJECT</p>
          </div>
          <span className="mono rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[9px] tracking-[0.16em] text-white/70">
            {art.badge || CAT[category] || 'PROJECT'}
          </span>
        </div>

        <div className="flex items-end justify-between gap-5">
          <div className="min-w-0 max-w-[72%]">
            <p className="mono text-[10px] font-semibold tracking-[0.24em]" style={{ color: art.tint }}>{art.kicker}</p>
            <h3 className="mt-3 text-3xl font-black leading-[0.98] tracking-tight text-white sm:text-5xl">{title}</h3>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-300/75 sm:text-sm">{art.detail}</p>
          </div>
          <div
            className="mb-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] shadow-2xl backdrop-blur-sm sm:h-24 sm:w-24"
            style={{ boxShadow: '0 0 70px ' + art.tint + '30' }}
          >
            <Icon className="h-8 w-8 sm:h-12 sm:w-12" strokeWidth={1.15} style={{ color: art.tint }} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/[0.055] p-2.5 backdrop-blur-sm sm:p-3">
              <div className="mb-2 h-1 rounded-full bg-white/15" />
              <div className="h-1.5 rounded-full" style={{ width: (76 - item * 12) + '%', background: art.tint + '99' }} />
              <div className="mt-2 h-1 rounded-full bg-white/10" style={{ width: (58 + item * 8) + '%' }} />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, ' + art.tint + ', transparent)' }} />
      <div className="absolute bottom-5 right-6 mono text-[9px] tracking-[0.24em] text-white/25 sm:bottom-7 sm:right-9">PREVIEW / {CAT[category] || 'WEB'}</div>
    </div>
  );
};

const shortName = (t: string) => t.split(/\s+(?:--|—|–)\s+/)[0].split(',')[0];

export const PortfolioSection: React.FC<Props> = ({ projects, onOpenConsultation, lang = 'en' }) => {
  const t = T[lang] || T.en;
  const list = projects.filter((p) => p.liveDemoUrl);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useRef(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches).current;
  const DUR = 9000;

  useEffect(() => {
    if (paused || reduce || list.length < 2) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % list.length), DUR);
    return () => clearTimeout(id);
  }, [active, paused, list.length, reduce]);

  const rx = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const sheen = useTransform(ry, [-10, 10], ['0%', '100%']);
  const sheenBg = useTransform(sheen, (v) => 'linear-gradient(115deg, transparent ' + v + ', rgba(255,255,255,.28) ' + v + ', transparent calc(' + v + ' + 14%))');
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  if (!list.length) return null;
  const p = list[active];
  const accent = ACCENTS[active % ACCENTS.length];
  const name = (q: PortfolioProject) => shortName((lang === 'fr' && q.titleFr) || (lang === 'ar' && q.titleAr) || q.title);
  const sum = (q: PortfolioProject) => (lang === 'fr' && q.summaryFr) || (lang === 'ar' && q.summaryAr) || q.summary;

  return (
    <section id="portfolio" className="relative overflow-hidden border-b border-white/[0.08] py-24 md:py-36" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <motion.div className="pointer-events-none absolute inset-0" animate={{ background: 'radial-gradient(900px circle at 72% 45%, ' + accent + '33, transparent 62%)' }} transition={{ duration: 1.2 }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 md:mb-20">
          <p className="mono text-[11px] uppercase tracking-[0.35em] text-blue-300/80">02 / Work</p>
          <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:text-7xl">{t.h}</h2>
          <p className="mt-4 text-lg text-slate-400">{t.sub}</p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <ul className="order-2 divide-y divide-white/10 border-y border-white/10 lg:order-1 lg:col-span-5">
            {list.map((q, i) => (
              <li key={q.id}>
                <button onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-current={i === active} className="group relative flex w-full cursor-pointer items-center gap-5 py-5 text-start">
                  <span className="mono text-xs tabular-nums transition-colors" style={{ color: i === active ? ACCENTS[i % 6] : '#64748b' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={'flex-1 text-xl font-bold tracking-tight transition-all duration-500 sm:text-3xl ' + (i === active ? 'translate-x-2 text-white rtl:-translate-x-2' : 'text-slate-500 group-hover:text-slate-300')}>{name(q)}</span>
                  <span className="mono text-[10px] uppercase tracking-widest text-slate-500">{CAT[q.category]}</span>
                  {i === active && !reduce && !paused && (
                    <motion.span key={active + '-bar'} className="absolute bottom-0 start-0 h-px" style={{ background: ACCENTS[i % 6] }} initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: DUR / 1000, ease: 'linear' }} />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="order-1 lg:order-2 lg:col-span-7" style={{ perspective: 1400 }} onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0); }}>
            <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
              <div className="absolute -inset-10 rounded-[2rem] opacity-40 transition-[background] duration-1000" style={{ background: 'radial-gradient(closest-side, ' + accent + ', transparent)' }} />
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0a0c13] shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)]">
                <div className="flex h-9 items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4" aria-hidden="true">
                  <i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="mono mx-auto truncate text-[10px] uppercase tracking-widest text-slate-500">{SHOW_LIVE_LINKS && p.liveDemoUrl ? p.liveDemoUrl.replace(/^https?:\/\//, '') : name(p)}</span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <ProjectPreview key={p.id} projectId={p.id} title={name(p)} img={p.image || undefined} accent={accent} category={p.category} />
                  {SHOW_LIVE_LINKS && p.liveDemoUrl && (
                    <a href={p.liveDemoUrl} target="_blank" rel="noopener noreferrer" aria-label={t.open + ': ' + name(p)} className="group absolute inset-0 z-10 cursor-pointer">
                      <span className="absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[11px] font-semibold text-white opacity-90 transition-colors group-hover:border-transparent group-hover:bg-[#7c6aff]">{t.open}<ArrowUpRight className="h-3.5 w-3.5" /></span>
                    </a>
                  )}
                  <motion.div className="pointer-events-none absolute inset-0 z-20 mix-blend-overlay" style={{ background: sheenBg }} />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={p.id} className="flex flex-col gap-5 border-t border-white/10 bg-[#0a0c13] p-5 sm:flex-row sm:items-center sm:p-6"
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <div className="min-w-0 flex-1">
                      <div className="mb-2.5 flex flex-wrap gap-2">
                        {p.tags.slice(0, 3).map((g) => <span key={g} className="mono rounded-full border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-wider text-slate-300">{g}</span>)}
                      </div>
                      <p className="line-clamp-3 text-sm leading-relaxed text-slate-300">{sum(p)}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-start gap-2.5 sm:items-end">
                      {SHOW_LIVE_LINKS && p.liveDemoUrl ? (
                        <a href={p.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm">{t.open}<ArrowUpRight className="h-4 w-4" /></a>
                      ) : (
                        <>
                          <button onClick={onOpenConsultation} className="btn-primary inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm">{t.priv}<ArrowUpRight className="h-4 w-4" /></button>
                          <span className="mono inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400"><Lock className="h-3.5 w-3.5" />{t.badge}</span>
                        </>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
          <p className="max-w-md text-2xl font-bold text-white sm:text-3xl">{t.ask}</p>
          <button onClick={onOpenConsultation} className="btn-primary cursor-pointer rounded-full px-8 py-4 font-semibold text-white">{t.cta}</button>
        </div>
      </div>
    </section>
  );
};
