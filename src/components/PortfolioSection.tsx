import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { PortfolioProject, Language } from '../types';
import { SHOW_LIVE_LINKS } from '../brand';

interface Props { projects: PortfolioProject[]; onOpenConsultation: () => void; lang?: Language }

const ACCENTS = ['#7c6aff', '#38bdf8', '#f472b6', '#34d399', '#fbbf24', '#60a5fa'];
const CAT: Record<string, string> = { websites: 'Web', mobile: 'Mobile', logiciel: 'Software', 'ai-automation': 'AI' };
const T = {
  en: { h: 'Selected systems', sub: 'Live and in production. Click any site to open it.', open: 'Open live demo', priv: 'Request a private demo', badge: 'Private deployment', cta: 'Start your project', ask: 'Your business could be next.' },
  fr: { h: 'Systèmes sélectionnés', sub: 'En ligne et en production.', open: 'Voir la démo', priv: 'Demander une démo privée', badge: 'Déploiement privé', cta: 'Démarrer mon projet', ask: 'Votre entreprise pourrait être la prochaine.' },
  ar: { h: 'أنظمة مختارة', sub: 'تعمل فعلياً في الإنتاج.', open: 'افتح العرض المباشر', priv: 'اطلب عرضاً خاصاً', badge: 'نشر خاص', cta: 'ابدأ مشروعك', ask: 'قد تكون شركتك التالية.' },
};
const LiveFrame: React.FC<{ url: string; title: string; img?: string; accent: string }> = ({ url, title, img, accent }) => {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.6);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const f = () => setK(el.clientWidth / 1440); f();
    const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden" style={{ background: `radial-gradient(circle at 30% 20%, ${accent}44, #0a0c13 70%)` }}>
      {img && <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />}
      {!loaded && <div className="absolute inset-0 flex items-center justify-center"><span className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white/80 animate-spin" /></div>}
      <iframe src={url} title={title} loading="lazy" tabIndex={-1} onLoad={() => setLoaded(true)} sandbox="allow-scripts allow-same-origin allow-forms"
        style={{ width: 1440, height: 900, border: 0, transformOrigin: '0 0', transform: `scale(${k})`, pointerEvents: 'none', background: '#fff', opacity: loaded ? 1 : 0, transition: 'opacity .6s' }} />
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
          <p className="mono text-[11px] tracking-[0.35em] uppercase text-blue-300/80">02 / Work</p>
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
                  {i === active && !reduce && !paused && (
                    <motion.span key={`${active}-bar`} className="absolute bottom-0 start-0 h-px" style={{ background: ACCENTS[i % 6] }} initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: DUR / 1000, ease: 'linear' }} />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Cinematic stage */}
          <div className="lg:col-span-7 order-1 lg:order-2" style={{ perspective: 1400 }} onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0); }}>
            <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
              <div className="absolute -inset-10 rounded-[2rem] opacity-40 transition-[background] duration-1000" style={{ background: `radial-gradient(closest-side, ${accent}, transparent)` }} />
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0a0c13] shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)]">
                <div className="flex items-center gap-2 px-4 h-9 border-b border-white/10 bg-white/[0.03]" aria-hidden="true">
                  <i className="w-2.5 h-2.5 rounded-full bg-white/20" /><i className="w-2.5 h-2.5 rounded-full bg-white/20" /><i className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="mono mx-auto text-[10px] tracking-widest text-slate-500 uppercase truncate">{SHOW_LIVE_LINKS && p.liveDemoUrl ? p.liveDemoUrl.replace(/^https?:\/\//, '') : name(p)}</span>
                </div>
                <div className="relative aspect-[16/10] bg-black overflow-hidden">
                  {SHOW_LIVE_LINKS && p.liveDemoUrl ? (
                    <>
                      <LiveFrame key={p.id} url={p.liveDemoUrl} title={name(p)} img={p.image || undefined} accent={accent} />
                      <a href={p.liveDemoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.open}: ${name(p)}`} className="group absolute inset-0 z-10 cursor-pointer">
                        <span className="absolute top-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-white opacity-90 group-hover:bg-[#7c6aff] group-hover:border-transparent transition-colors">{t.open}<ArrowUpRight className="w-3.5 h-3.5" /></span>
                      </a>
                    </>
                  ) : p.image ? (
                    <AnimatePresence mode="popLayout">
                      <motion.img key={p.id} src={p.image} alt={name(p)} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top"
                        initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} />
                    </AnimatePresence>
                  ) : <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 20%, ${accent}55, #0a0c13 70%)` }} />}
                  <motion.div className="absolute inset-0 pointer-events-none mix-blend-overlay z-20" style={{ background: sheenBg }} />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={p.id} className="border-t border-white/10 bg-[#0a0c13] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5"
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap gap-2 mb-2.5">
                        {p.tags.slice(0, 3).map((g) => <span key={g} className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/15 text-slate-300">{g}</span>)}
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">{sum(p)}</p>
                    </div>
                    <div className="shrink-0 flex flex-col items-start sm:items-end gap-2.5">
                      {SHOW_LIVE_LINKS ? (
                        <a href={p.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm cursor-pointer whitespace-nowrap">{t.open}<ArrowUpRight className="w-4 h-4" /></a>
                      ) : (
                        <>
                          <button onClick={onOpenConsultation} className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm cursor-pointer whitespace-nowrap">{t.priv}<ArrowUpRight className="w-4 h-4" /></button>
                          <span className="mono inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400"><Lock className="w-3.5 h-3.5" />{t.badge}</span>
                        </>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/10 pt-10">
          <p className="text-2xl sm:text-3xl font-bold text-white max-w-md">{t.ask}</p>
          <button onClick={onOpenConsultation} className="rounded-full px-8 py-4 font-semibold text-white btn-primary cursor-pointer">{t.cta}</button>
        </div>
      </div>
    </section>
  );
};
