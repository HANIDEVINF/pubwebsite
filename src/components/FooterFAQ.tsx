import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, ShieldCheck, Database, Cpu, Clock, Code2, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface FAQItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  question: { en: string; fr: string; ar: string };
  answer: { en: string; fr: string; ar: string };
  category: { en: string; fr: string; ar: string };
}

const FAQS: FAQItem[] = [
  {
    id: 'faq-security',
    icon: ShieldCheck,
    category: {
      en: 'Security & Privacy',
      fr: 'Sécurité & Confidentialité',
      ar: 'الأمان والخصوصية',
    },
    question: {
      en: 'How do you safeguard proprietary business, patient, and financial data?',
      fr: 'Comment protégez-vous nos données sensibles, patientèle et informations financières ?',
      ar: 'كيف تحمون البيانات الحساسة للمؤسسة وسجلات المرضى والبيانات المالية؟',
    },
    answer: {
      en: 'We architect isolated, enterprise-grade cloud environments with zero data retention policies. Your PostgreSQL/ERP database records, financial ledgers, and client WhatsApp conversations are never used to train public foundation models. All data is encrypted in transit with TLS 1.3 and at rest with AES-256, in line with Algerian Law 18-07 on the protection of personal data.',
      fr: 'Nous déployons des environnements cloud dédiés et isolés avec politique de rétention zéro. Vos enregistrements de bases de données PostgreSQL/ERP, données comptables et conversations WhatsApp ne sont jamais utilisés pour entraîner des modèles publics. Toutes les données sont chiffrées en transit (TLS 1.3) et au repos (AES-256), conformément à la loi algérienne 18-07 relative à la protection des données personnelles.',
      ar: 'نقوم بهندسة بيئات سحابية معزولة ومخصصة لكل مؤسسة مع سياسة صارمة لعدم استخدام البيانات في التدريب. لا يتم استخدام سجلات قواعد بيانات PostgreSQL أو ERP أو الدفاتر المحاسبية أو محادثات واتساب لتدريب النماذج العامة. جميع البيانات مشفرة بالكامل أثناء النقل (TLS 1.3) وأثناء التخزين (AES-256) وفق أعلى معايير الأمان العالمية وفقاً للقانون الجزائري 18-07 لحماية المعطيات الشخصية.',
    },
  },
  {
    id: 'faq-integration',
    icon: Database,
    category: {
      en: 'System Integration',
      fr: 'Intégration Systèmes',
      ar: 'التكامل والربط المؤسسي',
    },
    question: {
      en: 'Can the automation workflows integrate directly with our legacy ERP and WhatsApp?',
      fr: 'Vos flux automatisés peuvent-ils s’interfacer avec notre ERP existant et WhatsApp ?',
      ar: 'هل يمكن لأنظمة الأتمتة الاتصال مباشرة بنظام الـ ERP وواتساب الحالي لدينا؟',
    },
    answer: {
      en: 'Yes. We construct production-ready REST/gRPC API bridges, resilient webhook listeners, and background worker queues (Redis, BullMQ, Celery) that connect directly to your existing systems. Whether you operate on WhatsApp Business Cloud API, Shopify Plus, an on-premise PostgreSQL/MySQL database, or a custom desktop ERP, we bridge systems without forcing you to rewrite your core software.',
      fr: 'Absolument. Nous concevons des passerelles API REST/gRPC, des écouteurs webhooks résilients et des files de traitement asynchrones (Redis, BullMQ) connectés directement à votre écosystème. Que vous utilisiez l’API WhatsApp Business Cloud, Shopify Plus, une base locale PostgreSQL/MySQL ou un ERP propriétaire, nous unifions l’ensemble sans remplacer vos outils en place.',
      ar: 'نعم بكل تأكيد. نبني جسور برمجية متطورة عبر واجهات REST و gRPC ومستمعات Webhooks وقوائم مهام خلفية سريعة (Redis و Celery) ترتبط مباشرة بأنظمتكم القائمة. سواء كنتم تستخدمون WhatsApp Business Cloud API أو قواعد بيانات PostgreSQL محلية أو نظام إدارة فواتير مخصص، ندمج كل شيء بسلاسة تامة.',
    },
  },
  {
    id: 'faq-guardrails',
    icon: Cpu,
    category: {
      en: 'Reliability & Guardrails',
      fr: 'Fiabilité & Garde-fous',
      ar: 'الموثوقية والضوابط الصارمة',
    },
    question: {
      en: 'How do you eliminate AI hallucinations and keep answers reliable?',
      fr: 'Comment évitez-vous les hallucinations de l’IA et garantissez-vous des réponses fiables ?',
      ar: 'كيف تمنعون هلوسة الذكاء الاصطناعي وتضمنون إجابات دقيقة وموثوقة؟',
    },
    answer: {
      en: 'We implement deterministic function-calling, strict schema-grounded Retrieval-Augmented Generation (RAG), and dual-layer validation guardrails. The AI cannot invent prices, medical advice, or inventory availability—it can only surface data verified in real-time by your database. Any anomalous or out-of-scope inquiry triggers an automated instant escalation to your human staff with full conversational context.',
      fr: 'Nous appliquons des appels de fonctions déterministes, une architecture RAG ancrée sur vos schémas de données audités et des garde-fous de validation stricts. Le moteur ne peut inventer ni prix, ni diagnostic médical, ni stock disponible : il consulte exclusivement vos bases en temps réel. En cas de doute, la demande est escaladée immédiatement à vos équipes avec tout l’historique.',
      ar: 'نطبق تقنيات استدعاء الدوال الحتمي وهندسة RAG المرتبطة بقواعد بياناتكم المدققة وضوابط تحقق مزدوجة. لا يمكن للذكاء الاصطناعي اختلاق أسعار أو نصائح طبية أو معلومات مخزون غير موجودة، بل يستعلم حصريًا من بياناتكم المحدثة. وعند وجود استفسار غير اعتيادي، يتم تحويل العميل فورًا للموظف البشري مع سياق المحادثة كاملاً.',
    },
  },
  {
    id: 'faq-timeline',
    icon: Clock,
    category: {
      en: 'Deployment Timeline',
      fr: 'Délais de Livraison',
      ar: 'الجدول الزمني للتسليم',
    },
    question: {
      en: 'What is the implementation timeline from architecture discovery to production?',
      fr: 'Quel est le calendrier de déploiement entre l’étude préliminaire et la production ?',
      ar: 'كم يستغرق نشر النظام وبدء تشغيله في بيئة الإنتاج الفعلية؟',
    },
    answer: {
      en: 'Standard enterprise automation pipelines and web platform rollouts typically take 2 to 4 weeks. Week 1 is dedicated to technical architecture, API schema mapping, and security auditing. Week 2 delivers sandbox prototype testing with real data. Week 3 runs staged pilot traffic under human supervision. Week 4 executes production switchover with automated health monitors and SLA guarantees.',
      fr: 'Le déploiement complet d’une infrastructure d’automatisation ou d’une plateforme web nécessite généralement 2 à 4 semaines. Semaine 1 : cadrage architectural, cartographie API et audit de sécurité. Semaine 2 : prototype fonctionnel en bac à sable. Semaine 3 : phase pilote sous contrôle humain. Semaine 4 : bascule en production avec supervision 24/7 et garanties de SLA.',
      ar: 'يستغرق نشر الأنظمة المؤسسية من أسبوعين إلى 4 أسابيع عادة. الأسبوع 1: التخطيط المعماري وتدقيق الأمان وربط الـ APIs. الأسبوع 2: بناء واختبار النموذج الأولي التجريبي. الأسبوع 3: التشغيل التجريبي المراقب مع فريقكم. الأسبوع 4: الإطلاق الكامل في بيئة الإنتاج مع مراقبة مستمرة وضمانات اتفاقية مستوى الخدمة SLA.',
    },
  },
  {
    id: 'faq-ownership',
    icon: Code2,
    category: {
      en: 'IP & Code Ownership',
      fr: 'Propriété Intellectuelle (IP)',
      ar: 'ملكية الشيفرة والمصدر',
    },
    question: {
      en: 'Do we own the full source code and workflows after project delivery?',
      fr: 'Sommes-nous propriétaires à 100% du code source et des workflows livrés ?',
      ar: 'هل نمتلك كامل الشيفرة المصدرية والبنية التحتية بعد التسليم؟',
    },
    answer: {
      en: 'Yes. 100% intellectual property ownership of the codebase, orchestration workflows, database schemas, and documentation is transferred entirely to your organization upon final delivery. We push clean Git repositories and self-hostable Docker configurations to your private infrastructure with zero vendor lock-in or recurring license fees.',
      fr: 'Oui. La totalité de la propriété intellectuelle (code source, workflows d’orchestration, schémas de bases de données et documentation technique) vous est cédée dès la livraison finale. Nous vous remettons des dépôts Git propres et des conteneurs Docker auto-hébergeables sur vos propres serveurs, sans abonnement captif.',
      ar: 'نعم. تنتقل الملكية الفكرية الكاملة لجميع الشيفرات المصدرية وأنظمة الأتمتة ومخططات قواعد البيانات وتكوينات Docker إلى مؤسستكم فور التسليم، مع إمكانية الاستضافة الذاتية الكاملة ودون أي اشتراكات متكررة أو قيود تبعية.',
    },
  },
];

interface FooterFAQProps {
  onOpenConsultation: () => void;
  lang?: Language;
}

export const FooterFAQ: React.FC<FooterFAQProps> = ({ onOpenConsultation, lang = 'en' }) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-security': true, // Open first item by default for immediate preview
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleExpandAll = () => {
    const allOpen: Record<string, boolean> = {};
    FAQS.forEach((faq) => {
      allOpen[faq.id] = true;
    });
    setOpenIds(allOpen);
  };

  const handleCollapseAll = () => {
    setOpenIds({});
  };

  const isAllOpen = FAQS.every((faq) => openIds[faq.id]);

  const getLocalized = (field: { en: string; fr: string; ar: string }) => {
    if (lang === 'ar') return field.ar;
    if (lang === 'fr') return field.fr;
    return field.en;
  };

  return (
    <div className="border-b border-white/[0.08] pb-12 mb-12">
      {/* FAQ Header with Unboxed Anti-Slop Typography */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-violet-400 tracking-wider uppercase mb-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              {lang === 'ar'
                ? 'الأسئلة الشائعة للمؤسسات'
                : lang === 'fr'
                ? 'Foire Aux Questions'
                : 'Enterprise FAQ'}
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">
              {lang === 'ar'
                ? 'الهندسة المعمارية والأمان'
                : lang === 'fr'
                ? 'Architecture & Sécurité'
                : 'Architecture & Production FAQ'}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {lang === 'ar'
              ? 'الأسئلة الأكثر تكراراً حول أنظمة الذكاء الاصطناعي للمؤسسات'
              : lang === 'fr'
              ? 'Questions Fréquentes sur Nos Déploiements IA'
              : 'Frequently Asked Questions About Enterprise AI'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mt-1 leading-relaxed">
            {lang === 'ar'
              ? 'إجابات واضحة ودقيقة حول سيادة البيانات، والتكامل مع أنظمة الـ ERP، وضوابط تفادي الهلوسة، ونقل الملكية الفكرية الكاملة.'
              : lang === 'fr'
              ? 'Réponses transparentes sur la souveraineté des données, l’intégration ERP, la fiabilité des réponses et la propriété du code.'
              : 'Clear answers regarding data sovereignty, system integration, anti-hallucination guardrails, and full IP ownership.'}
          </p>
        </div>

        {/* Global Expand / Collapse Control */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={isAllOpen ? handleCollapseAll : handleExpandAll}
            className="text-xs font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900/60 transition-colors cursor-pointer"
          >
            {isAllOpen
              ? lang === 'ar'
                ? 'طي الكل'
                : lang === 'fr'
                ? 'Tout replier'
                : 'Collapse All'
              : lang === 'ar'
              ? 'توسيع الكل'
              : lang === 'fr'
              ? 'Tout déplier'
              : 'Expand All'}
          </button>
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {FAQS.map((faq, index) => {
          const isOpen = !!openIds[faq.id];
          const IconComponent = faq.icon;

          return (
            <div
              key={faq.id}
              className={`rounded-xl border transition-all overflow-hidden ${
                isOpen
                  ? 'bg-slate-900/80 border-slate-700 shadow-lg shadow-violet-950/20'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Question Trigger Header */}
              <button
                type="button"
                onClick={() => toggleItem(faq.id)}
                aria-expanded={isOpen}
                className="w-full p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4 text-left rtl:text-right cursor-pointer transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? 'bg-violet-950/80 border-violet-700/80 text-violet-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                      <span>0{index + 1}.</span>
                      <span>{getLocalized(faq.category)}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-white tracking-tight mt-0.5 block">
                      {getLocalized(faq.question)}
                    </span>
                  </div>
                </div>

                <div
                  className={`p-1 rounded-md text-slate-400 transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-violet-400' : ''
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {/* Collapsible Answer Body */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: 'auto',
                      opacity: 1,
                      transition: {
                        height: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.22, delay: 0.05 },
                      },
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                      transition: {
                        height: { duration: 0.2, ease: [0.7, 0, 0.84, 0] },
                        opacity: { duration: 0.15 },
                      },
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-5 pt-1 sm:px-5 sm:pb-6 sm:pl-16 rtl:sm:pl-5 rtl:sm:pr-16 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60">
                      {getLocalized(faq.answer)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Trust Sign-off & Direct Consultation Callout */}
      <div className="mt-6 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
        <div>
          <span>
            {lang === 'ar'
              ? 'هل لديكم متطلبات أمان أو معايير امتثال خاصة أو شبكة افتراضية خاصة (VPC)؟'
              : lang === 'fr'
              ? 'Vous avez des contraintes de conformité spécifiques ou de VPC privé ?'
              : 'Have a unique security compliance requirement or private VPC setup?'}
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenConsultation}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors cursor-pointer"
        >
          <span>
            {lang === 'ar'
              ? 'تحدث مباشرة مع كبير مهندسي الأنظمة لدينا'
              : lang === 'fr'
              ? 'Échanger avec notre Architecte Technique'
              : 'Speak with our Principal Architect'}
          </span>
          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
};
