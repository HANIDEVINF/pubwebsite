import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage, LANGUAGE_OPTIONS } from '../context/LanguageContext';
import { Language } from '../types';

interface GlobalSwitcherProps {
  className?: string;
}

export const GlobalSwitcher: React.FC<GlobalSwitcherProps> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOption = LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Select language"
        className={`flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 select-none whitespace-nowrap shrink-0 ${
          isOpen
            ? 'bg-violet-950/60 border-violet-500/60 text-white shadow-lg shadow-violet-950/40'
            : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border-white/[0.1] hover:border-white/[0.2]'
        }`}
      >
        <Globe className={`w-3.5 h-3.5 transition-colors ${isOpen ? 'text-violet-400' : 'text-slate-400 group-hover:text-violet-400'}`} />
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-200">
          {currentOption.shortLabel}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-violet-400' : ''}`}
        />
      </button>

      {/* Floating Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-52 rounded-xl bg-[#0c0a17]/95 backdrop-blur-xl border border-white/[0.12] shadow-2xl shadow-black/80 py-1.5 z-50 overflow-hidden"
          >
            <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-400 border-b border-white/[0.06] flex items-center justify-between">
              <span>{language === 'ar' ? 'اختر اللغة' : language === 'fr' ? 'Choisir la langue' : 'Select language'}</span>
              <span className="text-violet-400 font-semibold">{currentOption.code.toUpperCase()}</span>
            </div>

            <div className="py-1">
              {LANGUAGE_OPTIONS.map((opt) => {
                const isSelected = opt.code === language;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => handleSelect(opt.code)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-colors group ${
                      isSelected
                        ? 'bg-violet-600/15 text-white font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm select-none" role="img" aria-label={opt.name}>
                        {opt.flag}
                      </span>
                      <div className="flex flex-col text-left rtl:text-right">
                        <span className="font-medium tracking-tight text-slate-100 group-hover:text-white">
                          {opt.nativeName}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {opt.name}
                        </span>
                      </div>
                    </div>

                    {isSelected ? (
                      <div className="w-5 h-5 rounded-full bg-violet-600/30 flex items-center justify-center text-violet-400">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest group-hover:text-slate-400">
                        {opt.shortLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
