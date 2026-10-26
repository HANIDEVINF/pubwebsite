import React, { useState } from 'react';
import { Bot, Play, CheckCircle2, RefreshCw, Send, ArrowRight, ShieldCheck, Database, Layers } from 'lucide-react';

interface AIPlaygroundSectionProps {
  onOpenConsultation: () => void;
  lang: 'en' | 'fr';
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
    id: 'order-tracking',
    label: 'Order Tracking & Delivery',
    labelFr: 'Suivi de commande & livraison',
    query: 'Where is my order #KX-9204? Has it been dispatched yet?',
    queryFr: 'Où en est ma commande #KX-9204 ? Est-elle déjà expédiée ?',
    intent: 'Order Fulfillment Lookup',
    intentFr: 'Recherche Statut Commande',
    confidence: '99.4%',
    toolCall: 'erp_db.queryOrder({ id: "KX-9204" }) -> Status: Dispatched via DHL Express',
    response:
      'Hello Alex! Your order #KX-9204 was dispatched yesterday via DHL Express (Tracking: DHL-88392019). Current location: Leipzig Hub, expected delivery tomorrow by 2:00 PM. Would you like SMS updates sent to your phone?',
    responseFr:
      'Bonjour Alex ! Votre commande #KX-9204 a été expédiée hier via DHL Express (Suivi: DHL-88392019). Actuellement au hub de Leipzig, livraison estimée demain avant 14h. Souhaitez-vous recevoir des notifications par SMS ?',
    actionTaken: 'Autonomously resolved in 340ms · 0 human agent time spent',
    actionTakenFr: 'Résolu en autonomie en 340ms · 0 minute d’intervention humaine requise',
  },
  {
    id: 'billing-dispute',
    label: 'Duplicate Invoice Query',
    labelFr: 'Facture en double & comptabilité',
    query: 'I noticed a charge for invoice INV-4091 on both Visa and Bank Transfer. Can you verify?',
    queryFr: 'J’ai constaté un prélèvement pour la facture INV-4091 sur ma carte Visa et par virement. Pouvez-vous vérifier ?',
    intent: 'Financial Transaction Audit',
    intentFr: 'Audit de Transaction Financière',
    confidence: '98.8%',
    toolCall: 'stripe_gateway.auditCharges({ invoiceId: "INV-4091" }) -> Found 1 pending authorization, 1 settled transfer',
    response:
      'I audited invoice INV-4091: The bank transfer of €1,240.00 settled successfully this morning. The card transaction was an automatic temporary hold and has been automatically released back to your card ending in 4192. An updated statement has been sent to your email.',
    responseFr:
      'J’ai analysé la facture INV-4091 : le virement de 1 240,00 € a été validé ce matin. La transaction carte était une pré-autorisation temporaire qui a été automatiquement libérée sur votre carte finissant par 4192. Un relevé corrigé vous a été envoyé.',
    actionTaken: 'Executed Stripe release hook & issued reconciliation receipt',
    actionTakenFr: 'Exécution du webhook Stripe & émission du reçu de régularisation',
  },
  {
    id: 'custom-integration',
    label: 'API & Logiciel Support',
    labelFr: 'Support API & Logiciel',
    query: 'Can your AI system sync with our on-premise PostgreSQL database and SAP ERP?',
    queryFr: 'Votre système d’IA peut-il se connecter à notre base PostgreSQL sur site et à SAP ERP ?',
    intent: 'Technical Architecture Inquiry',
    intentFr: 'Question d’Architecture Technique',
    confidence: '99.1%',
    toolCall: 'knowledge_base.search({ query: "SAP ERP on-premise connector protocols" })',
    response:
      'Yes, absolutely. We architect hybrid connector bridges using encrypted TLS microservices or secure Webhook relays that integrate with on-premise PostgreSQL, SAP, and legacy ERPs without requiring public database port exposure. We also include full role-based access control (RBAC).',
    responseFr:
      'Oui, absolument. Nous concevons des passerelles sécurisées via des microservices TLS chiffrés ou des relais Webhook qui s’interfacent avec votre PostgreSQL local, SAP et vos ERP existants, sans ouvrir de port public non sécurisé, avec gestion fine des rôles (RBAC).',
    actionTaken: 'Queried engineering architecture specs & technical compliance sheet',
    actionTakenFr: 'Consultation des spécifications techniques et de la conformité',
  },
];

export const AIPlaygroundSection: React.FC<AIPlaygroundSectionProps> = ({
  onOpenConsultation,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'customer-service' | 'business-operations'>(
    'customer-service'
  );

  // Customer service state
  const [selectedQueryId, setSelectedQueryId] = useState<string>('order-tracking');
  const [customInput, setCustomInput] = useState<string>('');
  const [isSimulatingAgent, setIsSimulatingAgent] = useState<boolean>(false);
  const [simulatedResult, setSimulatedResult] = useState<CustomerSampleQuery | null>(
    CUSTOMER_QUERIES[0]
  );

  // Business operations state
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
    <section id="ai-systems" className="py-20 md:py-28 border-b border-slate-800/80 bg-[#06080d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 uppercase mb-3">
            <span>02. Live Simulation</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{lang === 'en' ? 'AI Systems in Action' : 'Systèmes d’IA en Action'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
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
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'customer-service'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-400 bg-slate-900 border border-slate-800 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>{lang === 'en' ? 'AI Customer Service Simulator' : 'Simulateur Support Client IA'}</span>
          </button>

          <button
            onClick={() => setActiveTab('business-operations')}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'business-operations'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-400 bg-slate-900 border border-slate-800 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{lang === 'en' ? 'Internal Operations Pipeline Simulator' : 'Simulateur Flux Opérationnel Interne'}</span>
          </button>
        </div>

        {/* Tab 1: Customer Service Agent Simulator */}
        {activeTab === 'customer-service' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/40 rounded-2xl border border-slate-800 p-6 sm:p-8">
            {/* Left Controls & Query Presets (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  {lang === 'en' ? 'Select a Real Customer Inquiry' : 'Sélectionnez une demande type client'}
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
                            ? 'bg-slate-800/90 border-blue-500/80 text-white shadow-sm'
                            : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="font-semibold text-slate-200">
                          {lang === 'en' ? q.label : q.labelFr}
                        </div>
                        <div className="text-xs text-slate-400 mt-1 line-clamp-1 italic">
                          "{lang === 'en' ? q.query : q.queryFr}"
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Input Form */}
              <form onSubmit={handleCustomSubmit} className="pt-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  {lang === 'en' ? 'Or Test Any Custom Question' : 'Ou testez votre propre question'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g. Can you cancel reservation #4812?'
                        : 'ex : Pouvez-vous annuler la réservation #4812 ?'
                    }
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    disabled={isSimulatingAgent || !customInput.trim()}
                    className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Ask Agent' : 'Tester'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Execution & Telemetry Window (7 cols) */}
            <div className="lg:col-span-7 bg-slate-950 rounded-xl border border-slate-800 p-5 sm:p-6 flex flex-col justify-between">
              {isSimulatingAgent ? (
                <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
                  <RefreshCw className="w-7 h-7 text-blue-400 animate-spin" />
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
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">
                        {lang === 'en' ? 'Intent' : 'Intention'} :
                      </span>
                      <span className="text-blue-400 font-mono">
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
                      {lang === 'en' ? 'Customer Inbound Query' : 'Message entrant client'}
                    </div>
                    <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-200">
                      "{lang === 'en' ? simulatedResult.query : simulatedResult.queryFr}"
                    </div>
                  </div>

                  {/* Automated Tool / Database Execution */}
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-mono mb-1 flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-blue-400" />
                      <span>{lang === 'en' ? 'Automated Logiciel Action' : 'Action Logicielle Exécutée'}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-black/60 border border-slate-800 text-xs font-mono text-slate-300 break-all">
                      <code>{simulatedResult.toolCall}</code>
                    </div>
                  </div>

                  {/* AI Agent Resolved Response */}
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-mono mb-1 flex items-center gap-1.5">
                      <Bot className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{lang === 'en' ? 'AI Agent Resolution' : 'Réponse Générée par l’IA'}</span>
                    </div>
                    <div className="p-4 rounded-lg bg-blue-950/20 border border-blue-900/50 text-xs sm:text-sm text-slate-100 leading-relaxed">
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
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between flex-wrap gap-4">
                <div className="text-xs text-slate-400">
                  {lang === 'en'
                    ? 'Deploy this autonomous agent on WhatsApp, Zendesk, or your website.'
                    : 'Déployez cet agent autonome sur WhatsApp, Zendesk ou votre site web.'}
                </div>
                <button
                  onClick={onOpenConsultation}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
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
          <div className="bg-slate-900/40 rounded-2xl border border-slate-800 p-6 sm:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {lang === 'en'
                    ? 'Automated Invoice & Document Extraction Pipeline'
                    : 'Pipeline Automatisé de Traitement de Factures & Documents'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {lang === 'en'
                    ? 'Watch an unstructured supplier PDF automatically extract, validate VAT & IBAN, and sync into accounting logiciel.'
                    : 'Observez l’extraction automatique d’un PDF fournisseur, le contrôle TVA/IBAN et la synchronisation avec le logiciel comptable.'}
                </p>
              </div>

              <button
                onClick={handleRunPipeline}
                disabled={isPipelineRunning}
                className="px-5 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 shrink-0 transition-all shadow-md shadow-blue-600/20"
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
                    ? 'bg-slate-900 border-blue-500/80 text-white'
                    : 'bg-slate-950/50 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold">01. INGEST</span>
                  {pipelineStep >= 1 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  {lang === 'en' ? 'Inbound PDF Ingested' : 'Ingestion du PDF'}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  invoice_acme_march.pdf received via email webhook.
                </div>
              </div>

              {/* Step 2 */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  pipelineStep >= 2
                    ? 'bg-slate-900 border-blue-500/80 text-white'
                    : 'bg-slate-950/50 border-slate-800 text-slate-500'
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
                  Total: €4,850.00 · VAT: FR82910 · IBAN: Verified
                </div>
              </div>

              {/* Step 3 */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  pipelineStep >= 3
                    ? 'bg-slate-900 border-blue-500/80 text-white'
                    : 'bg-slate-950/50 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold">03. AUDIT</span>
                  {pipelineStep >= 3 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  {lang === 'en' ? 'ERP Match & Compliance' : 'Contrôle ERP & Fraude'}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  PO #PO-941 matched. No duplicate invoice detected.
                </div>
              </div>

              {/* Step 4 */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  pipelineStep >= 4
                    ? 'bg-slate-900 border-emerald-500/80 text-white'
                    : 'bg-slate-950/50 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold">04. DISPATCH</span>
                  {pipelineStep >= 4 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  {lang === 'en' ? 'Logiciel & Slack Sync' : 'Synchro Logiciel & Slack'}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Payment queued in ERP. Finance alert posted in Slack.
                </div>
              </div>
            </div>

            {/* Total Telemetry Box */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Total Pipeline Duration:' : 'Durée Totale d’Exécution :'}
                </span>
                <span className="text-emerald-400 font-bold tabular-nums">740 ms</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400">
                  {lang === 'en' ? 'Manual Labor Saved:' : 'Temps Humain Économisé :'}
                </span>
                <span className="text-white font-bold">~ 18 minutes / invoice</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>SOC2 & GDPR Compliant Pipeline</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
