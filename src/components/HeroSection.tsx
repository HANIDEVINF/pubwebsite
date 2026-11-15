import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, CircleCheck, Clock, Wallet, Zap, Bot, CalendarCheck, FileText, MessageCircle, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { Language } from '../types';

interface Props {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  lang?: Language;
}

type L3 = { en: string; fr: string; ar: string };
const T = {
  en: { tag: 'AI automation · agents · web & mobile systems', l1: 'We build', l2: 'intelligent systems', l3: 'for businesses.', sub: 'AI agents, automation, web and mobile applications that turn repetitive operations into workflows that run on their own.', cta: 'Book a demo', cta2: 'Explore our systems', own: '100% code ownership',
    pts: ['Find where your time goes', 'See a demo built around your business', 'Start small, with one workflow'], consoleTitle: 'automation.live', running: 'Running', hrs: 'Hours saved / week', tasks: 'Tasks automated', resp: 'Avg. reply time' },
  fr: { tag: 'Automatisation IA · agents · systèmes web & mobile', l1: 'Nous construisons', l2: 'des systèmes intelligents', l3: 'pour les entreprises.', sub: 'Agents IA, automatisation, applications web et mobiles qui transforment les tâches répétitives en flux qui tournent seuls.', cta: 'Réserver une démo', cta2: 'Explorer nos systèmes', own: 'Propriété totale du code',
    pts: ['Trouver où part votre temps', 'Voir une démo conçue pour votre activité', 'Commencer petit, avec un seul flux'], consoleTitle: 'automation.live', running: 'En cours', hrs: 'Heures gagnées / sem.', tasks: 'Tâches automatisées', resp: 'Temps de réponse' },
  ar: { tag: 'أتمتة بالذكاء الاصطناعي · وكلاء · أنظمة ويب وموبايل', l1: 'نبني', l2: 'أنظمة ذكية', l3: 'للشركات.', sub: 'وكلاء ذكاء اصطناعي وأتمتة وتطبيقات ويب وموبايل تحوّل المهام المتكررة إلى مسارات عمل تعمل وحدها.', cta: 'احجز عرضاً', cta2: 'اكتشف أنظمتنا', own: 'ملكية كاملة للشيفرة',
    pts: ['اكتشف أين يذهب وقتك', 'شاهد عرضاً مصمماً لنشاطك', 'ابدأ صغيراً بمسار عمل واحد'], consoleTitle: 'automation.live', running: 'يعمل', hrs: 'ساعات موفَّرة / أسبوع', tasks: 'مهام مؤتمتة', resp: 'متوسط زمن الرد' },
};
const BEN: { icon: React.ElementType; t: L3 }[] = [
  { icon: Clock, t: { en: 'Hours back every week', fr: 'Des heures gagnées chaque semaine', ar: 'ساعات توفّرها كل أسبوع' } },
  { icon: Zap, t: { en: 'Instant answers, day and night', fr: 'Réponses instantanées, jour et nuit', ar: 'ردود فورية ليلاً ونهاراً' } },
  { icon: CircleCheck, t: { en: 'Fewer manual mistakes', fr: 'Moins d’erreurs manuelles', ar: 'أخطاء يدوية أقل' } },
  { icon: Wallet, t: { en: 'Lower running costs', fr: 'Des coûts réduits', ar: 'تكاليف تشغيل أقل' } },
  { icon: ShieldCheck, t: { en: 'You own everything we build', fr: 'Vous êtes propriétaire de tout', ar: 'تملك كل ما نبنيه' } },
];

const EVENTS: { icon: React.ElementType; text: L3; tag: L3; color: string }[] = [
  { icon: MessageCircle, text: { en: 'WhatsApp order received', fr: 'Commande WhatsApp reçue', ar: 'وصل طلب عبر واتساب' }, tag: { en: 'Inbox', fr: 'Entrée', ar: 'وارد' }, color: '#38bdf8' },
  { icon: Bot, text: { en: 'AI understood the request', fr: 'L’IA a compris la demande', ar: 'فهم الوكيل الذكي الطلب' }, tag: { en: 'AI', fr: 'IA', ar: 'ذكاء' }, color: '#a78bfa' },
  { icon: PackageCheck, text: { en: 'Stock checked and updated', fr: 'Stock vérifié et mis à jour', ar: 'تم فحص المخزون وتحديثه' }, tag: { en: 'Stock', fr: 'Stock', ar: 'مخزون' }, color: '#34d399' },
  { icon: FileText, text: { en: 'Invoice generated and sent', fr: 'Facture générée et envoyée', ar: 'أُنشئت الفاتورة وأُرسلت' }, tag: { en: 'Docs', fr: 'Docs', ar: 'مستندات' }, color: '#fbbf24' },
  { icon: CalendarCheck, text: { en: 'Appointment booked for 10:30', fr: 'Rendez-vous réservé à 10h30', ar: 'تم حجز موعد الساعة 10:30' }, tag: { en: 'Calendar', fr: 'Agenda', ar: 'تقويم' }, color: '#f472b6' },
];

const Console: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = T[lang] || T.en;
  const [n, setN] = useState(3);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setN((v) => v + 1), 2200);
    return () => clearInterval(id);
  }, []);
  const rows = Array.from({ length: 4 }, (_, i) => n - i).map((k) => ({ k, e: EVENTS[k % EVENTS.length] }));
  const stat = (label: string, base: number, suffix = '', step = 0) => (
    <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
      <div className="text-xl font-semibold tracking-tight text-white tabular-nums" dir="ltr">{Math.round(base + step * n).toLocaleString('en-US')}{suffix}</div>
      <div className="mt-0.5 text-[10.5px] leading-tight text-slate-400">{label}</div>
    </div>
  );
  return (
    <div className="relative" style={{ animation: 'float-y 7s ease-in-out infinite' }}>
      <div className="absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(circle_at_30%_20%,rgba(124,106,255,.45),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(56,189,248,.28),transparent_55%)] " />
      <div className="relative rounded-2xl border border-white/[0.12] bg-[#0a0c13]/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)] overflow-hidden" dir="ltr">
        <div className="flex items-center gap-2 px-4 h-11 border-b border-white/[0.07]">
          <i className="w-2.5 h-2.5 rounded-full bg-white/15" /><i className="w-2.5 h-2.5 rounded-full bg-white/15" /><i className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="mono ms-3 text-[10.5px] tracking-widest text-slate-500">{t.consoleTitle}</span>
          <span className="ms-auto inline-flex items-center gap-2 text-[10.5px] font-medium text-emerald-300">
            <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-emerald-400" style={{ animation: 'ping-soft 1.8s ease-out infinite' }} /><span className="relative w-2 h-2 rounded-full bg-emerald-400" /></span>{t.running}
          </span>
        </div>
        <div className="p-4 space-y-2.5 min-h-[272px]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map(({ k, e }, i) => (
              <motion.div key={k} layout initial={{ opacity: 0, y: -18, scale: 0.97 }} animate={{ opacity: 1 - i * 0.2, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.035] px-3.5 py-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0" style={{ background: `${e.color}22`, color: e.color }}><e.icon className="w-[18px] h-[18px]" /></span>
                <span className="flex-1 min-w-0 text-[13px] font-medium text-slate-100 truncate">{e.text[lang] || e.text.en}</span>
                <span className="mono text-[9.5px] uppercase tracking-wider px-2 py-1 rounded-full border border-white/10 text-slate-400">{e.tag[lang] || e.tag.en}</span>
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-400/15 text-emerald-300 shrink-0"><Check className="w-3 h-3" /></span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="grid grid-cols-3 gap-2.5 px-4 pb-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {stat(t.hrs, 38, 'h')}{stat(t.tasks, 1284, '', 1)}{stat(t.resp, 3, 's')}
        </div>
      </div>
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.6, duration: 0.8 }}
        className="hidden sm:flex absolute -bottom-16 end-8 items-center gap-2.5 rounded-2xl border border-white/[0.12] bg-[#0d1018] px-4 py-3 shadow-2xl">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#7c6aff]/20 text-blue-300"><Sparkles className="w-4 h-4" /></span>
        <div className="text-[11.5px] leading-tight"><div className="font-semibold text-white">{lang === 'ar' ? 'بدون تدخل بشري' : lang === 'fr' ? 'Zéro intervention' : 'Zero manual work'}</div><div className="text-slate-400 mt-0.5">24 / 7</div></div>
      </motion.div>
    </div>
  );
};

export const HeroSection: React.FC<Props> = ({ onOpenConsultation, lang = 'en' }) => {
  const t = T[lang] || T.en;
  const word = (s: string, d: number) => s.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom pb-1.5">
      <motion.span className="inline-block" initial={{ y: '110%', rotate: 3 }} animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.9, delay: d + i * 0.07, ease: [0.16, 1, 0.3, 1] }}>{w}&nbsp;</motion.span>
    </span>
  ));
  return (
    <section id="home" className="relative flex flex-col overflow-hidden border-b border-white/[0.06]">
      <div className="relative z-10 flex-1 max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        <div className="lg:col-span-7 min-w-0">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.04] ps-2 pe-4 py-1.5 text-[12px] sm:text-[12.5px] text-slate-200">
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 text-emerald-300 px-2.5 py-0.5 text-[11px] font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />Live</span>{t.tag}
          </motion.div>
          <h1 className="mt-7 text-[clamp(2.5rem,5.4vw,5rem)] font-semibold tracking-[-0.045em] leading-[1.02] text-white">
            <span className="block">{word(t.l1, 0.2)}</span>
            <span className="block shine-text pb-1">{word(t.l2, 0.45)}</span>
            <span className="block">{word(t.l3, 0.7)}</span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.8 }} className="mt-7 max-w-xl text-lg text-slate-300/90 leading-relaxed">{t.sub}</motion.p>
          <motion.ul initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.8 }} className="mt-7 space-y-2.5">
            {t.pts.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] text-slate-200"><span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#7c6aff]/20 text-blue-300"><Check className="w-3 h-3" /></span>{p}</li>
            ))}
          </motion.ul>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.8 }} className="mt-10 flex flex-wrap items-center gap-3">
            <button onClick={onOpenConsultation} className="btn-primary group px-7 py-4 rounded-full flex items-center gap-2 cursor-pointer">
              {t.cta}<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </button>
            <a href="#ai-systems" className="btn-ghost px-7 py-4 rounded-full font-semibold">{t.cta2}</a>
            <span className="inline-flex items-center gap-1.5 text-sm text-emerald-300 ms-2"><ShieldCheck className="w-4 h-4" />{t.own}</span>
          </motion.div>
        </div>
        <motion.div className="lg:col-span-5 min-w-0" initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
          <Console lang={lang} />
        </motion.div>
      </div>
      <div className="relative border-t border-white/[0.06] bg-black/30">
        <ul className="max-w-7xl mx-auto px-5 sm:px-8 py-5 grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-4">
          {BEN.map((b) => (
            <li key={b.t.en} className="flex items-center gap-3 text-[13.5px] text-slate-200">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#7c6aff]/15 text-blue-300 shrink-0"><b.icon className="w-4 h-4" /></span>{b.t[lang] || b.t.en}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
