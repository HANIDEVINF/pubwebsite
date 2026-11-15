import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Spot } from './ui/Spot';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const L = (en: string, fr: string, ar: string): L3 => ({ en, fr, ar });
const H = { n: L('06 / Fit', '06 / Adéquation', '06 / الملاءمة'), h: L('Is this right for you?', 'Est-ce fait pour vous ?', 'هل هذا مناسب لكم؟'), yes: L('A good fit if', 'Un bon choix si', 'مناسب لكم إذا'), no: L('Probably not if', 'Probablement pas si', 'غير مناسب غالباً إذا') };
const YES: L3[] = [L('You run a business where customers write, call or book every day.', 'Vous gérez une activité où les clients écrivent, appellent ou réservent chaque jour.', 'تديرون نشاطاً يكتب فيه العملاء أو يتصلون أو يحجزون يومياً.'), L('You’ve tried tools or templates, but nothing fits how you really work.', 'Vous avez essayé des outils ou modèles, mais rien ne correspond à votre façon de travailler.', 'جرّبتم أدوات أو قوالب جاهزة ولم يناسب أي منها طريقة عملكم.'), L('You want to see a working example before spending real money.', 'Vous voulez voir un exemple qui fonctionne avant de dépenser de l’argent.', 'تريدون رؤية مثال يعمل قبل إنفاق مال حقيقي.')];
const NO: L3[] = [L('You only need a logo or social media posts.', 'Vous avez seulement besoin d’un logo ou de publications.', 'تحتاجون فقط إلى شعار أو منشورات.'), L('You want the cheapest option rather than something secure that lasts.', 'Vous cherchez l’option la moins chère plutôt qu’une solution sûre et durable.', 'تبحثون عن الأرخص وليس عن حل آمن ودائم.'), L('You can’t share any information about how your business works.', 'Vous ne pouvez partager aucune information sur le fonctionnement de votre activité.', 'لا يمكنكم مشاركة أي معلومات عن سير عملكم.')];
const List = ({ items, lang, yes }: { items: L3[]; lang: Language; yes?: boolean }) => (
  <ul className="mt-6 space-y-5">{items.map((x, i) => (
    <li key={i} className="flex gap-4 items-start">
      <span className={`mt-1 flex items-center justify-center w-7 h-7 shrink-0 rounded-full border ${yes ? 'border-cyan-400/60 text-blue-300' : 'border-white/20 text-slate-500'}`}>{yes ? <Plus className="w-4 h-4" /> : <Minus className="w-4 h-4" />}</span>
      <span className={`text-lg leading-snug ${yes ? 'text-white' : 'text-slate-400'}`}>{x[lang] || x.en}</span>
    </li>))}</ul>
);
export const FitSection: React.FC<{ lang?: Language }> = ({ lang = 'en' }) => (
  <section id="fit" className="relative py-24 md:py-32 border-b border-white/[0.08] overflow-hidden">
    <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
      <p className="mono text-[11px] tracking-[0.35em] uppercase text-blue-300/80">{H.n[lang] || H.n.en}</p>
      <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02]">{H.h[lang] || H.h.en}</h2>
      <div className="mt-12 grid md:grid-cols-2 gap-5">
        <Spot color="56,189,248"><div className="p-7 sm:p-10"><p className="mono text-[11px] tracking-[0.3em] uppercase text-blue-300">{H.yes[lang] || H.yes.en}</p><List items={YES} lang={lang} yes /></div></Spot>
        <Spot color="148,163,184"><div className="p-7 sm:p-10"><p className="mono text-[11px] tracking-[0.3em] uppercase text-slate-500">{H.no[lang] || H.no.en}</p><List items={NO} lang={lang} /></div></Spot>
      </div>
    </div>
  </section>
);
