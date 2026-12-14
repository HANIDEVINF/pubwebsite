import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  Activity, ArrowRight, Bell, BookOpen, Brain, CalendarCheck, CalendarDays, Check, ClipboardList, Clock, Database, FileSearch, FileText, Layers, Loader2, Mail,
  MessageCircle, MessageSquare, Mic, PackageCheck, Phone, Play, RotateCcw, ScanLine, Search, Send, ShieldCheck, Sparkles, Table2, Target, Upload, UserCheck, UserPlus, Webhook, Zap,
} from 'lucide-react';
import { Language } from '../types';

type L3 = { en: string; fr: string; ar: string };
const L = (en: string, fr: string, ar: string): L3 => ({ en, fr, ar });

interface WNode { x: number; y: number; icon: React.ElementType; label: L3; tool: string; ms: number; log: string; out: Record<string, unknown>; skip?: boolean; skipWhy?: string }
interface Workflow { id: string; tab: L3; icon: React.ElementType; color: string; title: L3; result: L3; manual: string; nodes: WNode[]; edges: [number, number][] }

const linear = (n: number) => Array.from({ length: n - 1 }, (_, i) => [i, i + 1] as [number, number]);
const X5 = [10, 30, 50, 70, 90];
const zig = (i: number) => (i % 2 ? 66 : 36);

const WORKFLOWS: Workflow[] = [
  {
    id: 'order', tab: L('Order → invoice', 'Commande → facture', 'طلب ← فاتورة'), icon: PackageCheck, color: '#7c6aff',
    title: L('WhatsApp order to invoice', 'Commande WhatsApp vers facture', 'من طلب واتساب إلى فاتورة'),
    result: L('Order confirmed, stock reserved and invoice sent. Nobody typed anything.', 'Commande confirmée, stock réservé et facture envoyée. Personne n’a rien saisi.', 'تم تأكيد الطلب وحجز المخزون وإرسال الفاتورة، دون أن يكتب أحد شيئاً.'), manual: '12 min',
    nodes: [
      { x: X5[0], y: zig(0), icon: MessageCircle, label: L('WhatsApp order', 'Commande WhatsApp', 'طلب واتساب'), tool: 'WhatsApp', ms: 300, log: 'new WhatsApp message received', out: { from: '+213 55 •• •• 21', text: '2 x Vitamin C serum + 1 x SPF50 cream', received: '10:42:07' } },
      { x: X5[1], y: zig(1), icon: Brain, label: L('Understand order', 'Comprendre', 'فهم الطلب'), tool: 'AI assistant', ms: 900, log: 'new order · 2 items understood', out: { request: 'New order', items: [{ product: 'Vitamin C serum', qty: 2 }, { product: 'SPF50 cream', qty: 1 }], understood: '97%' } },
      { x: X5[2], y: zig(2), icon: PackageCheck, label: L('Check stock', 'Vérifier le stock', 'فحص المخزون'), tool: 'Stock system', ms: 420, log: 'stock checked · items reserved', out: { 'Vitamin C serum': { in_stock: 14, reserved: 2 }, 'SPF50 cream': { in_stock: 6, reserved: 1 } } },
      { x: X5[3], y: zig(3), icon: FileText, label: L('Create invoice', 'Créer la facture', 'إنشاء الفاتورة'), tool: 'Invoice maker', ms: 650, log: 'invoice INV-2041 created · 12 400 DZD', out: { invoice: 'INV-2041', total_dzd: 12400, vat: '19%', file: 'invoice-2041.pdf' } },
      { x: X5[4], y: zig(4), icon: Send, label: L('Notify customer + team', 'Prévenir client + équipe', 'إشعار العميل والفريق'), tool: 'WhatsApp · Team chat', ms: 380, log: 'customer and team notified', out: { customer: 'delivered', team_channel: '#orders', status: 'completed' } },
    ],
    edges: linear(5),
  },
  {
    id: 'lead', tab: L('Lead → CRM', 'Lead → CRM', 'عميل محتمل ← CRM'), icon: UserPlus, color: '#38bdf8',
    title: L('Website lead to qualified CRM deal', 'Lead du site vers opportunité CRM', 'من نموذج الموقع إلى صفقة في CRM'),
    result: L('A qualified deal is in your CRM, assigned to a salesperson, with a first email already sent.', 'Une opportunité qualifiée est dans votre CRM, assignée à un commercial, avec un premier email déjà envoyé.', 'صفقة مؤهلة داخل CRM ومُسندة لمندوب، مع بريد أول أُرسل فعلاً.'), manual: '25 min',
    nodes: [
      { x: X5[0], y: zig(0), icon: Webhook, label: L('Contact form', 'Formulaire contact', 'نموذج التواصل'), tool: 'Website form', ms: 250, log: 'new lead received from the website', out: { name: 'Karim B.', company: 'Sahara Logistics', need: 'Automate dispatch & invoices' } },
      { x: X5[1], y: zig(1), icon: Search, label: L('Enrich company', 'Enrichir l’entreprise', 'إثراء بيانات الشركة'), tool: 'Company info', ms: 800, log: 'company found · 48 employees · logistics', out: { employees: 48, industry: 'Logistics', city: 'Oran', website: 'sahara-logistics.dz' } },
      { x: X5[2], y: zig(2), icon: Sparkles, label: L('AI lead score', 'Score IA du lead', 'تقييم العميل بالذكاء'), tool: 'AI scoring', ms: 700, log: 'lead scored 86/100 · high priority', out: { score: 86, priority: 'High', reasons: ['clear need', 'right size', 'budget signal'] } },
      { x: X5[3], y: zig(3), icon: Database, label: L('Create CRM deal', 'Créer l’opportunité', 'إنشاء الصفقة'), tool: 'CRM', ms: 500, log: 'deal #318 created · assigned to Meriem', out: { deal: 318, stage: 'Qualified', owner: 'Meriem', value_dzd: 450000 } },
      { x: X5[4], y: zig(4), icon: Mail, label: L('First email', 'Premier email', 'البريد الأول'), tool: 'Email · AI draft', ms: 600, log: 'first email sent · follow-up in 2 days', out: { subject: 'Your dispatch automation: next steps', status: 'sent', follow_up: '+2 days' } },
    ],
    edges: linear(5),
  },
  {
    id: 'call', tab: L('Call center AI', 'Centre d’appels IA', 'مركز اتصال ذكي'), icon: Phone, color: '#f472b6',
    title: L('AI answers a customer call', 'L’IA répond à un appel client', 'الذكاء يرد على مكالمة عميل'),
    result: L('The caller got a correct answer in seconds. No human was needed, and the call is logged.', 'L’appelant a eu la bonne réponse en quelques secondes. Aucun humain requis, l’appel est archivé.', 'حصل المتصل على إجابة صحيحة خلال ثوانٍ دون تدخل بشري، والمكالمة مسجلة.'), manual: '6 min',
    nodes: [
      { x: 9, y: 50, icon: Phone, label: L('Incoming call', 'Appel entrant', 'مكالمة واردة'), tool: 'Phone line', ms: 200, log: 'call answered', out: { caller: '+213 6•• •• 48', line: 'support', language: 'ar-DZ' } },
      { x: 27, y: 50, icon: Mic, label: L('Speech to text', 'Voix en texte', 'تحويل الصوت لنص'), tool: 'Voice to text', ms: 700, log: 'caller\'s words understood', out: { heard: 'What are your opening hours on Friday?', language: 'English' } },
      { x: 45, y: 50, icon: Brain, label: L('Detect intent', 'Détecter l’intention', 'تحديد النية'), tool: 'AI', ms: 500, log: 'question understood: opening hours (94% sure)', out: { question: 'Opening hours', sure: '94%', needs_human: false } },
      { x: 68, y: 27, icon: BookOpen, label: L('Answer from knowledge', 'Répondre (base de savoir)', 'إجابة من المعرفة'), tool: 'Company documents', ms: 900, log: 'answer found in the FAQ, spoken to the caller', out: { answer: 'We are open Friday 9:00 to 13:00.', source: 'faq.pdf · p.3' } },
      { x: 68, y: 73, icon: UserCheck, label: L('Escalate to human', 'Passer à un humain', 'تحويل لموظف'), tool: 'Hand-off', ms: 300, skip: true, skipWhy: 'confidence 0.94 ≥ 0.80', log: 'no human needed (94% sure ≥ 80%)', out: { skipped: true, reason: 'AI was confident enough' } },
      { x: 91, y: 50, icon: ClipboardList, label: L('Log & summary', 'Journal & résumé', 'سجل وملخص'), tool: 'CRM', ms: 350, log: 'call summary saved', out: { duration: '0:42', resolved: true, summary: 'Asked Friday hours. Answered from FAQ.' } },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]],
  },
  {
    id: 'ocr', tab: L('Invoice OCR', 'OCR de factures', 'قراءة الفواتير'), icon: ScanLine, color: '#fbbf24',
    title: L('Scanned invoice to ERP entry', 'Facture scannée vers saisie ERP', 'من فاتورة ممسوحة إلى قيد في ERP'),
    result: L('The supplier invoice was read, checked and posted to the ERP automatically.', 'La facture fournisseur a été lue, vérifiée et enregistrée dans l’ERP automatiquement.', 'تمت قراءة فاتورة المورّد والتحقق منها وتسجيلها في ERP تلقائياً.'), manual: '8 min',
    nodes: [
      { x: X5[0], y: zig(0), icon: Upload, label: L('Upload scan', 'Scan reçu', 'استلام الملف'), tool: 'Email · Files', ms: 250, log: 'invoice scan received', out: { file: 'scan_0381.pdf', pages: 1, source: 'email' } },
      { x: X5[1], y: zig(1), icon: ScanLine, label: L('Detect layout', 'Détecter la mise en page', 'تحليل التخطيط'), tool: 'Document reader', ms: 600, log: 'invoice layout found · 6 lines', out: { found: ['header', 'lines', 'totals'], lines: 6 } },
      { x: X5[2], y: zig(2), icon: FileSearch, label: L('Read text', 'Lire le texte', 'قراءة النص'), tool: 'Document reader', ms: 1100, log: 'text read with 98% accuracy', out: { words_read: 142, accuracy: '98%', language: 'French' } },
      { x: X5[3], y: zig(3), icon: ShieldCheck, label: L('Validate fields', 'Valider les champs', 'التحقق من الحقول'), tool: 'Rules + AI', ms: 700, log: 'totals correct · supplier known · no duplicate', out: { supplier: 'SARL El Amel', number: 'F-2025-118', total_dzd: 86400, checks: 'passed' } },
      { x: X5[4], y: zig(4), icon: Table2, label: L('Post to ERP', 'Envoyer à l’ERP', 'تسجيل في ERP'), tool: 'Accounting system', ms: 450, log: 'accounting entry #5521 created', out: { entry: 5521, account: '401 · Suppliers', status: 'posted' } },
    ],
    edges: linear(5),
  },
  {
    id: 'appt', tab: L('Appointments', 'Rendez-vous', 'المواعيد'), icon: CalendarCheck, color: '#34d399',
    title: L('Patient books an appointment', 'Un patient réserve un rendez-vous', 'مريض يحجز موعداً'),
    result: L('Booked, confirmed and reminded. The receptionist did not pick up the phone.', 'Réservé, confirmé et rappelé. La réception n’a pas décroché.', 'تم الحجز والتأكيد والتذكير دون أن ترد موظفة الاستقبال.'), manual: '5 min',
    nodes: [
      { x: X5[0], y: zig(0), icon: MessageCircle, label: L('Patient message', 'Message du patient', 'رسالة المريض'), tool: 'WhatsApp', ms: 250, log: 'patient asks for Thursday afternoon', out: { text: 'Hello, skin consultation Thursday afternoon?', service: 'dermatology' } },
      { x: X5[1], y: zig(1), icon: CalendarDays, label: L('Check agenda', 'Consulter l’agenda', 'فحص الأجندة'), tool: 'Calendar', ms: 500, log: 'Dr. Amel free Thu 14:30 and 16:00', out: { doctor: 'Dr. Amel', free_slots: ['Thu 14:30', 'Thu 16:00'] } },
      { x: X5[2], y: zig(2), icon: Clock, label: L('Offer slots', 'Proposer des créneaux', 'اقتراح المواعيد'), tool: 'AI assistant', ms: 700, log: '2 slots offered · patient chose 14:30', out: { offered: 2, selected: 'Thu 14:30' } },
      { x: X5[3], y: zig(3), icon: CalendarCheck, label: L('Confirm booking', 'Confirmer', 'تأكيد الحجز'), tool: 'Calendar + customers', ms: 450, log: 'booking #A-2207 confirmed', out: { booking: 'A-2207', status: 'confirmed', deposit: 'not required' } },
      { x: X5[4], y: zig(4), icon: Bell, label: L('Schedule reminder', 'Programmer le rappel', 'جدولة التذكير'), tool: 'Scheduler', ms: 300, log: 'reminders set · 24h and 2h before', out: { reminders: ['Wed 14:30', 'Thu 12:30'], channel: 'WhatsApp' } },
    ],
    edges: linear(5),
  },
  {
    id: 'rag', tab: L('Company knowledge', 'Savoir entreprise', 'معرفة الشركة'), icon: BookOpen, color: '#a78bfa',
    title: L('Ask your company documents', 'Interroger vos documents', 'اسأل مستندات شركتك'),
    result: L('A sourced answer from your own documents, with the exact page to check.', 'Une réponse sourcée depuis vos propres documents, avec la page exacte à vérifier.', 'إجابة موثقة من مستنداتك مع رقم الصفحة للتحقق.'), manual: '15 min',
    nodes: [
      { x: X5[0], y: zig(0), icon: MessageSquare, label: L('Employee question', 'Question employé', 'سؤال موظف'), tool: 'Team chat', ms: 200, log: 'question: return policy for unworn items', out: { question: 'What is our return policy for unworn items?', user: 'sales-team' } },
      { x: X5[1], y: zig(1), icon: Database, label: L('Search documents', 'Chercher dans les docs', 'البحث في المستندات'), tool: 'Document search', ms: 450, log: '12,480 passages searched in a blink', out: { documents_searched: 12480, best_matches: 8, time: '0.04 s' } },
      { x: X5[2], y: zig(2), icon: Layers, label: L('Rerank best matches', 'Classer les meilleurs', 'ترتيب أفضل النتائج'), tool: 'Best-match picker', ms: 600, log: '3 best passages kept', out: { kept: 3, best: 'returns-policy.pdf · p.2', score: 0.91 } },
      { x: X5[3], y: zig(3), icon: Sparkles, label: L('Write cited answer', 'Réponse avec sources', 'إجابة موثقة'), tool: 'AI', ms: 1100, log: 'answer written · 2 sources cited', out: { answer: 'Unworn items can be returned within 14 days.', citations: ['returns-policy.pdf p.2', 'terms.pdf p.7'] } },
      { x: X5[4], y: zig(4), icon: Activity, label: L('Log & learn', 'Journal & feedback', 'تسجيل وتحسين'), tool: 'Reports', ms: 250, log: 'answer saved · feedback requested', out: { logged: true, feedback: 'thumbs_up', coverage_gap: false } },
    ],
    edges: linear(5),
  },
];

const U = {
  n: L('Live workflows', 'Workflows en direct', 'مسارات عمل مباشرة'),
  h: L('Watch real automations run.', 'Voyez de vrais workflows tourner.', 'شاهد الأتمتة وهي تعمل.'),
  s: L('Pick a workflow and watch it run, step by step.', 'Choisissez un workflow et regardez-le s’exécuter, étape par étape.', 'اختر مسار عمل وشاهده يعمل خطوة بخطوة.'),
  run: L('Run workflow', 'Lancer', 'تشغيل'), again: L('Run again', 'Relancer', 'إعادة التشغيل'), running: L('Running', 'En cours', 'قيد التشغيل'), ok: L('Completed', 'Terminé', 'اكتمل'),
  log: L('Execution log', 'Journal d’exécution', 'سجل التنفيذ'), out: L('Step output', 'Sortie de l’étape', 'مخرجات الخطوة'), pick: L('Run the workflow, then click a step.', 'Lancez le workflow, puis cliquez sur une étape.', 'شغّل المسار ثم اضغط على خطوة.'),
  steps: L('Steps', 'Étapes', 'الخطوات'), auto: L('Automated', 'Automatisé', 'آلياً'), man: L('By hand', 'À la main', 'يدوياً'), skipped: L('Skipped', 'Ignoré', 'تم التخطي'), fast: L('2x speed', 'Vitesse 2x', 'سرعة 2x'),
  scroll: L('Swipe to see the whole workflow →', 'Faites défiler pour voir tout le workflow →', 'مرّر لرؤية المسار كاملاً ←'),
  illus: L('Simulated runs with sample data. Your workflows connect to your real tools.', 'Exécutions simulées avec des données d’exemple. Vos workflows se connectent à vos vrais outils.', 'تشغيل تجريبي ببيانات نموذجية. مساراتك تتصل بأدواتك الحقيقية.'),
  q: L('Want one of these for your business?', 'Un de ces workflows pour votre activité ?', 'تريد أحد هذه المسارات لنشاطك؟'), cta: L('Book a demo', 'Réserver une démo', 'احجز عرضاً'),
};

const W = 1000, H = 440, HALF = 88;
const pt = (n: WNode) => [n.x * (W / 100), n.y * (H / 100)] as const;
const edgePath = (a: WNode, b: WNode) => {
  const [ax, ay] = pt(a), [bx, by] = pt(b), sx = ax + HALF, ex = bx - HALF, dx = Math.max(40, (ex - sx) / 2);
  return `M${sx} ${ay} C${sx + dx} ${ay} ${ex - dx} ${by} ${ex} ${by}`;
};
const fmt = (ms: number) => (ms / 1000).toFixed(1) + 's';

type LogLine = { t: string; txt: string; kind: 'ok' | 'run' | 'skip' | 'done' };

export const WorkflowDemoSection: React.FC<{ onOpenConsultation: () => void; lang?: Language }> = ({ onOpenConsultation, lang = 'en' }) => {
  const t = (o: L3) => o[lang] || o.en;
  const [wi, setWi] = useState(0);
  const wf = WORKFLOWS[wi];
  const [st, setSt] = useState<number[]>([]);   // 0 idle · 1 running · 2 done · 3 skipped
  const [es, setEs] = useState<number[]>([]);   // 0 idle · 1 flowing · 2 done · 3 dead
  const [fast, setFast] = useState(false);
  const [status, setStatus] = useState<'idle' | 'running' | 'done'>('idle');
  const [simMs, setSimMs] = useState(0);
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const timers = useRef<number[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, margin: '0px 0px -30% 0px' });
  const reduce = useRef(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches).current;

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const total = useMemo(() => wf.nodes.reduce((s, n) => s + (n.skip ? 40 : n.ms), 0), [wf]);

  const start = useCallback(() => {
    clear();
    const nodes = wf.nodes, edges = wf.edges, sp = fast ? 2 : 1;
    setSt(nodes.map(() => 0)); setEs(edges.map(() => 0)); setSimMs(0); setStatus('running');
    let at = 150, sim = 0;
    const later = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms / sp)); };
    const stamp = (s: number) => `00:${(s / 1000).toFixed(2).padStart(5, '0')}`;
    const setAt = <T,>(arr: T[], i: number, v: T) => arr.map((x, k) => (k === i ? v : x));
    const addLog = (_l: LogLine) => {};

    if (reduce) {
      let s = 0; const ls: LogLine[] = [];
      nodes.forEach((n) => { s += n.skip ? 40 : n.ms; ls.push({ t: stamp(s), txt: n.log, kind: n.skip ? 'skip' : 'ok' }); });
      ls.push({ t: stamp(s), txt: 'workflow completed', kind: 'done' });
      setSt(nodes.map((n) => (n.skip ? 3 : 2))); setEs(edges.map((e) => (nodes[e[1]].skip || nodes[e[0]].skip ? 3 : 2))); setSimMs(s); setStatus('done');
      return;
    }

    nodes.forEach((n, i) => {
      const incoming = edges.map((e, k) => [e, k] as const).filter(([e]) => e[1] === i);
      const live = incoming.filter(([e]) => !nodes[e[0]].skip);
      if (live.length && !n.skip) { later(at, () => setEs((p) => live.reduce((a, [, k]) => setAt(a, k, 1), p))); at += 520; }
      const s0 = sim;
      if (n.skip) {
        later(at, () => { setEs((p) => incoming.reduce((a, [, k]) => setAt(a, k, 3), p)); setSt((p) => setAt(p, i, 3)); addLog({ t: stamp(s0 + 40), txt: n.log, kind: 'skip' }); });
        sim += 40; at += 420; return;
      }
      later(at, () => { setSt((p) => setAt(p, i, 1)); setEs((p) => live.reduce((a, [, k]) => setAt(a, k, 2), p)); addLog({ t: stamp(s0), txt: `▶ ${n.tool}`, kind: 'run' }); });
      const dur = 420 + n.ms * 0.55;
      at += dur; sim += n.ms; const s2 = sim;
      later(at, () => { setSt((p) => setAt(p, i, 2)); setSimMs(s2); addLog({ t: stamp(s2), txt: n.log, kind: 'ok' }); });
      at += 120;
    });
    const sEnd = sim;
    later(at, () => { addLog({ t: stamp(sEnd), txt: 'workflow completed', kind: 'done' }); setStatus('done'); });
  }, [wf, fast, reduce]);

  useEffect(() => { if (seen) start(); return clear; }, [seen, wi]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clear(), []);

  const doneCount = st.filter((x) => x === 2).length, activeCount = wf.nodes.filter((n) => !n.skip).length;
    const pct = status === 'done' ? 100 : Math.round((simMs / total) * 100);

  return (
    <section id="workflows" className="relative py-24 md:py-36 border-b border-white/[0.08]">
      <div className="absolute inset-0 pointer-events-none transition-[background] duration-700" style={{ background: `radial-gradient(900px circle at 70% 30%, ${wf.color}26, transparent 62%)` }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 md:mb-14 max-w-3xl">
          <p className="eyebrow">{t(U.n)}</p>
          <h2 className="mt-4 text-5xl sm:text-7xl font-semibold tracking-tight text-white">{t(U.h)}</h2>
          <p className="mt-5 text-lg text-slate-400">{t(U.s)}</p>
        </div>

        {/* Workflow tabs */}
        <div role="tablist" className="flex gap-2 overflow-x-auto pb-3 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none]">
          {WORKFLOWS.map((w, i) => (
            <button key={w.id} role="tab" aria-selected={i === wi} onClick={() => setWi(i)}
              className={`shrink-0 inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-all cursor-pointer ${i === wi ? 'text-white' : 'border-white/10 text-slate-400 hover:text-white hover:border-white/25'}`}
              style={i === wi ? { background: `${w.color}22`, borderColor: `${w.color}88`, boxShadow: `0 0 24px -6px ${w.color}` } : undefined}>
              <w.icon className="w-4 h-4" style={{ color: i === wi ? w.color : undefined }} />{t(w.tab)}
            </button>
          ))}
        </div>

        <div ref={box} className="mt-4 grid lg:grid-cols-12 gap-5">
          {/* Canvas */}
          <div className="lg:col-span-12 rounded-2xl border border-white/[0.1] bg-[#090b11] overflow-hidden flex flex-col shadow-[0_30px_100px_-30px_rgba(0,0,0,.9)]">
            <div className="flex flex-wrap items-center gap-3 px-4 sm:px-5 py-3 border-b border-white/[0.07]">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg" style={{ background: `${wf.color}22`, color: wf.color }}><wf.icon className="w-4 h-4" /></span>
              <div className="min-w-0 flex-1"><div className="text-[14px] font-semibold text-white truncate">{t(wf.title)}</div>
                <div className="mono text-[10px] tracking-wider uppercase mt-0.5" style={{ color: status === 'done' ? '#6ee7b7' : status === 'running' ? wf.color : '#6b7184' }}>
                  {status === 'running' ? <span className="inline-flex items-center gap-1.5"><Loader2 className="w-3 h-3 animate-spin" />{t(U.running)}</span> : status === 'done' ? <span className="inline-flex items-center gap-1.5"><Check className="w-3 h-3" />{t(U.ok)} · {fmt(total)}</span> : '—'}
                </div></div>
              <button onClick={() => setFast((f) => !f)} aria-pressed={fast} className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs cursor-pointer transition-colors ${fast ? 'border-white/30 text-white bg-white/10' : 'border-white/10 text-slate-400 hover:text-white'}`}><Zap className="w-3 h-3" />{t(U.fast)}</button>
              <button onClick={start} className="btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] cursor-pointer">
                {status === 'idle' ? <Play className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}{status === 'idle' ? t(U.run) : t(U.again)}
              </button>
            </div>

            <div className="overflow-x-auto [scrollbar-width:thin]" dir="ltr">
              <div className="relative min-w-[820px] lg:min-w-0" style={{ aspectRatio: `${W} / ${H}`, backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '22px 22px' }}>
                <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
                  {wf.edges.map(([a, b], k) => {
                    const d = edgePath(wf.nodes[a], wf.nodes[b]), s = es[k] || 0;
                    return (
                      <g key={`${wf.id}-${k}`}>
                        <path d={d} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" strokeDasharray={s === 3 ? '4 6' : undefined} />
                        {(s === 1 || s === 2) && <motion.path d={d} fill="none" stroke={wf.color} strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 / (fast ? 2 : 1), ease: 'easeOut' }} style={{ filter: `drop-shadow(0 0 5px ${wf.color})` }} />}
                        {s === 1 && <circle r="6" fill="#fff" style={{ filter: `drop-shadow(0 0 8px ${wf.color})` }}><animateMotion dur={`${0.5 / (fast ? 2 : 1)}s`} fill="freeze" path={d} /></circle>}
                      </g>
                    );
                  })}
                </svg>
                {wf.nodes.map((n, i) => {
                  const s = st[i] || 0, on = selectedNode === i;
                  return (
                    <div key={`${wf.id}-${i}`} role="button" tabIndex={0} aria-label={t(n.label)} aria-pressed={on}
                      onClick={() => setSelectedNode(i)}
                      onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelectedNode(i); } }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 text-start rounded-xl border px-3 py-2.5 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${(HALF * 2) / 10}%`, background: s === 1 ? `${wf.color}1f` : '#0e111a', opacity: s === 0 ? 0.55 : s === 3 ? 0.45 : 1,
                        borderColor: on ? wf.color : s === 1 ? wf.color : s === 2 ? 'rgba(110,231,183,.35)' : 'rgba(255,255,255,.1)', borderStyle: s === 3 ? 'dashed' : 'solid',
                        boxShadow: s === 1 ? `0 0 30px -4px ${wf.color}` : on ? `0 0 0 1px ${wf.color}` : 'none' }}>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0" style={{ background: `${wf.color}22`, color: wf.color }}><n.icon className="w-3.5 h-3.5" /></span>
                        <span className="ms-auto">
                          {s === 1 && <Loader2 className="w-3.5 h-3.5 animate-spin" style={{ color: wf.color }} />}
                          {s === 2 && <span className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-400/20 text-emerald-300"><Check className="w-2.5 h-2.5" /></span>}
                          {s === 3 && <span className="mono text-[8px] uppercase text-slate-500">{t(U.skipped)}</span>}
                        </span>
                      </div>
                      <div className="mt-2 text-[11.5px] leading-tight font-semibold text-white" dir="auto">{t(n.label)}</div>
                      <div className="mono mt-1 text-[9.5px] text-slate-500 truncate">{n.tool}</div>
                      <div className="mt-1.5 text-[10.5px] leading-snug text-slate-400 min-h-[2.6em] transition-opacity duration-500" style={{ opacity: s === 2 || s === 3 ? 1 : 0 }}>{s === 2 || s === 3 ? n.log : ''}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            {selectedNode !== null && wf.nodes[selectedNode] && (
              <div className="mx-4 mb-4 rounded-xl border border-blue-400/20 bg-blue-400/[0.05] p-4" aria-live="polite">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-semibold text-white">{t(wf.nodes[selectedNode].label)}</div>
                  <span className="mono text-[10px] uppercase tracking-wider text-blue-200">{wf.nodes[selectedNode].tool}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">Sample node output · illustrative data</p>
                <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-black/30 p-3 text-[11px] leading-relaxed text-slate-300">{JSON.stringify(wf.nodes[selectedNode].out, null, 2)}</pre>
              </div>
            )}
            <div className="sm:hidden px-4 pb-2 text-[11px] text-slate-500">{t(U.scroll)}</div>

            {/* Stats */}
            <div className="grid grid-cols-3 border-t border-white/[0.07] divide-x divide-white/[0.07] rtl:divide-x-reverse" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="px-4 sm:px-5 py-3.5"><div className="text-[11px] text-slate-500">{t(U.steps)}</div><div className="mt-1 text-xl font-semibold text-white tabular-nums" dir="ltr">{doneCount}/{activeCount}</div></div>
              <div className="px-4 sm:px-5 py-3.5"><div className="text-[11px] text-slate-500">{t(U.auto)}</div><div className="mt-1 text-xl font-semibold tabular-nums" style={{ color: wf.color }} dir="ltr">{fmt(simMs)}</div>
                <div className="mt-2 h-1 rounded-full bg-white/10 overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: wf.color }} /></div></div>
              <div className="px-4 sm:px-5 py-3.5"><div className="text-[11px] text-slate-500">{t(U.man)}</div><div className="mt-1 text-xl font-semibold text-slate-300 tabular-nums" dir="ltr">~{wf.manual}</div></div>
            </div>
          </div>

        </div>

        {/* Result */}
        <motion.div key={`${wf.id}-${status}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: status === 'done' ? 1 : 0.35, y: 0 }} transition={{ duration: 0.5 }}
          className="mt-5 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border px-5 py-4" style={{ borderColor: status === 'done' ? 'rgba(110,231,183,.3)' : 'rgba(255,255,255,.08)', background: status === 'done' ? 'rgba(52,211,153,.06)' : 'rgba(255,255,255,.02)' }}>
          <span className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-400/15 text-emerald-300 shrink-0"><Check className="w-4 h-4" /></span>
          <p className="flex-1 text-[15px] text-slate-100">{t(wf.result)}</p>
          <span className="mono text-[11px] text-slate-400 shrink-0 inline-flex items-center gap-2"><Target className="w-3.5 h-3.5" />{fmt(total)} vs ~{wf.manual}</span>
        </motion.div>

        <p className="mt-4 text-[12px] text-slate-500">{t(U.illus)}</p>

        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/10 pt-10">
          <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-white max-w-md">{t(U.q)}</p>
          <button onClick={onOpenConsultation} className="btn-primary inline-flex items-center gap-2 rounded-full px-8 py-4 cursor-pointer">{t(U.cta)}<ArrowRight className="w-4 h-4 rtl:rotate-180" /></button>
        </div>
      </div>
    </section>
  );
};
