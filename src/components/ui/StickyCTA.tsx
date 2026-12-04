import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT, intl } from '../../brand';
import { Language } from '../../types';

/** Phone: bottom bar with one clear action. Desktop: small floating WhatsApp button. Both appear after the hero and hide near the contact section. */
export const StickyCTA = ({ onClick, lang = 'en' }: { onClick: () => void; lang?: Language }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => { const c = document.getElementById('contact'); const nearContact = c ? c.getBoundingClientRect().top < innerHeight * 0.8 : false; setShow(scrollY > innerHeight * 0.7 && !nearContact); };
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, []);
  const label = lang === 'ar' ? 'ابدأ مشروعاً' : lang === 'fr' ? 'Démarrer un projet' : 'Start a project';
  const wa = `https://wa.me/${intl(CONTACT.dev.phone)}`;
  return (
    <>
      <div className={`sm:hidden fixed inset-x-0 bottom-0 z-40 p-3 transition-transform duration-500 ${show ? 'translate-y-0' : 'translate-y-full'}`} style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <div className="flex gap-2 rounded-full border border-white/15 bg-[#05040a]/85 backdrop-blur-xl p-1.5 on-dark shadow-[0_10px_40px_rgba(0,0,0,.4)]">
          <button onClick={onClick} className="flex-1 rounded-full py-3.5 font-semibold text-white bg-gradient-to-r from-blue-600 to-emerald-500">{label}</button>
          <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex items-center justify-center w-12 rounded-full bg-emerald-500 text-white"><MessageCircle className="w-5 h-5" /></a>
        </div>
      </div>
      <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" tabIndex={show ? 0 : -1}
        className={`hidden sm:flex on-dark fixed bottom-6 end-6 z-40 items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(16,185,129,.45)] transition-all duration-500 hover:scale-105 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <MessageCircle className="w-5 h-5" />WhatsApp
      </a>
    </>
  );
};
