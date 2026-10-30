import React, { useState } from 'react';
import { Calculator, TrendingUp, Clock, DollarSign, ArrowRight, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

interface ROICalculatorSectionProps {
  onOpenEstimator: () => void;
  lang?: Language;
}

export const ROICalculatorSection: React.FC<ROICalculatorSectionProps> = ({
  onOpenEstimator,
  lang = 'en',
}) => {
  const [monthlyTickets, setMonthlyTickets] = useState<number>(3500);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState<number>(35);
  const [hourlyWage, setHourlyWage] = useState<number>(38);

  const deflectedTickets = Math.round(monthlyTickets * 0.74);
  const supportHoursSavedMonthly = Math.round((deflectedTickets * 7) / 60);
  const opsHoursSavedMonthly = Math.round(manualHoursPerWeek * 4.33 * 0.65);
  const totalHoursSavedMonthly = supportHoursSavedMonthly + opsHoursSavedMonthly;

  const monthlyFinancialSavings = Math.round(totalHoursSavedMonthly * hourlyWage);
  const annualSavings = monthlyFinancialSavings * 12;

  const estimatedCost = 14500;
  const roiMultiple = ((annualSavings - estimatedCost) / estimatedCost).toFixed(1);

  return (
    <section id="roi-calculator" className="py-20 md:py-28 border-b border-white/[0.08] bg-[#07050d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-400 uppercase mb-3">
            <span>04. Financial Impact</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>
              {lang === 'ar'
                ? 'نموذج العائد على الاستثمار'
                : lang === 'fr'
                ? 'Modèle de Rentabilité IA'
                : 'Automation ROI Model'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            {lang === 'ar'
              ? 'احسب الوفر المالي والتشغيلي المتوقع لشركتك'
              : lang === 'fr'
              ? 'Calculez les Économies d’Automatisation de Votre Entreprise'
              : 'Calculate Your Company’s Projected Operational Savings'}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {lang === 'ar'
              ? 'تعرف بدقة على تكاليف التشغيل وساعات العمل اليدوية التي توفرها أنظمة أتمتة العملاء والتجارة الإلكترونية والبرمجيات المخصصة سنوياً.'
              : lang === 'fr'
              ? 'Évaluez précisément les charges salariales et les goulots d’étranglement que nos agents IA et logiciels sur-mesure suppriment chaque année.'
              : 'See exactly how much payroll expense and human bottlenecks our AI customer service, e-commerce automation, and custom logiciel eliminate each year.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0c0a17]/50 rounded-2xl border border-white/[0.08] p-6 sm:p-10">
          {/* Left Inputs (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Input 1: Support Tickets */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span className="text-slate-200">
                  {lang === 'ar'
                    ? 'استفسارات وطلبات دعم العملاء شهرياً'
                    : lang === 'fr'
                    ? 'Tickets de Support Client / Mois'
                    : 'Monthly Customer Support Tickets / Inquiries'}
                </span>
                <span className="font-mono text-violet-400 font-bold tabular-nums">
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
                className="w-full accent-violet-500 cursor-pointer"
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
                  {lang === 'ar'
                    ? 'ساعات العمل اليدوي أسبوعياً (فواتير، مخزون، إدخال بيانات)'
                    : lang === 'fr'
                    ? 'Heures Manuelles / Semaine (Factures, Stock, Tableurs)'
                    : 'Manual Operational Hours / Week (Invoicing, Stock, ERP)'}
                </span>
                <span className="font-mono text-violet-400 font-bold tabular-nums">
                  {manualHoursPerWeek} {lang === 'ar' ? 'ساعة / أسبوع' : 'hrs / week'}
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="120"
                step="5"
                value={manualHoursPerWeek}
                onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
                className="w-full accent-violet-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>5 {lang === 'ar' ? 'ساعات' : 'hrs'}</span>
                <span>120 {lang === 'ar' ? 'ساعة' : 'hrs'}</span>
              </div>
            </div>

            {/* Input 3: Staff Hourly Cost */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span className="text-slate-200">
                  {lang === 'ar'
                    ? 'متوسط تكلفة الموظف بالساعة'
                    : lang === 'fr'
                    ? 'Coût Horaire Chargé Moyen de l’Équipe'
                    : 'Average Loaded Employee Cost / Hour'}
                </span>
                <span className="font-mono text-violet-400 font-bold tabular-nums">
                  €{hourlyWage} / {lang === 'ar' ? 'ساعة' : 'hr'}
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="90"
                step="2"
                value={hourlyWage}
                onChange={(e) => setHourlyWage(Number(e.target.value))}
                className="w-full accent-violet-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>€20/{lang === 'ar' ? 'ساعة' : 'hr'}</span>
                <span>€90/{lang === 'ar' ? 'ساعة' : 'hr'}</span>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-400">
              {lang === 'ar'
                ? '*حسابات تقديرية معتمدة على معايير حل 74% من استفسارات الدعم آلياً و 65% لأتمتة إدخال البيانات والوثائق.'
                : lang === 'fr'
                ? '*Basé sur les standards de 74% de résolution autonome du support et 65% d’automatisation des saisies et documents métier.'
                : '*Calculated using industry benchmarks of 74% autonomous customer ticket resolution and 65% internal document & data entry automation.'}
            </div>
          </div>

          {/* Right Computed Outcome Cards (6 cols) */}
          <div className="lg:col-span-6 bg-black/60 rounded-xl border border-white/[0.08] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-mono font-semibold">
                {lang === 'ar' ? 'القيمة السنوية المتوقعة' : lang === 'fr' ? 'Valeur Annuelle Estimée' : 'Projected Annual Value'}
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
                {lang === 'ar'
                  ? 'إجمالي الوفر السنوي المباشر في تكاليف ورواتب التشغيل'
                  : lang === 'fr'
                  ? 'Économies annuelles directes sur vos charges d’exploitation'
                  : 'Total direct annual operational payroll savings'}
              </div>
            </div>

            {/* Sub stats */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <div className="text-[11px] text-slate-400 font-mono uppercase">
                  {lang === 'ar' ? 'ساعات العمل الموفرة' : lang === 'fr' ? 'Heures Récupérées' : 'Staff Hours Saved'}
                </div>
                <div className="text-xl font-bold font-mono text-white mt-0.5 tabular-nums">
                  {totalHoursSavedMonthly.toLocaleString()} {lang === 'ar' ? 'ساعة / شهر' : 'hrs / mo'}
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <div className="text-[11px] text-slate-400 font-mono uppercase">
                  {lang === 'ar' ? 'سرعة الاستجابة' : lang === 'fr' ? 'Temps de Réponse' : 'Response Latency'}
                </div>
                <div className="text-xl font-bold font-mono text-violet-400 mt-0.5">
                  &lt; 3.8 {lang === 'ar' ? 'ثوانٍ' : 'seconds'}
                </div>
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              onClick={onOpenEstimator}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-violet-600/25 cursor-pointer"
            >
              <span>
                {lang === 'ar'
                  ? 'طلب دراسة نطاق النظام لتحقيق هذا العائد'
                  : lang === 'fr'
                  ? 'Obtenir un Devis Basé sur ce ROI'
                  : 'Request System Scope for this ROI'}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
