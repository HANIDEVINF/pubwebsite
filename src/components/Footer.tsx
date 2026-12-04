import { Logo } from './ui/Logo';
import React from 'react';
import { ArrowRight, ArrowUp, ExternalLink, Lock } from 'lucide-react';
import { FooterFAQ } from './FooterFAQ';
import { Language } from '../types';
import { CONTACT, SHOW_LIVE_LINKS } from '../brand';

interface FooterProps {
  onOpenConsultation: () => void;
  lang?: Language;
}

type L3 = { en: string; fr: string; ar: string };
const W: Record<string, L3> = {
  cta1: { en: 'See it working.', fr: 'Voyez-le fonctionner.', ar: 'شاهده يعمل.' },
  cta2: { en: 'Start with a 30-minute call.', fr: 'Commencez par un appel de 30 minutes.', ar: 'ابدأ بمكالمة من 30 دقيقة.' },
  btn: { en: 'Book a demo', fr: 'Réserver une démo', ar: 'احجز عرضاً' },
  about: { en: 'Engineering high-performance web platforms, multi-role desktop software and autonomous AI automation systems.', fr: 'Conception de plateformes web haute performance, logiciels multi-rôles et systèmes d’automatisation IA.', ar: 'هندسة منصات ويب عالية الأداء وبرمجيات متعددة الأدوار وأنظمة أتمتة بالذكاء الاصطناعي.' },
  work: { en: 'Selected work', fr: 'Réalisations', ar: 'أعمال مختارة' },
  priv: { en: 'Demos available privately on request', fr: 'Démos disponibles en privé sur demande', ar: 'العروض متاحة بشكل خاص عند الطلب' },
  cap: { en: 'Capabilities', fr: 'Prestations', ar: 'الخدمات' },
  co: { en: 'Contact', fr: 'Contact', ar: 'تواصل' },
  top: { en: 'Back to top', fr: 'Haut de page', ar: 'العودة للأعلى' },
  ip: { en: 'Intellectual property transferred to the client on delivery.', fr: 'Propriété intellectuelle transférée au client à la livraison.', ar: 'تنتقل الملكية الفكرية بالكامل للعميل عند التسليم.' },
};
const WORK: [string, string, string][] = [
  ['Tadjmeel Clinica', 'https://tadjmeel-clinica.vercel.app/', 'tadjmeel'],
  ['Enterprise ERP & POS', 'https://ecom-dashboard-pink-rho.vercel.app/', 'erp'],
  ['ALLURE HOMME', 'https://allure-store-rust.vercel.app/', 'allure'],
  ['GK STORE', 'https://gk-store-nu.vercel.app/', 'gk'],
  ['Educational Platform', 'https://educational-platform-six-dusky.vercel.app/', 'edu'],
  ['Medical Platform', 'https://medical-platform-self.vercel.app/', 'med'],
  ['MAISON ORÉA', 'https://food-website-three-mu.vercel.app/', 'orea'],
  ['MAISON VÉRAULT', 'https://glasses-livid-sigma.vercel.app/', 'verault'],
];
const CAPS: [L3, string][] = [
  [{ en: 'Bespoke web platforms', fr: 'Plateformes web sur-mesure', ar: 'منصات ويب مخصصة' }, '#ai-systems'],
  [{ en: 'Electron desktop software', fr: 'Logiciels bureau Electron', ar: 'برمجيات مكتبية Electron' }, '#portfolio'],
  [{ en: 'DZD ERP & POS', fr: 'ERP DZD & POS', ar: 'نظام ERP ونقاط بيع' }, '#portfolio'],
  [{ en: 'AI WhatsApp ordering bots', fr: 'Bots WhatsApp autonomes', ar: 'روبوتات طلب واتساب ذكية' }, '#ai-systems'],
  [{ en: 'Enterprise AI FAQ', fr: 'FAQ déploiements IA', ar: 'الأسئلة الشائعة' }, '#faq'],
];

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation, lang = 'en' }) => {
  const t = (o: L3) => o[lang] || o.en;
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const head = 'font-semibold text-white text-[13px] mb-4';
  const link = 'text-slate-400 hover:text-white transition-colors';

  return (
    <footer id="faq" className="relative border-t border-white/[0.08] text-slate-400 text-sm overflow-hidden">
      {/* Closing CTA */}
      <div className="relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(124,106,255,.28), transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32 text-center">
          <h2 className="text-5xl sm:text-7xl font-semibold tracking-tight text-white">{t(W.cta1)}<br /><span className="shine-text">{t(W.cta2)}</span></h2>
          <button onClick={onOpenConsultation} className="btn-primary mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 cursor-pointer">{t(W.btn)}<ArrowRight className="w-4 h-4 rtl:rotate-180" /></button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-12">
        <FooterFAQ onOpenConsultation={onOpenConsultation} lang={lang} />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-12 border-t border-white/[0.07]">
          <div className="md:col-span-5 space-y-5">
            <Logo size={34} tagline="" />
            <p className="max-w-sm leading-relaxed">{t(W.about)}</p>
          </div>

          <div className="md:col-span-3">
            <div className={head}>{t(W.work)}</div>
            <ul className="space-y-2.5">
              {WORK.map(([name, url]) => (
                <li key={url}>
                  {SHOW_LIVE_LINKS ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className={`${link} flex items-center justify-between group`}><span>{name}</span><ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" /></a>
                  ) : (
                    <a href="#portfolio" className={link}>{name}</a>
                  )}
                </li>
              ))}
            </ul>
            {!SHOW_LIVE_LINKS && <p className="mt-4 inline-flex items-center gap-2 text-[11.5px] text-slate-500"><Lock className="w-3 h-3" />{t(W.priv)}</p>}
          </div>

          <div className="md:col-span-2">
            <div className={head}>{t(W.cap)}</div>
            <ul className="space-y-2.5">{CAPS.map(([l, h]) => <li key={t(l)}><a href={h} className={link}>{t(l)}</a></li>)}</ul>
          </div>

          <div className="md:col-span-2">
            <div className={head}>{t(W.co)}</div>
            <ul className="space-y-2.5 break-all">
              <li><a href={`mailto:${CONTACT.dev.email}`} className={link}>{CONTACT.dev.email}</a></li>
              <li><a href="#contact" className={link}>{t(W.btn)}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4 text-[12px] text-slate-500">
          <div>© {new Date().getFullYear()} DZYNAPSE. All rights reserved. {t(W.ip)}</div>
          <button onClick={scrollToTop} className="flex items-center gap-1.5 hover:text-slate-200 transition-colors cursor-pointer"><span>{t(W.top)}</span><ArrowUp className="w-3.5 h-3.5" /></button>
        </div>
      </div>
    </footer>
  );
};
