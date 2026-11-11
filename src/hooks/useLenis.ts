import { useEffect } from 'react';
import Lenis from 'lenis';
export const useLenis = () => useEffect(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const l = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true, autoRaf: true });
  return () => l.destroy();
}, []);
