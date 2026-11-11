import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { LogoMark } from './Logo';
import { BRAND } from '../../brand';

/** Cinematic intro: logo draws itself, system "boots", wordmark reveals, screen splits open. */
export const Intro = ({ onDone }: { onDone: () => void }) => {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<'load' | 'exit'>('load');
  const finish = () => { sessionStorage.setItem('axoniq-intro', '1'); onDone(); };
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const t0 = performance.now(), D = 2800; let raf = 0;
    const tick = (now: number) => { const k = Math.min((now - t0) / D, 1); setN(Math.round(k * 100)); if (k < 1) raf = requestAnimationFrame(tick); else { setTimeout(() => setPhase('exit'), 650); setTimeout(finish, 650 + 1400); } };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.documentElement.style.overflow = ''; };
  }, []);
  const exit = phase === 'exit';
  const panel = (top: boolean) => (
    <motion.div className="absolute inset-x-0 bg-[#05040a]" style={{ [top ? 'top' : 'bottom']: 0, height: '50.2%' }}
      animate={{ y: exit ? (top ? '-101%' : '101%') : 0 }} transition={{ duration: 0.95, delay: 0.35, ease: [0.76, 0, 0.24, 1] }} />
  );
  return (
    <div className="fixed inset-0 z-[300] on-dark" role="status" aria-label="Loading">
      {panel(true)}{panel(false)}
      <motion.div className="absolute inset-0 flex flex-col items-center justify-center" animate={{ opacity: exit ? 0 : 1, scale: exit ? 1.25 : 1, filter: exit ? 'blur(12px)' : 'blur(0px)' }} transition={{ duration: 0.55 }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(600px circle at 50% 45%, rgba(124,58,237,.28), transparent 65%)' }} />
        <div className="grid-floor opacity-40" />
        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ duration: 2.8, ease: 'easeOut' }}><LogoMark size={132} draw /></motion.div>
        <div className="mt-9 flex" aria-label={BRAND.NAME}>
          {BRAND.NAME.split('').map((c, i) => (
            <motion.span key={i} className="text-4xl sm:text-5xl font-extrabold text-white" initial={{ opacity: 0, y: 30, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.32em' }} transition={{ delay: 1.5 + i * 0.09, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>{c}</motion.span>
          ))}
        </div>
        <motion.p className="mono mt-4 text-[11px] tracking-[0.35em] text-cyan-300/80 uppercase" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3 }}>{BRAND.TAGLINE}</motion.p>
        <div className="absolute bottom-12 inset-x-0 px-8 flex flex-col items-center gap-3">
          <div className="mono text-[10px] tracking-[0.3em] text-slate-400 uppercase flex gap-4"><span>{n < 100 ? 'Initializing systems' : 'System online'}</span><span className="text-white tabular-nums">{String(n).padStart(3, '0')}%</span></div>
          <div className="w-56 h-px bg-white/10 overflow-hidden"><div className="h-full bg-gradient-to-r from-violet-500 to-cyan-300" style={{ width: `${n}%` }} /></div>
        </div>
        <button onClick={finish} className="absolute top-6 end-6 mono text-[10px] tracking-[0.3em] uppercase text-slate-400 hover:text-white border border-white/15 rounded-full px-4 py-2 cursor-pointer">Skip</button>
      </motion.div>
      {exit && <motion.div className="absolute inset-x-0 top-1/2 h-px bg-cyan-300" style={{ boxShadow: '0 0 30px 6px rgba(34,211,238,.8)' }} initial={{ scaleX: 0, opacity: 1 }} animate={{ scaleX: 1, opacity: [1, 1, 0] }} transition={{ duration: 0.9 }} />}
    </div>
  );
};
