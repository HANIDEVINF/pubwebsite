import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const STEPS: { t: L3; d: L3 }[] = [
  { t: { en: 'Discover', fr: 'Découvrir', ar: 'نكتشف' }, d: { en: 'We map your process and goals.', fr: 'Nous cartographions vos processus et objectifs.', ar: 'نفهم عملكم وأهدافكم.' } },
  { t: { en: 'Design', fr: 'Concevoir', ar: 'نصمّم' }, d: { en: 'A clear plan and interface for you to approve.', fr: 'Un plan et une interface clairs à valider.', ar: 'خطة وواجهة واضحة للموافقة.' } },
  { t: { en: 'Build', fr: 'Développer', ar: 'نبني' }, d: { en: 'Secure, tested development.', fr: 'Un développement sécurisé et testé.', ar: 'تطوير آمن ومُختبَر.' } },
  { t: { en: 'Deliver', fr: 'Livrer', ar: 'نسلّم' }, d: { en: 'Launch with the full source code.', fr: 'Mise en ligne avec le code source complet.', ar: 'إطلاق مع الشيفرة المصدرية كاملة.' } },
  { t: { en: 'Support', fr: 'Accompagner', ar: 'ندعم' }, d: { en: '30 days of changes and help.', fr: '30 jours de modifications et d’aide.', ar: '30 يوماً من التعديلات والمساعدة.' } },
];
const H = { n: { en: '04 / Process', fr: '04 / Méthode', ar: '04 / المنهجية' }, h: { en: 'From idea to launch, and after.', fr: 'De l’idée au lancement, et après.', ar: 'من الفكرة إلى الإطلاق، وما بعده.' } };

export const ProcessSection: React.FC<{ lang?: Language }> = ({ lang = 'en' }) => {
  const t = (o: L3) => o[lang] || o.en;
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, margin: '0px 0px -20% 0px' });
  return (
    <section id="process" className="relative py-24 md:py-36 border-b border-white/[0.08] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <p className="mono text-[11px] tracking-[0.35em] uppercase text-cyan-300/80">{t(H.n)}</p>
        <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02] max-w-4xl">{t(H.h)}</h2>
        <div ref={rowRef} className="relative mt-20">
          <motion.div className="hidden md:block absolute top-[22px] inset-x-0 h-0.5 rounded-full bg-gradient-to-r from-violet-500 via-cyan-300 to-emerald-300 origin-left rtl:origin-right" initial={{ scaleX: 0.001 }} animate={{ scaleX: inView ? 1 : 0.001 }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
          <ol className="grid md:grid-cols-5 gap-10 md:gap-6">
            {STEPS.map((s, i) => (
              <motion.li key={i} className="relative" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ delay: 0.25 + i * 0.3, duration: 0.7 }}>
                <span className="relative z-10 flex items-center justify-center w-11 h-11 rounded-full border border-cyan-300/60 bg-[#05040a] mono text-sm text-cyan-200" style={{ boxShadow: '0 0 24px rgba(34,211,238,.35)' }}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-2xl font-bold text-white">{t(s.t)}</h3>
                <p className="mt-2 text-slate-400">{t(s.d)}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
