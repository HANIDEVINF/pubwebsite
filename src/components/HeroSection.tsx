import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

interface Props {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  lang?: Language;
}

const T = {
  en: { tag: 'AI automation / agents / web & mobile systems', l1: 'We build', l2: 'intelligent systems', l3: 'for businesses.', sub: 'AI agents, automation, web and mobile applications engineered to turn repetitive operations into intelligent workflows.', cta: 'Build My System', cta2: 'Explore Our Systems', live: 'Live projects', own: '100% code ownership' },
  fr: { tag: "Ingénierie IA pour entreprises", l1: 'Nous construisons', l2: 'des systèmes intelligents', l3: 'pour les entreprises.', sub: 'Systèmes de deep learning, plateformes web et automatisation, livrés avec le code source complet.', cta: 'Construire mon système', cta2: 'Explorer nos systèmes', live: 'Projets en ligne', own: 'Propriété totale du code' },
  ar: { tag: 'هندسة الذكاء الاصطناعي للأعمال', l1: 'نبني', l2: 'أنظمة ذكية', l3: 'للشركات.', sub: 'أنظمة تعلم عميق ومنصات ويب وأتمتة، تُسلَّم مع الشيفرة المصدرية كاملة.', cta: 'ابنِ نظامي', cta2: 'اكتشف أنظمتنا', live: 'مشاريع منشورة', own: 'ملكية كاملة للشيفرة' },
};
const PROJECTS = [
  ['Tadjmeel Clinica', 'https://hanidevinf.github.io/clinicatajmeel/'],
  ['Enterprise DZD ERP', 'https://hanidevinf.github.io/ecom-dashboard/'],
  ['ALLURE HOMME', 'https://hanidevinf.github.io/allure/'],
];
const STACK = ['PyTorch', 'Transformers', 'React', 'Flask', 'MongoDB', 'Raspberry Pi', 'Docker', 'TypeScript', 'FastAPI', 'WhatsApp API'];

export const HeroSection: React.FC<Props> = ({ onOpenConsultation, onOpenEstimator, lang = 'en' }) => {
  const t = T[lang] || T.en;
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 }), sy = useSpring(my, { stiffness: 60, damping: 20 });
  const glow = useTransform([sx, sy], ([x, y]: number[]) => `radial-gradient(520px circle at ${x * 100}% ${y * 100}%, rgba(34,211,238,.16), transparent 60%)`);
  const word = (s: string, d: number) => s.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom pb-2">
      <motion.span className="inline-block" initial={{ y: '110%', rotate: 4 }} animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.9, delay: d + i * 0.08, ease: [0.16, 1, 0.3, 1] }}>{w}&nbsp;</motion.span>
    </span>
  ));
  return (
    <section ref={ref} id="home" className="relative min-h-[100svh] flex items-center overflow-hidden bg-transparent border-b border-white/10"
      onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }}>
      <div className="grid-floor opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#05040a]/85 via-[#05040a]/30 to-transparent pointer-events-none" />
      <motion.div className="absolute inset-0 pointer-events-none" style={{ background: glow }} />
      <div className="noise" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-40 w-full">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />{t.tag}
        </motion.div>
        <h1 className="mt-7 text-[clamp(2.4rem,min(6.4vw,10.5vh),6.2rem)] font-extrabold uppercase tracking-tight leading-[1.04] text-white max-w-6xl">
          <span className="block">{word(t.l1, 0.2)}</span>
          <span className="block shine-text">{word(t.l2, 0.5)}</span>
          <span className="block">{word(t.l3, 0.8)}</span>
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-8 max-w-xl text-lg text-slate-300 leading-relaxed">{t.sub}</motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4">
          <button onClick={onOpenConsultation} className="group px-7 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 shadow-[0_0_40px_rgba(124,58,237,.45)] hover:shadow-[0_0_60px_rgba(34,211,238,.55)] transition-shadow flex items-center gap-2 cursor-pointer">
            {t.cta}<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          </button>
          <a href="#ai-systems" className="glass px-7 py-4 rounded-2xl font-semibold text-white hover:bg-white/10 transition-colors">{t.cta2}</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }} className="mt-12 flex flex-wrap items-center gap-3 text-sm">
          <span className="text-slate-400">{t.live}</span>
          {PROJECTS.map(([n, u]) => (
            <a key={n} href={u} target="_blank" rel="noopener noreferrer" className="glass rounded-full px-4 py-1.5 text-slate-100 hover:border-cyan-400/60 transition-colors inline-flex items-center gap-1">
              {n}<ArrowUpRight className="w-3.5 h-3.5" /></a>
          ))}
          <span className="inline-flex items-center gap-1.5 text-emerald-300 ms-2"><ShieldCheck className="w-4 h-4" />{t.own}</span>
        </motion.div>
      </div>
      <div className="absolute bottom-20 end-8 hidden md:flex flex-col items-center gap-3 mono text-[10px] tracking-[.3em] text-slate-400" style={{writingMode:'vertical-rl'}}>SCROLL TO EXPLORE<span className="block w-px h-14 bg-gradient-to-b from-cyan-300 to-transparent" style={{animation:'scrollline 2.4s ease-in-out infinite'}} /></div>
      <div className="absolute bottom-0 inset-x-0 border-t border-white/10 bg-black/40 backdrop-blur py-4 overflow-hidden" aria-hidden="true">
        <div className="marquee text-slate-400 text-sm">
          {[...STACK, ...STACK].map((s, i) => <span key={i} className="mx-8 whitespace-nowrap">{s}</span>)}
        </div>
      </div>
    </section>
  );
};
