import { motion } from 'motion/react';
import { BRAND } from '../../brand';

/** AXONIQ mark: an "A" built like a neural graph: three vertex nodes, a synapse crossbar and a glowing core. */
export const LogoMark = ({ size = 36, draw = false, delay = 0 }: { size?: number; draw?: boolean; delay?: number }) => {
  const line = (d: string, i: number) => (
    <motion.path d={d} pathLength={1} fill="none" stroke="url(#lg)" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round"
      initial={draw ? { pathLength: 0, opacity: 0 } : false} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.1, delay: delay + i * 0.25, ease: 'easeInOut' }} />
  );
  const dot = (cx: number, cy: number, r: number, i: number, c = '#38bdf8') => (
    <motion.circle cx={cx} cy={cy} r={r} fill={c} initial={draw ? { scale: 0, opacity: 0 } : false} animate={{ scale: 1, opacity: 1 }}
      style={{ transformOrigin: `${cx}px ${cy}px` }} transition={{ delay: delay + 0.9 + i * 0.12, type: 'spring', stiffness: 260, damping: 14 }} />
  );
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${BRAND.NAME} logo`} style={{ overflow: 'visible', filter: 'drop-shadow(0 0 8px rgba(124,106,255,.55))' }}>
      <defs><linearGradient id="lg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#7c6aff" /><stop offset="1" stopColor="#38bdf8" /></linearGradient></defs>
      {line('M9 56 L32 8 L55 56', 0)}{line('M19 38 Q32 48 45 38', 1)}
      {dot(32, 8, 4.2, 0)}{dot(9, 56, 3.6, 1, '#60a5fa')}{dot(55, 56, 3.6, 2, '#60a5fa')}{dot(32, 43, 4.6, 3, '#ffffff')}
    </svg>
  );
};

export const Logo = ({ size = 36, tagline = BRAND.TAGLINE }: { size?: number; tagline?: string }) => (
  <span className="inline-flex items-center gap-3">
    <LogoMark size={size} />
    <span className="flex flex-col leading-none">
      <span className="font-semibold tracking-[0.16em] text-white" style={{ fontSize: size * 0.48 }}>{BRAND.NAME}</span>
      {tagline && <span className="mono uppercase tracking-[0.28em] text-blue-300/80 mt-1" style={{ fontSize: Math.max(8, size * 0.24) }}>{tagline}</span>}
    </span>
  </span>
);
