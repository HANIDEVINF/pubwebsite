import React, { useState } from 'react';
import { Calculator, TrendingUp, Clock, DollarSign, ArrowRight, ShieldCheck } from 'lucide-react';

interface ROICalculatorSectionProps {
  onOpenEstimator: () => void;
  lang: 'en' | 'fr';
}

export const ROICalculatorSection: React.FC<ROICalculatorSectionProps> = ({
  onOpenEstimator,
  lang,
}) => {
  const [monthlyTickets, setMonthlyTickets] = useState<number>(3500);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState<number>(35);
  const [hourlyWage, setHourlyWage] = useState<number>(38);

  // Math:
  // Avg AI deflection = 72%
  const deflectedTickets = Math.round(monthlyTickets * 0.72);
  // Avg time spent per ticket = 7 minutes
  const supportHoursSavedMonthly = Math.round((deflectedTickets * 7) / 60);
  // Back-office operations hours saved monthly (65% automation rate)
  const opsHoursSavedMonthly = Math.round(manualHoursPerWeek * 4.33 * 0.65);
  const totalHoursSavedMonthly = supportHoursSavedMonthly + opsHoursSavedMonthly;

  const monthlyFinancialSavings = Math.round(totalHoursSavedMonthly * hourlyWage);
  const annualSavings = monthlyFinancialSavings * 12;

  // Typical cost of bespoke AI automation system with maintenance amortized
  const estimatedCost = 14500;
  const roiMultiple = ((annualSavings - estimatedCost) / estimatedCost).toFixed(1);

  return (
    <section id="roi-calculator" className="py-20 md:py-28 border-b border-slate-800/80 bg-[#06080d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 uppercase mb-3">
            <span>04. Financial Impact</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{lang === 'en' ? 'Automation ROI Model' : 'Modèle de Rentabilité IA'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            {lang === 'en'
              ? 'Calculate Your Company’s Projected Operational Savings'
              : 'Calculez les Économies d’Automatisation de Votre Entreprise'}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {lang === 'en'
              ? 'See exactly how much payroll expense and human bottlenecks our AI customer service and custom logiciel eliminate each year.'
              : 'Évaluez précisément les charges salariales et les goulots d’étranglement que nos agents IA et logiciels sur-mesure suppriment chaque année.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900/40 rounded-2xl border border-slate-800/90 p-6 sm:p-10">
          {/* Left Inputs (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Input 1: Support Tickets */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span className="text-slate-200">
                  {lang === 'en'
                    ? 'Monthly Customer Support Tickets / Inquiries'
                    : 'Tickets de Support Client / Mois'}
                </span>
                <span className="font-mono text-blue-400 font-bold tabular-nums">
                  {monthlyTickets.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="30000"
                step="500"
                value={monthlyTickets}
                onChange={(e) => setMonthlyTickets(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>500 tickets</span>
                <span>30,000+ tickets</span>
              </div>
            </div>

            {/* Input 2: Manual Operations Hours */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span className="text-slate-200">
                  {lang === 'en'
                    ? 'Manual Operational Hours / Week (Invoicing, CRM, ERP)'
                    : 'Heures Manuelles / Semaine (Factures, CRM, Tableurs)'}
                </span>
                <span className="font-mono text-blue-400 font-bold tabular-nums">
                  {manualHoursPerWeek} hrs / week
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="120"
                step="5"
                value={manualHoursPerWeek}
                onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>5 hrs</span>
                <span>120 hrs</span>
              </div>
            </div>

            {/* Input 3: Staff Hourly Cost */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span className="text-slate-200">
                  {lang === 'en'
                    ? 'Average Loaded Employee Cost / Hour'
                    : 'Coût Horaire Chargé Moyen de l’Équipe'}
                </span>
                <span className="font-mono text-blue-400 font-bold tabular-nums">
                  €{hourlyWage} / hr
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="90"
                step="2"
                value={hourlyWage}
                onChange={(e) => setHourlyWage(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>€20/hr</span>
                <span>€90/hr</span>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-400">
              {lang === 'en'
                ? '*Calculated using industry benchmarks of 72% autonomous customer ticket resolution and 65% internal document & data entry automation.'
                : '*Basé sur les standards de 72% de résolution autonome du support et 65% d’automatisation des saisies et documents métier.'}
            </div>
          </div>

          {/* Right Computed Outcome Cards (6 cols) */}
          <div className="lg:col-span-6 bg-slate-950 rounded-xl border border-slate-800 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-mono font-semibold">
                {lang === 'en' ? 'Projected Annual Value' : 'Valeur Annuelle Estimée'}
              </span>
              <span className="text-xs font-mono text-emerald-400 font-semibold bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-900/60">
                +{roiMultiple}x ROI
              </span>
            </div>

            {/* Large Annual Saving Display */}
            <div>
              <div className="text-3xl sm:text-5xl font-black font-mono text-emerald-400 tabular-nums">
                €{annualSavings.toLocaleString()}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1">
                {lang === 'en'
                  ? 'Total direct annual operational payroll savings'
                  : 'Économies annuelles directes sur vos charges d’exploitation'}
              </div>
            </div>

            {/* Sub stats */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
                <div className="text-[11px] text-slate-400 font-mono uppercase">
                  {lang === 'en' ? 'Staff Hours Saved' : 'Heures Récupérées'}
                </div>
                <div className="text-xl font-bold font-mono text-white mt-0.5 tabular-nums">
                  {totalHoursSavedMonthly.toLocaleString()} hrs / mo
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
                <div className="text-[11px] text-slate-400 font-mono uppercase">
                  {lang === 'en' ? 'Response Latency' : 'Temps de Réponse'}
                </div>
                <div className="text-xl font-bold font-mono text-blue-400 mt-0.5">
                  &lt; 4 seconds
                </div>
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              onClick={onOpenEstimator}
              className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/20"
            >
              <span>
                {lang === 'en'
                  ? 'Request System Scope for this ROI'
                  : 'Obtenir un Devis Basé sur ce ROI'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
