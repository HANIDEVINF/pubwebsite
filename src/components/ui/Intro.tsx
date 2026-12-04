import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { LogoMark } from './Logo';
import { BRAND } from '../../brand';

/** Short, light intro: only transform/opacity animations, counter updated without re-rendering. */
export const Intro = ({ onDone, onReveal }: { onDone: () => void; onReveal: () => void }) => {
  const [exit, setExit] = useState(false);
  const pct = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const finish = () => { sessionStorage.setItem('dzynapse-intro', '1'); onDone(); };
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const t0 = performance.now(), D = 1700; let raf = 0, last = -1;
    const timers: number[] = [];
    const tick = (now: number) => {
      const k = Math.min((now - t0) / D, 1), v = Math.round(k * 100);
      if (v !== last) { last = v; if (pct.current) pct.current.textContent = String(v).padStart(3, '0') + '%'; if (bar.current) bar.current.style.transform = `scaleX(${k})`; }
      if (k < 1) raf = requestAnimationFrame(tick);
      else { timers.push(window.setTimeout(() => { setExit(true); onReveal(); }, 250), window.setTimeout(finish, 250 + 1000)); }
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); document.documentElement.style.overflow = ''; };
  }, []);
  const skip = () => { onReveal(); finish(); };
  const panel = (top: boolean) => (
    <motion.div className="absolute inset-x-0 bg-[#06070b] will-change-transform" style={{ [top ? 'top' : 'bottom']: 0, height: '50.2%' }}
      animate={{ y: exit ? (top ? '-101%' : '101%') : 0 }} transition={{ duration: 0.7, delay: 0.3, ease: [0.76, 0, 0.24, 1] }} />
  );
  return (
    <div className="fixed inset-0 z-[300]" role="status" aria-label="Loading">
      {panel(true)}{panel(false)}
      <motion.div className="absolute inset-0 flex flex-col items-center justify-center" animate={{ opacity: exit ? 0 : 1 }} transition={{ duration: 0.4 }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(600px circle at 50% 45%, rgba(124,106,255,.28), transparent 65%)' }} />
        <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}><LogoMark size={120} draw /></motion.div>
        <motion.div className="mt-8 text-4xl sm:text-5xl font-semibold text-white tracking-[0.3em] ps-[0.3em]" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>{BRAND.NAME}</motion.div>
        <motion.p className="mono mt-4 text-[11px] tracking-[0.35em] text-blue-300/80 uppercase" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>{BRAND.TAGLINE}</motion.p>
        <div className="absolute bottom-12 inset-x-0 px-8 flex flex-col items-center gap-3">
          <span ref={pct} className="mono text-[10px] tracking-[0.3em] text-slate-400 tabular-nums">000%</span>
          <div className="w-56 h-px bg-white/10 overflow-hidden"><div ref={bar} className="h-full w-full origin-left bg-gradient-to-r from-blue-500 to-cyan-300" style={{ transform: 'scaleX(0)' }} /></div>
        </div>
        <button onClick={skip} className="absolute top-6 end-6 mono text-[10px] tracking-[0.3em] uppercase text-slate-400 hover:text-white border border-white/15 rounded-full px-4 py-2 cursor-pointer">Skip</button>
      </motion.div>
    </div>
  );
};
