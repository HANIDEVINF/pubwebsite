import React from 'react';
/** Card with a cursor-following spotlight and a gradient hairline border. */
export const Spot: React.FC<{ className?: string; color?: string; children: React.ReactNode }> = ({ className = '', color = '124,58,237', children }) => (
  <div className={`relative rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden group ${className}`}
    onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`); }}>
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(420px circle at var(--x,50%) var(--y,50%), rgba(${color},.22), transparent 60%)` }} />
    <div className="relative h-full">{children}</div>
  </div>
);
