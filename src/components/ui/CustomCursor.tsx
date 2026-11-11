import { useEffect, useRef } from 'react';

/** Desktop-only cursor: dot + ring that grows and shows a label over interactive elements. */
export const CustomCursor = () => {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null), label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0, active = false, shown = false;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; rx = x; ry = y; dot.current!.style.opacity = '1'; ring.current!.style.opacity = '1'; }
      const el = (e.target as HTMLElement).closest('a,button,[role=button],input,textarea,select') as HTMLElement | null;
      active = !!el; label.current!.textContent = !el ? '' : el.tagName === 'A' ? 'VIEW' : el.tagName === 'BUTTON' ? 'OPEN' : '';
    };
    const tick = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      dot.current!.style.transform = `translate(${x}px,${y}px)`;
      ring.current!.style.transform = `translate(${rx}px,${ry}px) scale(${active ? 2.6 : 1})`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener('mousemove', move); raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', move); document.documentElement.classList.remove('has-cursor'); };
  }, []);
  return (<div aria-hidden="true" className="hidden [@media(pointer:fine)]:block">
    <div ref={dot} style={{ opacity: 0 }} className="fixed top-0 left-0 z-[200] w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-white pointer-events-none mix-blend-difference" />
    <div ref={ring} style={{ opacity: 0 }} className="fixed top-0 left-0 z-[199] w-10 h-10 -ml-5 -mt-5 rounded-full border border-cyan-300/60 pointer-events-none transition-[background] flex items-center justify-center">
      <span ref={label} className="text-[5px] font-mono tracking-widest text-white" /></div></div>);
};
