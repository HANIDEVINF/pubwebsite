import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { AI_SYSTEMS } from '../data/aiSystems';
import { Language } from '../types';

const ACCENTS = ['#7c6aff', '#38bdf8', '#f472b6', '#34d399', '#fbbf24', '#60a5fa', '#60a5fa', '#2dd4bf', '#fb923c', '#e879f9'];
const T = {
  automation: {
    en: { n: '03 / Systems', h: 'AI automation systems', sub: 'Open-source foundations and established platforms we evaluate, configure and integrate around your business needs.', ask: 'What should we automate for you?', cta: 'Automate my business' },
    fr: { n: '03 / Systems', h: 'Systèmes d’automatisation IA', sub: 'Des bases open source et plateformes existantes que nous évaluons, configurons et intégrons selon vos besoins.', ask: 'Que devons-nous automatiser pour vous ?', cta: 'Automatiser mon activité' },
    ar: { n: '03 / Systems', h: 'أنظمة الأتمتة بالذكاء الاصطناعي', sub: 'أسس مفتوحة المصدر ومنصات قائمة نقيمها ونهيئها ونربطها وفق احتياجات نشاطك.', ask: 'ماذا يجب أن نؤتمت لك؟', cta: 'أتمتة عملي' },
  },
  agents: {
    en: { n: '04 / Agents', h: 'AI agents', sub: 'Agents that talk, search and act while your team sleeps.', ask: 'Which agent should work for your business?', cta: 'Build my agent' },
    fr: { n: '04 / Agents', h: 'Agents IA', sub: 'Des agents qui parlent, cherchent et agissent pendant que votre équipe dort.', ask: 'Quel agent doit travailler pour vous ?', cta: 'Créer mon agent' },
    ar: { n: '04 / الوكلاء', h: 'وكلاء الذكاء الاصطناعي', sub: 'وكلاء يتحدثون ويبحثون وينفذون بينما ينام فريقك.', ask: 'أي وكيل يجب أن يعمل لدى شركتك؟', cta: 'ابنِ وكيلي' },
  },
  built: { en: 'Upstream foundation', fr: 'Projet source', ar: 'المشروع الأصلي' },
};

const asset = (u?: string) => (u ? import.meta.env.BASE_URL + u : undefined);
const Flow = ({ steps, accent, id }: { steps: string[]; accent: string; id: string }) => {
  const n = steps.length, pts = steps.map((_, i) => [90 + i * (620 / (n - 1)), 230 + (i % 2 ? -60 : 60)]);
  const d = pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = pts[i - 1], m = (px + x) / 2; return `C${m} ${py} ${m} ${y} ${x} ${y}`; }).join(' ');
  return (
    <svg viewBox="0 0 800 460" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <defs><filter id={`g${id}`}><feGaussianBlur stdDeviation="4" /></filter></defs>
      <path d={d} fill="none" stroke={accent} strokeOpacity=".25" strokeWidth="2" strokeDasharray="4 8" />
      <path d={d} fill="none" stroke={accent} strokeWidth="2.5" pathLength={1} strokeDasharray="1" strokeDashoffset="1" style={{ animation: 'drawflow 2.2s .2s forwards ease-out' }} />
      {[0, 1, 2].map((k) => (<circle key={k} r="5" fill="#fff" style={{ filter: `drop-shadow(0 0 8px ${accent})` }}><animateMotion dur="5s" begin={`${k * 1.6}s`} repeatCount="indefinite" path={d} /></circle>))}
      {pts.map(([x, y], i) => (
        <g key={i} style={{ animation: `popnode .6s ${0.3 + i * 0.25}s both` }}>
          <circle cx={x} cy={y} r="20" fill={accent} opacity=".25" filter={`url(#g${id})`} />
          <circle cx={x} cy={y} r="13" fill="#0a0912" stroke={accent} strokeWidth="2.5" />
          <circle cx={x} cy={y} r="4.5" fill={i === n - 1 ? '#fff' : accent} />
          <text x={x} y={y + (i % 2 ? -30 : 38)} textAnchor="middle" fill="#e2e8f0" fontSize="15" fontFamily="ui-monospace,monospace" letterSpacing="1">{steps[i].toUpperCase()}</text>
        </g>))}
    </svg>
  );
};

export const AISystemsSection: React.FC<{ onOpenConsultation: () => void; lang?: Language }> = ({ onOpenConsultation, lang = 'en' }) => {
  const t = (T.automation as any)[lang] || T.automation.en, built = (T.built as any)[lang] || 'Built on';
  const list = AI_SYSTEMS, off = 0;
  const acc = (i: number) => ACCENTS[(i + off) % ACCENTS.length];
  const [active, setActive] = useState(0), [paused, setPaused] = useState(false);
  const [failedAssets, setFailedAssets] = useState<Record<string, boolean>>({});
  const reduce = useRef(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches).current;
  const DUR = 7000;
  useEffect(() => { if (paused || reduce) return; const id = setTimeout(() => setActive((a) => (a + 1) % list.length), DUR); return () => clearTimeout(id); }, [active, paused, reduce, list.length]);
  const rx = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 14); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10); };
  const s = list[active], accent = acc(active);
  const showVisual = Boolean(s.video || s.image) && !failedAssets[s.id];
  const markAssetFailed = () => setFailedAssets((current) => ({ ...current, [s.id]: true }));
  return (
    <section id="ai-systems" className="relative py-24 md:py-36 overflow-hidden border-b border-white/[0.08]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <style>{`@keyframes drawflow{to{stroke-dashoffset:0}}@keyframes popnode{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}svg g{transform-box:fill-box;transform-origin:center}`}</style>
      <motion.div className="absolute inset-0 pointer-events-none" animate={{ background: `radial-gradient(900px circle at 28% 50%, ${accent}33, transparent 62%)` }} transition={{ duration: 1.2 }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-14 md:mb-20">
          <p className="mono text-[11px] tracking-[0.35em] uppercase text-blue-300/80">{t.n}</p>
          <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02]">{t.h}</h2>
          <p className="mt-4 text-lg text-slate-400">{t.sub}</p>
        </div>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7" style={{ perspective: 1400 }} onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0); }}>
            <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
              <div className="absolute -inset-10 rounded-[2rem] opacity-35 transition-[background] duration-1000" style={{ background: `radial-gradient(closest-side, ${accent}, transparent)` }} />
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0a0912] shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)]">
                <div className="flex items-center gap-2 px-4 h-9 border-b border-white/10 bg-white/[0.03]" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: accent }} /><span className="mono text-[10px] tracking-widest text-slate-400 uppercase">{s.type}</span>
                </div>
                <div className="relative aspect-[16/10] bg-[#07060d]">
                  <div className="grid-floor opacity-40" />
                  <AnimatePresence mode="wait">
                    <motion.div key={s.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
                      {showVisual ? (
                        s.fit === 'cover' ? (
                          <img src={asset(s.image)} alt={s.name} loading="lazy" onError={markAssetFailed} className="absolute inset-0 w-full h-full object-cover object-top" />
                        ) : (
                          <>
                            {s.image && <img src={asset(s.image)} alt="" aria-hidden="true" onError={markAssetFailed} className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-40" />}
                            <div className="absolute inset-x-0 top-0 bottom-32 sm:bottom-36 p-4 sm:p-8">
                              {s.video
                                ? <video src={asset(s.video)} poster={asset(s.image)} autoPlay muted loop playsInline preload="metadata" onError={markAssetFailed} className="w-full h-full object-contain rounded-lg" />
                                : <img src={asset(s.image)} alt={s.name} loading="lazy" onError={markAssetFailed} className="w-full h-full object-contain rounded-lg shadow-2xl" />}
                            </div>
                          </>
                        )
                      ) : <Flow steps={s.flow} accent={accent} id={s.id} />}
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 bg-gradient-to-t from-[#06070b] via-[#06070b]/80 to-transparent pt-20">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20 text-slate-100 bg-black/30 backdrop-blur">{built} {s.sourceName}</span>
                          <span className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20 text-slate-200 bg-black/50 backdrop-blur">{s.license}</span>
                        </div>
                        <p className="text-slate-200 text-sm sm:text-base max-w-xl line-clamp-2" title={s.licenseNote}>{s.summary}</p>
                        <a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block mono text-[10px] tracking-widest uppercase text-slate-400 hover:text-white">{s.sourceName} ↗</a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
          <ul className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
            {list.map((q, i) => (
              <li key={q.id}>
                <button onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-current={i === active} className="group relative w-full flex items-center gap-4 py-3.5 text-start cursor-pointer">
                  <span className="mono text-xs tabular-nums" style={{ color: i === active ? acc(i) : '#64748b' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`flex-1 text-lg sm:text-2xl font-bold tracking-tight transition-all duration-500 ${i === active ? 'text-white translate-x-2 rtl:-translate-x-2' : 'text-slate-500 group-hover:text-slate-300'}`}>{q.name}</span>
                  <span className="mono text-[10px] tracking-widest uppercase text-slate-500">{q.type}</span>
                  {i === active && !reduce && !paused && <motion.span key={`${active}b`} className="absolute bottom-0 start-0 h-px" style={{ background: acc(i) }} initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: DUR / 1000, ease: 'linear' }} />}
                </button>
              </li>))}
          </ul>
        </div>
        <div className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/10 pt-10">
          <p className="text-2xl sm:text-3xl font-bold text-white max-w-md">{t.ask}</p>
          <button onClick={onOpenConsultation} className="rounded-full px-8 py-4 font-semibold text-white btn-primary cursor-pointer">{t.cta}</button>
        </div>
      </div>
    </section>
  );
};
