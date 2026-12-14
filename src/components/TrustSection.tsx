import React from 'react';
import { motion } from 'motion/react';
import { BadgeCheck, KeyRound, Lock, Scale, Zap } from 'lucide-react';
import { Spot } from './ui/Spot';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const H: Record<string, L3> = {
  n: { en: '05 / Commitments', fr: '05 / Engagements', ar: '05 / التزاماتنا' },
  h: { en: 'Built to be trusted.', fr: 'Conçu pour inspirer confiance.', ar: 'مبنية على الثقة.' },
  s: { en: 'Clear scope, privacy-aware handling and support after delivery.', fr: 'Périmètre clair, traitement attentif des données et suivi après livraison.', ar: 'نطاق واضح، تعامل واعٍ بالخصوصية ومتابعة بعد التسليم.' },
  days: { en: 'days of support', fr: 'jours de support', ar: 'يوماً من الدعم' },
  sup: { en: 'For 30 days after delivery, we correct defects in the agreed scope. New features and scope changes are quoted separately.', fr: 'Pendant 30 jours après livraison, nous corrigeons les défauts du périmètre convenu. Les nouvelles fonctionnalités et évolutions font l’objet d’un devis séparé.', ar: 'لمدة 30 يوماً بعد التسليم، نصحح العيوب ضمن النطاق المتفق عليه. الميزات الجديدة والتغييرات الإضافية تُسعّر بشكل منفصل.' },
};
const CARDS: { icon: React.ElementType; color: string; t: L3; d: L3 }[] = [
  { icon: BadgeCheck, color: '52,211,153', t: { en: 'Clear project terms', fr: 'Conditions de projet claires', ar: 'شروط مشروع واضحة' }, d: { en: 'Scope, milestones, acceptance criteria, payment terms and handover are documented before work begins.', fr: 'Le périmètre, les étapes, les critères de validation, le paiement et la remise sont définis avant le démarrage.', ar: 'يتم توثيق النطاق والمراحل ومعايير القبول وشروط الدفع والتسليم قبل بدء العمل.' } },
  { icon: Scale, color: '124,106,255', t: { en: 'Privacy-aware delivery', fr: 'Protection des données', ar: 'مراعاة الخصوصية' }, d: { en: 'We document what personal data a project uses, why it is needed, and which services process it. Legal compliance is assessed for each deployment.', fr: 'Nous documentons les données personnelles utilisées, leur finalité et les services qui les traitent. La conformité est évaluée pour chaque déploiement.', ar: 'نوثق البيانات الشخصية المستخدمة وسبب الحاجة إليها والخدمات التي تعالجها، وتُقيّم المطابقة القانونية لكل نشر.' } },
  { icon: Lock, color: '96,165,250', t: { en: 'High-security engineering', fr: 'Sécurité de haut niveau', ar: 'أمان عالي المستوى' }, d: { en: 'Encrypted connections, role-based access, hardened servers and a security review before every launch.', fr: 'Connexions chiffrées, accès par rôles, serveurs durcis et revue de sécurité avant chaque mise en ligne.', ar: 'اتصالات مشفّرة، صلاحيات حسب الدور، خوادم محصّنة ومراجعة أمنية قبل كل إطلاق.' } },
  { icon: Zap, color: '251,191,36', t: { en: 'Fast response', fr: 'Réponse rapide', ar: 'استجابة سريعة' }, d: { en: 'Every message gets a human reply, within one business day.', fr: 'Chaque message reçoit une réponse humaine, sous un jour ouvré.', ar: 'كل رسالة تتلقى رداً بشرياً خلال يوم عمل.' } },
  { icon: KeyRound, color: '52,211,153', t: { en: 'You own it', fr: 'Vous en êtes propriétaire', ar: 'أنتم المالكون' }, d: { en: 'Custom project code and documentation are handed over as agreed. Third-party and open-source components remain subject to their own licences.', fr: 'Le code spécifique au projet et sa documentation sont remis selon le contrat. Les composants tiers et open source restent soumis à leurs licences.', ar: 'تُسلَّم لكم شيفرة المشروع الخاصة وتوثيقها وفق العقد، مع بقاء مكونات الجهات الخارجية والمفتوحة المصدر خاضعة لتراخيصها.' } },
];

const Ring = () => {
  const ticks = Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * Math.PI * 2 - Math.PI / 2; return [100 + 74 * Math.cos(a), 100 + 74 * Math.sin(a), 100 + 90 * Math.cos(a), 100 + 90 * Math.sin(a)]; });
  return (
    <svg viewBox="0 0 200 200" className="w-44 h-44 sm:w-56 sm:h-56 shrink-0" aria-hidden="true">
      {ticks.map(([x1, y1, x2, y2], i) => (
        <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="3.5" strokeLinecap="round" stroke="#38bdf8"
          initial={{ opacity: 0.12 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.05, duration: 0.4 }} style={{ filter: 'drop-shadow(0 0 4px #38bdf8)' }} />
      ))}
      <text x="100" y="112" textAnchor="middle" fill="#fff" fontSize="54" fontWeight="800">30</text>
    </svg>
  );
};

export const TrustSection: React.FC<{ lang?: Language }> = ({ lang = 'en' }) => {
  const t = (o: L3) => o[lang] || o.en;
  return (
    <section id="commitments" className="relative py-24 md:py-36 border-b border-white/[0.08] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(800px circle at 20% 30%, rgba(56,189,248,.10), transparent 60%), radial-gradient(700px circle at 85% 70%, rgba(124,106,255,.14), transparent 60%)' }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <p className="mono text-[11px] tracking-[0.35em] uppercase text-blue-300/80">{t(H.n)}</p>
        <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02]">{t(H.h)}</h2>
        <p className="mt-4 text-lg text-slate-400 max-w-2xl">{t(H.s)}</p>
        <div className="mt-14 grid md:grid-cols-6 gap-4 sm:gap-5">
          <Spot className="md:col-span-6 lg:col-span-4" color="56,189,248">
            <div className="p-7 sm:p-10 flex flex-col sm:flex-row items-center gap-8">
              <Ring />
              <div>
                <p className="mono text-[11px] tracking-[0.3em] uppercase text-blue-300">{t(H.days)}</p>
                <p className="mt-3 text-xl sm:text-2xl font-semibold text-white leading-snug">{t(H.sup)}</p>
              </div>
            </div>
          </Spot>
          {CARDS.slice(0, 1).map((c) => (
            <Spot key={c.color} className="md:col-span-3 lg:col-span-2" color={c.color}><Card c={c} t={t} /></Spot>
          ))}
          {CARDS.slice(1).map((c, i) => (
            <Spot key={c.color} className={`md:col-span-3 ${i < 2 ? 'lg:col-span-2' : 'lg:col-span-2'}`} color={c.color}><Card c={c} t={t} /></Spot>
          ))}
        </div>
      </div>
    </section>
  );
};

const Card = ({ c, t }: { c: (typeof CARDS)[number]; t: (o: L3) => string }) => (
  <div className="p-7 sm:p-8 h-full">
    <c.icon className="w-7 h-7" style={{ color: `rgb(${c.color})` }} />
    <h3 className="mt-6 text-xl font-bold text-white">{t(c.t)}</h3>
    <p className="mt-3 text-slate-400 leading-relaxed">{t(c.d)}</p>
  </div>
);
