import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
export const ThemeToggle = ({ className = '' }: { className?: string }) => {
  const [theme, toggle] = useTheme();
  return (
    <button onClick={toggle} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} title={theme === 'light' ? 'Dark mode' : 'Light mode'}
      className={`items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer ${className || 'inline-flex'}`}>
      {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </button>
  );
};
