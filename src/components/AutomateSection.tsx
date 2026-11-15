import React from 'react';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const L = (en: string, fr: string, ar: string): L3 => ({ en, fr, ar });
const ROW1: L3[] = [L('WhatsApp and web chat replies', 'Réponses WhatsApp et chat web', 'الرد على واتساب ودردشة الموقع'), L('Appointment booking', 'Prise de rendez-vous', 'حجز المواعيد'), L('Order tracking', 'Suivi des commandes', 'تتبع الطلبات'), L('Answering calls', 'Réponse aux appels', 'الرد على المكالمات'), L('Follow-ups and reminders', 'Relances et rappels', 'المتابعة والتذكيرات'), L('Quotes and proposals', 'Devis et propositions', 'عروض الأسعار')];
const ROW2: L3[] = [L('Reading invoices and documents', 'Lecture de factures et documents', 'قراءة الفواتير والمستندات'), L('Stock alerts', 'Alertes de stock', 'تنبيهات المخزون'), L('ERP and CRM sync', 'Synchronisation ERP et CRM', 'ربط أنظمة ERP وCRM'), L('Reports and summaries', 'Rapports et synthèses', 'التقارير والملخصات'), L('Customer records', 'Fiches clients', 'سجلات العملاء'), L('Team notifications', 'Notifications d’équipe', 'إشعارات الفريق')];
const H = {
  n: L('01 / Automation', '01 / Automatisation', '01 / الأتمتة'),
  h: L('Where does your time go?', 'Où part votre temps ?', 'أين يذهب وقتكم؟'),
  s: L('Most businesses lose hours every week to the same repetitive tasks. We build systems that take them over. You don’t need to be technical.', 'La plupart des entreprises perdent des heures chaque semaine sur les mêmes tâches répétitives. Nous créons des systèmes qui les prennent en charge. Aucune compétence technique requise.', 'تفقد معظم الشركات ساعات كل أسبوع في المهام المتكررة نفسها. نبني أنظمة تتولاها عنكم. لا تحتاجون إلى خبرة تقنية.'),
};
const Row = ({ items, lang, rev }: { items: L3[]; lang: Language; rev?: boolean }) => (
  <div className="marquee-wrap overflow-hidden py-2" dir="ltr">
    <div className={`marquee ${rev ? 'marquee-rev' : ''}`} style={{ animationDuration: '45s' }}>
      {[...items, ...items].map((x, i) => (
        <span key={i} className="mx-2 inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-lg sm:text-xl font-semibold text-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <i className="w-2 h-2 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400" />{x[lang] || x.en}
        </span>
      ))}
    </div>
  </div>
);
export const AutomateSection: React.FC<{ lang?: Language }> = ({ lang = 'en' }) => (
  <section id="automation" className="relative py-20 md:py-32 border-b border-white/[0.08] overflow-hidden">
    <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
      <p className="mono text-[11px] tracking-[0.35em] uppercase text-blue-300/80">{H.n[lang] || H.n.en}</p>
      <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02]">{H.h[lang] || H.h.en}</h2>
      <p className="mt-5 text-lg sm:text-xl text-slate-400 max-w-2xl">{H.s[lang] || H.s.en}</p>
    </div>
    <div className="mt-12 space-y-3"><Row items={ROW1} lang={lang} /><Row items={ROW2} lang={lang} rev /></div>
  </section>
);
