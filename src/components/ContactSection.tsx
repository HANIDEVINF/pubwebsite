import React from 'react';
import { ArrowRight, ArrowUpRight, Check, Mail, MessageCircle, Phone } from 'lucide-react';
import { Spot } from './ui/Spot';
import { CONTACT, intl, prettyPhone } from '../brand';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const H: Record<string, L3> = {
  n: { en: '09 / Contact', fr: '09 / Contact', ar: '09 / تواصل' },
  h: { en: 'Ready to see it working?', fr: 'Prêt à le voir fonctionner ?', ar: 'جاهز لتراه يعمل؟' },
  s: { en: 'Book a 30-minute call. We look at how your business runs, then build a demo of your system.', fr: 'Réservez un appel de 30 minutes. Nous étudions votre activité, puis construisons une démo de votre système.', ar: 'احجز مكالمة من 30 دقيقة. ندرس طريقة عمل شركتك ثم نبني عرضاً لنظامك.' },
  est: { en: 'Get a price estimate', fr: 'Obtenir une estimation', ar: 'احصل على تقدير للتكلفة' },
  cta: { en: 'Book your 30-minute call', fr: 'Réserver mon appel de 30 min', ar: 'احجز مكالمتك (30 دقيقة)' },
  wa: { en: 'WhatsApp', fr: 'WhatsApp', ar: 'واتساب' },
  legal: { en: 'Registered auto-entrepreneur (ANAE) · Law 18-07', fr: 'Auto-entrepreneur déclaré (ANAE) · Loi 18-07', ar: 'مقاول ذاتي مسجَّل (ANAE) · القانون 18-07' },
};
const PTS: L3[] = [
  { en: 'Find where the time goes', fr: 'Trouver où part votre temps', ar: 'اكتشف أين يذهب وقتك' },
  { en: 'See a demo of your own system', fr: 'Voir une démo de votre système', ar: 'شاهد عرضاً لنظامك' },
  { en: 'Start with one team first', fr: 'Commencer par une seule équipe', ar: 'ابدأ بفريق واحد أولاً' },
];
const PEOPLE: { role: L3; sub: L3; c: { email: string; phone: string }; color: string }[] = [
  { role: { en: 'Marketing & Partnerships', fr: 'Marketing & Partenariats', ar: 'التسويق والشراكات' }, sub: { en: 'Quotes, offers and collaborations', fr: 'Devis, offres et collaborations', ar: 'عروض الأسعار والتعاون' }, c: CONTACT.marketing, color: '96,165,250' },
  { role: { en: 'Development & Technical', fr: 'Développement & Technique', ar: 'التطوير والجانب التقني' }, sub: { en: 'Architecture, systems and support', fr: 'Architecture, systèmes et support', ar: 'البنية والأنظمة والدعم' }, c: CONTACT.dev, color: '52,211,153' },
];

export const ContactSection: React.FC<{ onOpenConsultation: () => void; onOpenEstimator?: () => void; lang?: Language }> = ({ onOpenConsultation, onOpenEstimator, lang = 'en' }) => {
  const t = (o: L3) => o[lang] || o.en;
  return (
    <section id="contact" className="relative py-24 md:py-36 overflow-hidden border-t border-white/[0.08]">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(900px circle at 20% 0%, rgba(124,106,255,.22), transparent 65%)' }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-6 lg:sticky lg:top-32">
          <p className="eyebrow">{t(H.n)}</p>
          <h2 className="mt-5 text-5xl sm:text-7xl font-semibold tracking-tight leading-[1] text-white">{t(H.h)}</h2>
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-xl">{t(H.s)}</p>
          <ul className="mt-8 space-y-3">
            {PTS.map((p) => (
              <li key={p.en} className="flex items-center gap-3 text-[15px] text-slate-200"><span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#7c6aff]/20 text-blue-300"><Check className="w-3 h-3" /></span>{t(p)}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <button onClick={onOpenConsultation} className="btn-primary inline-flex items-center gap-2 rounded-full px-9 py-4 cursor-pointer">{t(H.cta)}<ArrowRight className="w-4 h-4 rtl:rotate-180" /></button>
            {onOpenEstimator && <button onClick={onOpenEstimator} className="glass inline-flex items-center rounded-full px-9 py-4 font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer">{t(H.est)}</button>}
          </div>
          <p className="mono mt-10 text-[11px] tracking-[0.2em] uppercase text-slate-500">{t(H.legal)}</p>
        </div>
        <div className="lg:col-span-6 grid gap-5">
          {PEOPLE.map((p) => (
            <Spot key={p.color} color={p.color}>
              <div className="p-7 sm:p-9">
                <p className="mono text-[11px] tracking-[0.25em] uppercase" style={{ color: `rgb(${p.color})` }}>{t(p.sub)}</p>
                <h3 className="mt-3 text-2xl sm:text-3xl font-semibold text-white">{t(p.role)}</h3>
                <a href={`mailto:${p.c.email}`} className="mt-7 flex items-center gap-3 text-lg text-slate-200 hover:text-white break-all"><Mail className="w-5 h-5 shrink-0 text-slate-400" />{p.c.email}</a>
                <a href={`tel:+${intl(p.c.phone)}`} className="mt-4 flex items-center gap-3 text-lg text-slate-200 hover:text-white" dir="ltr"><Phone className="w-5 h-5 shrink-0 text-slate-400" />{prettyPhone(p.c.phone)}</a>
                <a href={`https://wa.me/${intl(p.c.phone)}`} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"><MessageCircle className="w-4 h-4" />{t(H.wa)}<ArrowUpRight className="w-4 h-4" /></a>
              </div>
            </Spot>
          ))}
        </div>
      </div>
    </section>
  );
};
