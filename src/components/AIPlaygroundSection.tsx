import React, { useState } from 'react';
import { Bot, Play, CheckCircle2, RefreshCw, Send, ArrowRight, ShieldCheck, Database, Layers } from 'lucide-react';
import { Language } from '../types';

interface AIPlaygroundSectionProps {
  onOpenConsultation: () => void;
  lang?: Language;
}

interface CustomerSampleQuery {
  id: string;
  label: string;
  labelFr: string;
  query: string;
  queryFr: string;
  intent: string;
  intentFr: string;
  confidence: string;
  toolCall: string;
  response: string;
  responseFr: string;
  actionTaken: string;
  actionTakenFr: string;
}

const CUSTOMER_QUERIES: CustomerSampleQuery[] = [
  {
    id: 'tadjmeel-appointment',
    label: 'Tadjmeel Clinica Appointment Booking',
    labelFr: 'Prise de RDV Tadjmeel Clinica',
    query: 'Can I book a HydraFacial and laser consultation with Dr. Mansouri this Thursday in Algiers?',
    queryFr: 'Puis-je réserver un HydraFacial et une consultation laser avec le Dr Mansouri ce jeudi à Alger ?',
    intent: 'Doctor Schedule & Slot Reservation',
    intentFr: 'Réservation de Créneau Médecin',
    confidence: '99.6%',
    toolCall: 'tadjmeel_electron_api.checkSlots({ practitioner: "Dr. Mansouri", date: "2026-10-29", service: "HydraFacial" }) -> Available: 14:30',
    response:
      'Bonjour! Dr. Mansouri has a confirmed opening this Thursday at 2:30 PM at our clinic in Algiers. I have provisionally reserved this slot for your HydraFacial + Laser diagnostic. Would you like me to confirm your booking and send the clinic location to your WhatsApp?',
    responseFr:
      'Bonjour ! Le Dr Mansouri a un créneau disponible ce jeudi à 14h30 à notre clinique d’Alger. J’ai pré-réservé ce rendez-vous pour votre soin HydraFacial + diagnostic laser. Souhaitez-vous que je confirme et vous envoie la localisation sur WhatsApp ?',
    actionTaken: 'Synced directly with Receptionist & Doctor Electron Desktop Workspace in 280ms',
    actionTakenFr: 'Synchronisé avec le logiciel bureau Réceptionniste & Médecin en 280ms',
  },
  {
    id: 'allure-delivery',
    label: 'ALLURE HOMME 58-Wilaya COD Tracking',
    labelFr: 'Suivi Commande ALLURE 58 Wilayas',
    query: 'Where is my order #AL-8492 for the sartorial blazer shipped to Oran (31)?',
    queryFr: 'Où en est ma commande #AL-8492 pour le blazer sartorial expédié à Oran (31) ?',
    intent: 'Carrier Logistics & COD Verification',
    intentFr: 'Suivi Logistique & Paiement à la Livraison',
    confidence: '99.2%',
    toolCall: 'yalidine_carrier_api.track({ trackingId: "ZR-ORAN-8492" }) -> In Transit: Wilaya 31 (Oran Agence)',
    response:
      'Your sartorial navy blazer (#AL-8492) has arrived at the carrier agency in Oran (Wilaya 31). The delivery agent will contact you this afternoon for home handover with Cash on Delivery (COD) payment of 18,500 DZD.',
    responseFr:
      'Votre blazer sartorial bleu nuit (#AL-8492) est arrivé au hub d’Oran (Wilaya 31). Le livreur vous contactera cet après-midi pour la livraison à domicile avec règlement contre remboursement (18 500 DZD).',
    actionTaken: 'Queried Algerian carrier tracking webhook & updated store inventory',
    actionTakenFr: 'Interrogation du webhook transporteur & mise à jour du stock',
  },
  {
    id: 'dzd-erp-audit',
    label: 'Enterprise DZD ERP & G50 Fiscal Query',
    labelFr: 'Audit ERP DZD & Déclaration G50',
    query: 'What is our Q3 taxable turnover and TAP deduction on the Algerian G50 ledger?',
    queryFr: 'Quel est notre chiffre d’affaires imposable T3 et la TAP sur le livre fiscal G50 ?',
    intent: 'Fiscal Ledger & Accounting Telemetry',
    intentFr: 'Extraction Fiscale & Comptabilité G50',
    confidence: '98.9%',
    toolCall: 'erp_g50_engine.computeQuarterlyTax({ quarter: "Q3", currency: "DZD" }) -> CA: 14,850,000 DZD | TAP (1.5%): 222,750 DZD',
    response:
      'Q3 Taxable Ledger Summary: Gross commercial sales across our retail branches totaled 14,850,000 DZD. TAP liability at 1.5% is 222,750 DZD, and deductible VAT balance is 1,940,000 DZD. An official formatted G50 PDF report has been generated and queued for your accountant.',
    responseFr:
      'Récapitulatif Fiscal T3 : le chiffre d’affaires brut imposable s’élève à 14 850 000 DZD. La TAP (1,5%) ressort à 222 750 DZD et la TVA déductible à 1 940 000 DZD. La liasse fiscale officielle G50 au format PDF a été générée pour votre comptable.',
    actionTaken: 'Calculated compliant Algerian fiscal ledger in 420ms',
    actionTakenFr: 'Calcul de la liasse fiscale algérienne certifiée en 420ms',
  },
];

export const AIPlaygroundSection: React.FC<AIPlaygroundSectionProps> = ({
  onOpenConsultation,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'customer-service' | 'business-operations'>(
    'customer-service'
  );

  const [selectedQueryId, setSelectedQueryId] = useState<string>('tadjmeel-appointment');
  const [customInput, setCustomInput] = useState<string>('');
  const [isSimulatingAgent, setIsSimulatingAgent] = useState<boolean>(false);
  const [simulatedResult, setSimulatedResult] = useState<CustomerSampleQuery | null>(
    CUSTOMER_QUERIES[0]
  );

  const [pipelineStep, setPipelineStep] = useState<number>(0);
  const [isPipelineRunning, setIsPipelineRunning] = useState<boolean>(false);

  const handleSelectQuery = (q: CustomerSampleQuery) => {
    setSelectedQueryId(q.id);
    setIsSimulatingAgent(true);
    setTimeout(() => {
      setSimulatedResult(q);
      setIsSimulatingAgent(false);
    }, 450);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;

    setIsSimulatingAgent(true);
    setTimeout(() => {
      setSimulatedResult({
        id: 'custom',
        label: 'Custom Client Query',
        labelFr: 'Requête Personnalisée',
        query: customInput,
        queryFr: customInput,
        intent: 'Dynamic Client Intent Classification',
        intentFr: 'Classification Dynamique d’Intention',
        confidence: '98.5%',
        toolCall: `internal_router.executeAction({ prompt: "${customInput.slice(0, 30)}..." })`,
        response:
          `AI Agent successfully interpreted your inquiry ("${customInput}"). In production, this trigger executes bespoke logic, verifies client database permissions, and formulates a verified response in under 2 seconds.`,
        responseFr:
          `L'agent IA a analysé votre demande ("${customInput}"). En production, ce déclencheur exécute votre logique métier, interroge vos bases de données et formule une réponse certifiée en moins de 2 secondes.`,
        actionTaken: 'Executed autonomous intent pipeline with human fallback ready',
        actionTakenFr: 'Pipeline autonome exécuté avec relais humain prêt si nécessaire',
      });
      setIsSimulatingAgent(false);
    }, 600);
  };

  const handleRunPipeline = () => {
    if (isPipelineRunning) return;
    setIsPipelineRunning(true);
    setPipelineStep(1);

    setTimeout(() => setPipelineStep(2), 700);
    setTimeout(() => setPipelineStep(3), 1500);
    setTimeout(() => setPipelineStep(4), 2200);
    setTimeout(() => {
      setPipelineStep(5);
      setIsPipelineRunning(false);
    }, 2900);
  };

  return (
    <section id="ai-systems" className="py-20 md:py-28 border-b border-white/[0.08] bg-[#07050d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-400 uppercase mb-3">
            <span>03. Live Simulation</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{lang === 'en' ? 'AI Systems in Action' : 'Systèmes d’IA en Action'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            {lang === 'en'
              ? 'Autonomous AI Systems for Customer Support & Internal Operations'
              : 'Systèmes d’IA Autonomes : Support Client & Opérations Internes'}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {lang === 'en'
              ? 'Test our interactive simulation engine below to see how our custom AI automation systems resolve client requests in seconds and eliminate manual back-office tasks.'
              : 'Testez notre moteur de simulation ci-dessous pour voir comment nos systèmes d’IA résolvent les demandes clients en quelques secondes et éliminent le travail administratif répétitif.'}
          </p>
        </div>

        {/* Simulator Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            onClick={() => setActiveTab('customer-service')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'customer-service'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                : 'text-slate-400 bg-white/[0.03] border border-white/[0.08] hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>{lang === 'en' ? 'AI Customer Service Simulator' : 'Simulateur Support Client IA'}</span>
          </button>

          <button
            onClick={() => setActiveTab('business-operations')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'business-operations'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                : 'text-slate-400 bg-white/[0.03] border border-white/[0.08] hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{lang === 'en' ? 'Internal Operations Pipeline Simulator' : 'Simulateur Flux Opérationnel Interne'}</span>
          </button>
        </div>

        {/* Tab 1: Customer Service Agent Simulator */}
        {activeTab === 'customer-service' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0c0a17]/50 rounded-2xl border border-white/[0.08] p-6 sm:p-8">
            {/* Left Controls & Query Presets (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5 font-mono">
                  {lang === 'en' ? 'Select a Real Commercial Inquiry' : 'Sélectionnez une demande réelle'}
                </label>
                <div className="space-y-2">
                  {CUSTOMER_QUERIES.map((q) => {
                    const isSelected = selectedQueryId === q.id;
                    return (
                      <button
                        key={q.id}
                        onClick={() => handleSelectQuery(q)}
                        className={`w-full text-left p-3.5 rounded-xl text-xs sm:text-sm transition-all border ${
                          isSelected
                            ? 'bg-white/[0.08] border-violet-500/80 text-white shadow-lg shadow-violet-600/10'
                            : 'bg-black/40 border-white/[0.06] text-slate-300 hover:border-white/[0.15]'
                        }`}
                      >
                        <div className="font-semibold text-slate-100">
                          {lang === 'en' ? q.label : q.labelFr}
                        </div>
                        <div className="text-xs text-slate-400 mt-1 line-clamp-1 italic font-sans">
                          "{lang === 'en' ? q.query : q.queryFr}"
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Input Form */}
              <form onSubmit={handleCustomSubmit} className="pt-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                  {lang === 'en' ? 'Or Test Any Custom Inquiry' : 'Ou testez votre propre question'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g. Can I return unworn blazer in Mascara?'
                        : 'ex : Puis-je échanger un article à Mascara ?'
                    }
                    className="flex-1 bg-black/60 border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="submit"
                    disabled={isSimulatingAgent || !customInput.trim()}
                    className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Ask Agent' : 'Tester'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Execution & Telemetry Window (7 cols) */}
            <div className="lg:col-span-7 bg-black/60 rounded-xl border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between">
              {isSimulatingAgent ? (
                <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
                  <RefreshCw className="w-7 h-7 text-violet-400 animate-spin" />
                  <div className="text-sm font-mono text-slate-300">
                    {lang === 'en' ? 'Autonomous AI agent routing query...' : 'L’agent IA analyse la requête...'}
                  </div>
                  <div className="text-xs text-slate-500">
                    Detecting intent · Checking database credentials · Formulating response
                  </div>
                </div>
              ) : simulatedResult ? (
                <div className="space-y-5">
                  {/* Pipeline header info */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.08] text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white font-mono">
                        {lang === 'en' ? 'Intent' : 'Intention'} :
                      </span>
                      <span className="text-violet-400 font-mono">
                        {lang === 'en' ? simulatedResult.intent : simulatedResult.intentFr}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 font-mono">
                      <span>{lang === 'en' ? 'Confidence' : 'Confiance'}:</span>
                      <span className="text-emerald-400 font-bold tabular-nums">
                        {simulatedResult.confidence}
                      </span>
                    </div>
                  </div>

                  {/* Customer Message bubble */}
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-mono mb-1">
                      {lang === 'en' ? 'Inbound Customer Message' : 'Message entrant client'}
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs sm:text-sm text-slate-200">
                      "{lang === 'en' ? simulatedResult.query : simulatedResult.queryFr}"
                    </div>
                  </div>

                  {/* Automated Tool / Database Execution */}
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-mono mb-1 flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-violet-400" />
                      <span>{lang === 'en' ? 'Automated Logiciel / Database Action' : 'Action Logicielle / Base de Données'}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-black/90 border border-white/[0.08] text-xs font-mono text-slate-300 break-all">
                      <code>{simulatedResult.toolCall}</code>
                    </div>
                  </div>

                  {/* AI Agent Resolved Response */}
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-mono mb-1 flex items-center gap-1.5">
                      <Bot className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{lang === 'en' ? 'Autonomous AI Resolution' : 'Résolution par l’Agent IA'}</span>
                    </div>
                    <div className="p-4 rounded-xl bg-violet-950/20 border border-violet-800/40 text-xs sm:text-sm text-slate-100 leading-relaxed">
                      {lang === 'en' ? simulatedResult.response : simulatedResult.responseFr}
                    </div>
                  </div>

                  {/* Verification footer */}
                  <div className="flex items-center gap-2 pt-2 text-xs text-emerald-400 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? simulatedResult.actionTaken
                        : simulatedResult.actionTakenFr}
                    </span>
                  </div>
                </div>
              ) : null}

              {/* Bottom CTA within simulator */}
              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between flex-wrap gap-4">
                <div className="text-xs text-slate-400">
                  {lang === 'en'
                    ? 'Deploy this autonomous system on WhatsApp, Web storefronts, or custom ERPs.'
                    : 'Déployez cet agent autonome sur WhatsApp, vos sites e-commerce ou vos ERP.'}
                </div>
                <button
                  onClick={onOpenConsultation}
                  className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>{lang === 'en' ? 'Deploy for Your Business' : 'Déployer pour Votre Entreprise'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Internal Operations Pipeline Simulator */}
        {activeTab === 'business-operations' && (
          <div className="bg-[#0c0a17]/50 rounded-2xl border border-white/[0.08] p-6 sm:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {lang === 'en'
                    ? 'Automated Invoice & Document Extraction Pipeline'
                    : 'Pipeline Automatisé de Traitement de Factures & Documents'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {lang === 'en'
                    ? 'Watch an unstructured supplier PDF automatically extract, validate VAT & IBAN, and sync into Algerian DZD accounting logiciel.'
                    : 'Observez l’extraction automatique d’un PDF fournisseur, le contrôle TVA/IBAN et la synchronisation avec le logiciel comptable en DZD.'}
                </p>
              </div>

              <button
                onClick={handleRunPipeline}
                disabled={isPipelineRunning}
                className="px-5 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shrink-0 transition-all shadow-lg shadow-violet-600/20"
              >
                {isPipelineRunning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{lang === 'en' ? 'Executing Pipeline...' : 'Exécution en cours...'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Run Live Automation' : 'Lancer l’Automatisation'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Pipeline Step Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Step 1 */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  pipelineStep >= 1
                    ? 'bg-white/[0.06] border-violet-500/80 text-white'
                    : 'bg-black/30 border-white/[0.06] text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold">01. INGEST</span>
                  {pipelineStep >= 1 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  {lang === 'en' ? 'Inbound PDF Ingested' : 'Ingestion du PDF'}
                </div>
                <div className="text-xs text-slate-400 mt-1 font-mono">
                  bon_livraison_oran.pdf received via webhook.
                </div>
              </div>

              {/* Step 2 */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  pipelineStep >= 2
                    ? 'bg-white/[0.06] border-violet-500/80 text-white'
                    : 'bg-black/30 border-white/[0.06] text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold">02. OCR & LLM</span>
                  {pipelineStep >= 2 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  {lang === 'en' ? 'Smart Data Extraction' : 'Extraction Intelligente'}
                </div>
                <div className="text-xs text-slate-400 mt-1 font-mono">
                  Total: 245,000 DZD · NIF/NIS: Verified · Stock: 40 Units
                </div>
              </div>

              {/* Step 3 */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  pipelineStep >= 3
                    ? 'bg-white/[0.06] border-violet-500/80 text-white'
                    : 'bg-black/30 border-white/[0.06] text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold">03. AUDIT</span>
                  {pipelineStep >= 3 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  {lang === 'en' ? 'G50 Ledger Audit' : 'Contrôle G50 & Magasinier'}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  PO #BL-2026 matched against warehouse stock.
                </div>
              </div>

              {/* Step 4 */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  pipelineStep >= 4
                    ? 'bg-white/[0.06] border-emerald-500/80 text-white'
                    : 'bg-black/30 border-white/[0.06] text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold">04. DISPATCH</span>
                  {pipelineStep >= 4 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  {lang === 'en' ? 'Logiciel & WhatsApp Sync' : 'Synchro Logiciel & WhatsApp'}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Stock incremented in ERP. Manager notified on WhatsApp.
                </div>
              </div>
            </div>

            {/* Total Telemetry Box */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Total Pipeline Duration:' : 'Durée Totale d’Exécution :'}
                </span>
                <span className="text-emerald-400 font-bold tabular-nums">680 ms</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Manual Labor Saved:' : 'Temps Humain Économisé :'}
                </span>
                <span className="text-white font-bold">~ 22 minutes / invoice</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-violet-400" />
                <span>Encrypted & Compliant Pipeline</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
