import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Spot } from './ui/Spot';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const L = (en: string, fr: string, ar: string): L3 => ({ en, fr, ar });
const H = {
  n: L('07 / Estimator', '07 / Estimation', '07 / تقدير'), h: L('What could automation save you?', 'Que pourrait vous faire économiser l’automatisation ?', 'كم يمكن أن توفّر لك الأتمتة؟'),
  s: L('A simple estimate. You set the numbers.', 'Une estimation simple. Vous fixez les chiffres.', 'تقدير بسيط. أنتم من يحدد الأرقام.'),
  inq: L('Customer inquiries per month', 'Demandes clients par mois', 'استفسارات العملاء شهرياً'), hrs: L('Manual admin hours per week', 'Heures administratives manuelles par semaine', 'ساعات العمل الإداري اليدوي أسبوعياً'),
  cost: L('Cost of one staff hour', 'Coût d’une heure de travail', 'تكلفة ساعة عمل'), share: L('Share we can automate', 'Part automatisable', 'نسبة ما يمكن أتمتته'),
  hm: L('hours saved per month', 'heures économisées par mois', 'ساعة موفَّرة شهرياً'), yr: L('estimated saving per year', 'économie estimée par an', 'التوفير السنوي المقدَّر'),
  note: L('Illustrative estimate assuming 5 minutes per inquiry. Real results depend on your processes.', 'Estimation illustrative (5 minutes par demande). Les résultats réels dépendent de vos processus.', 'تقدير توضيحي بافتراض 5 دقائق لكل استفسار. النتائج الفعلية تعتمد على عملياتكم.'),
  cta: L('Get an exact quote', 'Obtenir un devis précis', 'احصل على عرض دقيق'),
};
const Slider = ({ label, v, set, min, max, step, fmt }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; fmt: (n: number) => string }) => (
  <label className="block">
    <span className="flex items-baseline justify-between gap-4"><span className="text-slate-300">{label}</span><span className="mono text-2xl font-bold text-white tabular-nums" dir="ltr">{fmt(v)}</span></span>
    <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} className="mt-3" aria-label={label} />
  </label>
);

export const SavingsSection: React.FC<{ onOpenEstimator: () => void; lang?: Language }> = ({ onOpenEstimator, lang = 'en' }) => {
  const t = (o: L3) => o[lang] || o.en;
  const [inq, setInq] = useState(1500), [hrs, setHrs] = useState(20), [cost, setCost] = useState(1000), [share, setShare] = useState(40);
  const hours = ((inq * 5) / 60 + hrs * 4.33) * (share / 100), yearly = hours * 12 * cost;
  const loc = lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-DZ-u-nu-latn' : 'en-US', cur = lang === 'ar' ? 'دج' : 'DA';
  const mh = useMotionValue(0), my = useMotionValue(0), sh = useSpring(mh, { stiffness: 70, damping: 18 }), sy = useSpring(my, { stiffness: 70, damping: 18 });
  useEffect(() => { mh.set(hours); my.set(yearly); }, [hours, yearly]);
  const th = useTransform(sh, (v) => Math.round(v).toLocaleString(loc)), ty = useTransform(sy, (v) => Math.round(v / 1000) * 1000 === 0 ? '0' : (Math.round(v / 1000) * 1000).toLocaleString(loc));
  const n = (x: number) => x.toLocaleString(loc);
  return (
    <section id="estimator" className="relative py-24 md:py-36 border-b border-white/[0.08] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(800px circle at 15% 80%, rgba(34,211,238,.12), transparent 60%)' }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <p className="mono text-[11px] tracking-[0.35em] uppercase text-cyan-300/80">{t(H.n)}</p>
        <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02] max-w-5xl">{t(H.h)}</h2>
        <p className="mt-4 text-lg text-slate-400">{t(H.s)}</p>
        <div className="mt-14 grid lg:grid-cols-12 gap-6 lg:gap-8">
          <Spot className="lg:col-span-6" color="124,58,237"><div className="p-7 sm:p-10 space-y-9">
            <Slider label={t(H.inq)} v={inq} set={setInq} min={100} max={20000} step={100} fmt={n} />
            <Slider label={t(H.hrs)} v={hrs} set={setHrs} min={0} max={80} step={1} fmt={(x) => `${x} h`} />
            <Slider label={t(H.cost)} v={cost} set={setCost} min={300} max={3000} step={100} fmt={(x) => `${n(x)} ${cur}`} />
            <Slider label={t(H.share)} v={share} set={setShare} min={10} max={80} step={5} fmt={(x) => `${x}%`} />
          </div></Spot>
          <Spot className="lg:col-span-6" color="34,211,238"><div className="p-7 sm:p-10 h-full flex flex-col justify-between gap-10">
            <div><p className="mono text-[11px] tracking-[0.3em] uppercase text-cyan-300">{t(H.hm)}</p><motion.p className="mt-3 text-6xl sm:text-8xl font-extrabold text-white tabular-nums leading-none" dir="ltr">{th}</motion.p></div>
            <div><p className="mono text-[11px] tracking-[0.3em] uppercase text-cyan-300">{t(H.yr)}</p><p className="mt-3 text-4xl sm:text-6xl font-extrabold shine-text tabular-nums leading-tight" dir="ltr"><motion.span>{ty}</motion.span> {cur}</p></div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5"><p className="text-xs text-slate-500 max-w-xs">{t(H.note)}</p><button onClick={onOpenEstimator} className="rounded-full px-7 py-3.5 font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 shadow-[0_0_40px_rgba(124,58,237,.4)] cursor-pointer whitespace-nowrap">{t(H.cta)}</button></div>
          </div></Spot>
        </div>
      </div>
    </section>
  );
};
