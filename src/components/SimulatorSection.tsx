import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Check, MessageCircle, RotateCcw } from 'lucide-react';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const L = (en: string, fr: string, ar: string): L3 => ({ en, fr, ar });
const STEP_T = [L('Understand', 'Comprendre', 'يفهم'), L('Check', 'Vérifier', 'يتحقق'), L('Act', 'Agir', 'ينفّذ'), L('Reply', 'Répondre', 'يرد')];
const SC = [
  { id: 'clinic', tab: L('Clinic booking', 'Rendez-vous clinique', 'حجز موعد'), ch: L('WhatsApp', 'WhatsApp', 'واتساب'),
    msg: L('Hello, can I book a skin consultation this Thursday afternoon?', 'Bonjour, puis-je réserver une consultation dermatologique jeudi après-midi ?', 'مرحباً، هل يمكنني حجز استشارة جلدية يوم الخميس بعد الظهر؟'),
    d: [L('Request: book an appointment, Thursday afternoon.', 'Demande : rendez-vous, jeudi après-midi.', 'الطلب: حجز موعد، الخميس بعد الظهر.'), L('Looks at the doctor’s calendar for free slots.', 'Consulte l’agenda du médecin.', 'يطّلع على جدول الطبيب.'), L('Holds the slot for the patient.', 'Réserve le créneau pour le patient.', 'يحجز الموعد للمريض.')],
    reply: L('Hello! Thursday at 2:30 PM or 4:00 PM is available. Which do you prefer? I’ll confirm it right away.', 'Bonjour ! Jeudi 14h30 ou 16h00 est disponible. Lequel préférez-vous ? Je confirme tout de suite.', 'مرحباً! الخميس 2:30 أو 4:00 مساءً متاح. أيهما تفضّل؟ سأؤكد الحجز فوراً.') },
  { id: 'store', tab: L('Order tracking', 'Suivi de commande', 'تتبع الطلب'), ch: L('Website chat', 'Chat du site', 'دردشة الموقع'),
    msg: L('Where is my order #1042?', 'Où est ma commande n°1042 ?', 'أين طلبي رقم 1042؟'),
    d: [L('Request: order status.', 'Demande : statut de commande.', 'الطلب: حالة الطلب.'), L('Looks the order up in the store system.', 'Retrouve la commande dans le système.', 'يبحث عن الطلب في نظام المتجر.'), L('Prepares the tracking link.', 'Prépare le lien de suivi.', 'يجهّز رابط التتبع.')],
    reply: L('Your order #1042 has shipped and is on its way. Here is your tracking link. Anything else I can do?', 'Votre commande n°1042 a été expédiée. Voici votre lien de suivi. Puis-je vous aider autrement ?', 'تم شحن طلبك رقم 1042 وهو في الطريق. هذا رابط التتبع. هل أستطيع مساعدتك في شيء آخر؟') },
  { id: 'docs', tab: L('Company knowledge', 'Savoir de l’entreprise', 'معرفة الشركة'), ch: L('Internal assistant', 'Assistant interne', 'مساعد داخلي'),
    msg: L('What is our policy for returning unworn items?', 'Quelle est notre politique de retour des articles non portés ?', 'ما هي سياستنا لإرجاع المنتجات غير المستعملة؟'),
    d: [L('Question about a company policy.', 'Question sur une politique interne.', 'سؤال عن سياسة الشركة.'), L('Searches the company’s own documents.', 'Cherche dans les documents de l’entreprise.', 'يبحث في مستندات الشركة.'), L('Finds the matching section.', 'Trouve la section concernée.', 'يجد القسم المناسب.')],
    reply: L('According to the returns policy, unworn items can be returned. I’ve attached the section so you can check it.', 'Selon la politique de retour, les articles non portés peuvent être retournés. Je joins la section pour vérification.', 'وفق سياسة الإرجاع يمكن إرجاع المنتجات غير المستعملة. أرفقتُ القسم للتحقق منه.') },
];
const H = {
  n: L('06 / Demo', '06 / Démo', '06 / عرض'), h: L('See an agent work.', 'Voyez un agent à l’œuvre.', 'شاهد وكيلاً يعمل.'),
  s: L('An illustrative walkthrough of how an AI agent handles a request. Example scenarios, not live data.', 'Une démonstration illustrative de la façon dont un agent IA traite une demande. Scénarios d’exemple, pas des données réelles.', 'عرض توضيحي لكيفية تعامل وكيل ذكاء اصطناعي مع طلب. سيناريوهات مثال وليست بيانات حقيقية.'),
  note: L('Illustrative example. Your system is built around your own tools and data.', 'Exemple illustratif. Votre système est conçu autour de vos outils et données.', 'مثال توضيحي. يُبنى نظامكم حول أدواتكم وبياناتكم.'),
  cta: L('Build this for my business', 'Créer ceci pour mon entreprise', 'ابنِ هذا لنشاطي'), replay: L('Replay', 'Rejouer', 'إعادة'),
};

export const SimulatorSection: React.FC<{ onOpenConsultation: () => void; lang?: Language }> = ({ onOpenConsultation, lang = 'en' }) => {
  const t = (o: L3) => o[lang] || o.en;
  const [i, setI] = useState(0), [phase, setPhase] = useState(0), [run, setRun] = useState(0);
  const ref = useRef<HTMLDivElement>(null), seen = useInView(ref, { once: true, margin: '0px 0px -25% 0px' });
  const reduce = useRef(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches).current;
  useEffect(() => {
    if (!seen) return;
    if (reduce) { setPhase(6); return; }
    setPhase(0); const ids = [400, 1500, 2600, 3700, 4800, 5900].map((ms, k) => setTimeout(() => setPhase(k + 1), ms));
    return () => ids.forEach(clearTimeout);
  }, [seen, i, run, reduce]);
  const s = SC[i];
  return (
    <section id="demo" ref={ref} className="relative py-24 md:py-36 border-b border-white/[0.08] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(800px circle at 80% 20%, rgba(124,58,237,.14), transparent 60%)' }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <p className="mono text-[11px] tracking-[0.35em] uppercase text-cyan-300/80">{t(H.n)}</p>
        <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02]">{t(H.h)}</h2>
        <p className="mt-4 text-lg text-slate-400 max-w-2xl">{t(H.s)}</p>
        <div role="tablist" className="mt-10 flex flex-wrap gap-2">
          {SC.map((x, k) => (<button key={x.id} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`rounded-full px-5 py-2.5 text-sm font-semibold border transition-colors cursor-pointer ${k === i ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-transparent' : 'border-white/15 text-slate-300 hover:bg-white/10'}`}>{t(x.tab)}</button>))}
          <button onClick={() => setRun((r) => r + 1)} className="ms-auto inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-slate-400 hover:text-white cursor-pointer"><RotateCcw className="w-4 h-4" />{t(H.replay)}</button>
        </div>
        <div className="mt-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 rounded-[2rem] border border-white/15 bg-[#0a0912] shadow-[0_40px_100px_-20px_rgba(0,0,0,.6)] overflow-hidden">
            <div className="flex items-center gap-3 px-5 h-14 border-b border-white/10"><MessageCircle className="w-5 h-5 text-emerald-300" /><span className="text-white font-semibold">{t(s.ch)}</span><span className="ms-auto w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /></div>
            <div className="p-5 space-y-3 min-h-[22rem]">
              {phase >= 1 && <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="ms-auto max-w-[85%] rounded-2xl rounded-ee-md bg-white/10 px-4 py-3 text-slate-100 text-sm">{t(s.msg)}</motion.div>}
              {phase === 5 && <div className="flex gap-1 px-4 py-3" aria-hidden="true">{[0, 1, 2].map((d) => <motion.span key={d} className="w-2 h-2 rounded-full bg-slate-400" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />)}</div>}
              {phase >= 6 && <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-[88%] rounded-2xl rounded-es-md bg-gradient-to-br from-violet-600 to-indigo-600 px-4 py-3 text-white text-sm">{t(s.reply)}</motion.div>}
            </div>
          </div>
          <ol className="lg:col-span-7 relative space-y-8 ps-2">
            <span className="absolute top-3 bottom-3 start-[1.1rem] w-px bg-white/15" aria-hidden="true" />
            {STEP_T.map((st, k) => { const on = phase >= k + 2; return (
              <li key={k} className="relative flex gap-5 transition-opacity duration-700" style={{ opacity: on ? 1 : 0.35 }}>
                <span className={`relative z-10 flex items-center justify-center w-9 h-9 rounded-full border text-xs mono transition-all duration-500 ${on ? 'bg-gradient-to-br from-violet-600 to-cyan-500 border-transparent text-white shadow-[0_0_24px_rgba(34,211,238,.5)]' : 'border-white/20 text-slate-400 bg-[#05040a]/40'}`}>{on ? <Check className="w-4 h-4" /> : k + 1}</span>
                <div><h3 className="text-xl sm:text-2xl font-bold text-white">{t(st)}</h3><p className="mt-1 text-slate-400">{k < 3 ? t(s.d[k]) : t(L('The answer is sent back on the same channel.', 'La réponse est renvoyée sur le même canal.', 'تُرسل الإجابة عبر القناة نفسها.'))}</p></div>
              </li>); })}
          </ol>
        </div>
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-white/10 pt-8">
          <p className="mono text-[11px] tracking-[0.2em] uppercase text-slate-500 max-w-md">{t(H.note)}</p>
          <button onClick={onOpenConsultation} className="rounded-full px-8 py-4 font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 shadow-[0_0_40px_rgba(124,58,237,.4)] cursor-pointer">{t(H.cta)}</button>
        </div>
      </div>
    </section>
  );
};
