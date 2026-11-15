import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT, intl } from '../../brand';
import { Language } from '../../types';

/** Phone-only bottom bar: one clear action, appears after the hero, hides once the contact section is visible. */
export const StickyCTA = ({ onClick, lang = 'en' }: { onClick: () => void; lang?: Language }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => { const c = document.getElementById('contact'); const nearContact = c ? c.getBoundingClientRect().top < innerHeight * 0.8 : false; setShow(scrollY > innerHeight * 0.7 && !nearContact); };
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, []);
  const label = lang === 'ar' ? 'احجز عرضاً' : lang === 'fr' ? 'Réserver une démo' : 'Book a demo';
  return (
    <div className={`sm:hidden fixed inset-x-0 bottom-0 z-40 p-3 transition-transform duration-500 ${show ? 'translate-y-0' : 'translate-y-full'}`} style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
      <div className="flex gap-2 rounded-full border border-white/15 bg-[#06070b]/85 backdrop-blur-xl p-1.5 shadow-[0_10px_40px_rgba(0,0,0,.4)]">
        <button onClick={onClick} className="flex-1 rounded-full py-3.5 font-semibold text-white btn-primary">{label}</button>
        <a href={`https://wa.me/${intl(CONTACT.dev.phone)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex items-center justify-center w-12 rounded-full bg-emerald-500 text-white"><MessageCircle className="w-5 h-5" /></a>
      </div>
    </div>
  );
};
