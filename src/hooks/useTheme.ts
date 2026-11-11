import { useEffect, useState } from 'react';
export type Theme = 'light' | 'dark';
const KEY = 'axoniq-theme';
export const getTheme = (): Theme => (document.documentElement.classList.contains('light') ? 'light' : 'dark');
export const applyTheme = (t: Theme) => {
  document.documentElement.classList.toggle('light', t === 'light');
  try { localStorage.setItem(KEY, t); } catch { /* storage unavailable */ }
  window.dispatchEvent(new Event('axoniq-theme'));
};
export const useTheme = () => {
  const [t, setT] = useState<Theme>(getTheme);
  useEffect(() => { const f = () => setT(getTheme()); window.addEventListener('axoniq-theme', f); return () => window.removeEventListener('axoniq-theme', f); }, []);
  return [t, () => applyTheme(getTheme() === 'light' ? 'dark' : 'light')] as const;
};
