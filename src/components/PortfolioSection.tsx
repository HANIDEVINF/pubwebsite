import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react';
import { PortfolioProject, Language } from '../types';

interface Props { projects: PortfolioProject[]; onOpenConsultation: () => void; lang?: Language }

const ACCENTS = ['#7c3aed', '#22d3ee', '#f472b6', '#34d399', '#fbbf24', '#60a5fa'];
const CAT: Record<string, string> = { websites: 'Web', mobile: 'Mobile', logiciel: 'Software', 'ai-automation': 'AI' };
const T = {
  en: { h: 'Selected systems', sub: 'Live and in production.', open: 'Open live demo', cta: 'Start your project', ask: 'Your business could be next.' },
  fr: { h: 'Systèmes sélectionnés', sub: 'En ligne et en production.', open: 'Voir la démo', cta: 'Démarrer mon projet', ask: 'Votre entreprise pourrait être la prochaine.' },
  ar: { h: 'أنظمة مختارة', sub: 'تعمل فعلياً في الإنتاج.', open: 'افتح العرض المباشر', cta: 'ابدأ مشروعك', ask: 'قد تكون شركتك التالية.' },
};
const shortName = (t: string) => t.split(/\s+(?:--|—|–)\s+/)[0].split(',')[0];

export const PortfolioSection: React.FC<Props> = ({ projects, onOpenConsultation, lang = 'en' }) => {
  const t = T[lang] || T.en;
  const list = projects.filter((p) => p.liveDemoUrl).slice(0, 6);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [preview, setPreview] = useState<PortfolioProject | null>(null);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const reduce = useRef(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches).current;
  const DUR = 6500;

  useEffect(() => {
    if (paused || preview || reduce || list.length < 2) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % list.length), DUR);
    return () => clearTimeout(id);
  }, [active, paused, preview, list.length, reduce]);

  const rx = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const sheen = useTransform(ry, [-10, 10], ['0%', '100%']);
  const sheenBg = useTransform(sheen, (v) => `linear-gradient(115deg, transparent ${v}, rgba(255,255,255,.28) ${v}, transparent calc(${v} + 14%))`);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 16); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  if (!list.length) return null;
  const p = list[active], accent = ACCENTS[active % ACCENTS.length];
  const name = (q: PortfolioProject) => shortName((lang === 'fr' && q.titleFr) || (lang === 'ar' && q.titleAr) || q.title);
  const sum = (q: PortfolioProject) => (lang === 'fr' && q.summaryFr) || (lang === 'ar' && q.summaryAr) || q.summary;

  return (
    <section id="portfolio" className="relative py-24 md:py-36 overflow-hidden border-b border-white/[0.08]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <motion.div className="absolute inset-0 pointer-events-none" animate={{ background: `radial-gradient(900px circle at 72% 45%, ${accent}33, transparent 62%)` }} transition={{ duration: 1.2 }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-14 md:mb-20">
          <p className="mono text-[11px] tracking-[0.35em] uppercase text-cyan-300/80">02 / Work</p>
          <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02]">{t.h}</h2>
          <p className="mt-4 text-lg text-slate-400">{t.sub}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Project index */}
          <ul className="lg:col-span-5 order-2 lg:order-1 divide-y divide-white/10 border-y border-white/10">
            {list.map((q, i) => (
              <li key={q.id}>
                <button onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-current={i === active}
                  className="group relative w-full flex items-center gap-5 py-5 text-start cursor-pointer">
                  <span className="mono text-xs tabular-nums transition-colors" style={{ color: i === active ? ACCENTS[i % 6] : '#64748b' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`flex-1 text-xl sm:text-3xl font-bold tracking-tight transition-all duration-500 ${i === active ? 'text-white translate-x-2 rtl:-translate-x-2' : 'text-slate-500 group-hover:text-slate-300'}`}>{name(q)}</span>
                  <span className="mono text-[10px] tracking-widest uppercase text-slate-500">{CAT[q.category]}</span>
                  {i === active && !reduce && !paused && !preview && (
                    <motion.span key={`${active}-bar`} className="absolute bottom-0 start-0 h-px" style={{ background: ACCENTS[i % 6] }} initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: DUR / 1000, ease: 'linear' }} />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Cinematic stage */}
          <div className="lg:col-span-7 order-1 lg:order-2" style={{ perspective: 1400 }} onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0); }}>
            <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
              <div className="absolute -inset-6 rounded-[2rem] blur-3xl opacity-40 transition-colors duration-1000" style={{ background: accent }} />
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0a0912] shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)]">
                <div className="flex items-center gap-2 px-4 h-9 border-b border-white/10 bg-white/[0.03]" aria-hidden="true">
                  <i className="w-2.5 h-2.5 rounded-full bg-white/20" /><i className="w-2.5 h-2.5 rounded-full bg-white/20" /><i className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="mono mx-auto text-[10px] tracking-widest text-slate-500 uppercase">{name(p)}</span>
                </div>
                <div className="relative aspect-[16/10] bg-black">
                  <AnimatePresence mode="popLayout">
                    <motion.img key={p.id} src={p.image} alt={name(p)} loading="lazy" className="absolute inset-0 w-full h-full object-cover"
                      initial={{ opacity: 0, scale: 1.12, filter: 'blur(14px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 0.96, filter: 'blur(10px)' }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
                  </AnimatePresence>
                  <motion.div className="absolute inset-0 pointer-events-none mix-blend-overlay" style={{ background: sheenBg }} />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#05040a] via-[#05040a]/70 to-transparent" />
                  <AnimatePresence mode="wait">
                    <motion.div key={p.id} className="absolute inset-x-0 bottom-0 p-5 sm:p-8" style={{ transform: 'translateZ(60px)' }}
                      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.6, delay: 0.15 }}>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {p.tags.slice(0, 3).map((g) => <span key={g} className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20 text-slate-200 bg-black/30 backdrop-blur">{g}</span>)}
                      </div>
                      <p className="text-slate-200 text-sm sm:text-base max-w-xl line-clamp-2">{sum(p)}</p>
                      <button onClick={() => setPreview(p)} className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white on-dark cursor-pointer transition-transform hover:scale-105" style={{ background: accent, boxShadow: `0 0 40px ${accent}88` }}>
                        {t.open}<ArrowUpRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/10 pt-10">
          <p className="text-2xl sm:text-3xl font-bold text-white max-w-md">{t.ask}</p>
          <button onClick={onOpenConsultation} className="rounded-full px-8 py-4 font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 shadow-[0_0_40px_rgba(124,58,237,.45)] hover:shadow-[0_0_60px_rgba(34,211,238,.5)] transition-shadow cursor-pointer">{t.cta}</button>
        </div>
      </div>

      {/* Live demo viewer */}
      <AnimatePresence>
        {preview && (
          <motion.div className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-md flex flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={name(preview)}>
            <div className="flex items-center gap-3 px-5 h-14 border-b border-white/10 text-white">
              <span className="font-bold truncate">{name(preview)}</span>
              <div className="ms-auto flex items-center gap-2">
                {(['desktop', 'mobile'] as const).map((d) => (
                  <button key={d} onClick={() => setDevice(d)} aria-label={d} className={`p-2 rounded-lg cursor-pointer ${device === d ? 'bg-white/15' : 'text-slate-400 hover:text-white'}`}>{d === 'desktop' ? <Monitor className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}</button>
                ))}
                <a href={preview.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-slate-300 hover:text-white" aria-label="Open in new tab"><ArrowUpRight className="w-4 h-4" /></a>
                <button onClick={() => setPreview(null)} aria-label="Close" className="p-2 rounded-lg text-slate-300 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
              <iframe title={name(preview)} src={preview.liveDemoUrl} className={`bg-white rounded-xl border border-white/10 h-full transition-all duration-500 ${device === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'}`} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
