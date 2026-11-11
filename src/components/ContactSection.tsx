import React from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { Spot } from './ui/Spot';
import { CONTACT, intl, prettyPhone } from '../brand';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const H: Record<string, L3> = {
  n: { en: '08 / Contact', fr: '08 / Contact', ar: '08 / تواصل' },
  h: { en: 'Let’s build your system.', fr: 'Construisons votre système.', ar: 'لنبنِ نظامكم.' },
  s: { en: 'Tell us what to build or automate. A real person answers fast.', fr: 'Dites-nous ce que vous voulez créer ou automatiser. Une vraie personne répond vite.', ar: 'أخبرونا بما تريدون بناءه أو أتمتته. يردّ عليكم شخص حقيقي بسرعة.' },
  cta: { en: 'Start a project', fr: 'Démarrer un projet', ar: 'ابدأ مشروعاً' },
  wa: { en: 'WhatsApp', fr: 'WhatsApp', ar: 'واتساب' },
  legal: { en: 'Registered auto-entrepreneur (ANAE) · Law 18-07', fr: 'Auto-entrepreneur déclaré (ANAE) · Loi 18-07', ar: 'مقاول ذاتي مسجَّل (ANAE) · القانون 18-07' },
};
const PEOPLE: { role: L3; sub: L3; c: { email: string; phone: string }; color: string }[] = [
  { role: { en: 'Marketing & Partnerships', fr: 'Marketing & Partenariats', ar: 'التسويق والشراكات' }, sub: { en: 'Quotes, offers and collaborations', fr: 'Devis, offres et collaborations', ar: 'عروض الأسعار والتعاون' }, c: CONTACT.marketing, color: '244,114,182' },
  { role: { en: 'Development & Technical', fr: 'Développement & Technique', ar: 'التطوير والجانب التقني' }, sub: { en: 'Architecture, systems and support', fr: 'Architecture, systèmes et support', ar: 'البنية والأنظمة والدعم' }, c: CONTACT.dev, color: '34,211,238' },
];

export const ContactSection: React.FC<{ onOpenConsultation: () => void; lang?: Language }> = ({ onOpenConsultation, lang = 'en' }) => {
  const t = (o: L3) => o[lang] || o.en;
  return (
    <section id="contact" className="relative py-24 md:py-40 overflow-hidden border-t border-white/[0.08]">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(900px circle at 50% 0%, rgba(124,58,237,.28), transparent 65%)' }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <p className="mono text-[11px] tracking-[0.35em] uppercase text-cyan-300/80">{t(H.n)}</p>
        <h2 className="mt-4 text-5xl sm:text-8xl font-extrabold tracking-tight uppercase leading-[1] text-white max-w-5xl">{t(H.h)}</h2>
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl">{t(H.s)}</p>
        <button onClick={onOpenConsultation} className="mt-10 rounded-full px-9 py-4 font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 shadow-[0_0_50px_rgba(124,58,237,.5)] hover:shadow-[0_0_70px_rgba(34,211,238,.55)] transition-shadow cursor-pointer">{t(H.cta)}</button>
        <div className="mt-16 grid md:grid-cols-2 gap-5">
          {PEOPLE.map((p) => (
            <Spot key={p.color} color={p.color}>
              <div className="p-7 sm:p-10">
                <p className="mono text-[11px] tracking-[0.3em] uppercase" style={{ color: `rgb(${p.color})` }}>{t(p.sub)}</p>
                <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-white">{t(p.role)}</h3>
                <a href={`mailto:${p.c.email}`} className="mt-8 flex items-center gap-3 text-lg text-slate-200 hover:text-white break-all"><Mail className="w-5 h-5 shrink-0" />{p.c.email}</a>
                <a href={`tel:+${intl(p.c.phone)}`} className="mt-4 flex items-center gap-3 text-lg text-slate-200 hover:text-white" dir="ltr"><Phone className="w-5 h-5 shrink-0" />{prettyPhone(p.c.phone)}</a>
                <a href={`https://wa.me/${intl(p.c.phone)}`} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"><MessageCircle className="w-4 h-4" />{t(H.wa)}<ArrowUpRight className="w-4 h-4" /></a>
              </div>
            </Spot>
          ))}
        </div>
        <p className="mono mt-10 text-[11px] tracking-[0.25em] uppercase text-slate-500">{t(H.legal)}</p>
      </div>
    </section>
  );
};
