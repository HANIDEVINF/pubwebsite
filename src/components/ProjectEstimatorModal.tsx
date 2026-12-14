import React, { useState } from 'react';
import { X, Check, ArrowRight, Sparkles, ShieldCheck, Send } from 'lucide-react';
import { Language } from '../types';
import { BOOKING_EMAIL, BRAND, CONTACT, intl } from '../brand';

interface ProjectEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: Language;
}

export const ProjectEstimatorModal: React.FC<ProjectEstimatorModalProps> = ({
  isOpen,
  onClose,
  lang = 'en',
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>(['ai-automation', 'websites']);
  const [scale, setScale] = useState<'startup' | 'smb' | 'enterprise'>('smb');
  const [timeline, setTimeline] = useState<'urgent' | 'standard' | 'flexible'>('standard');
  const [aiFeatures, setAiFeatures] = useState<string[]>([
    'customer-agent',
    'internal-ops',
  ]);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!isOpen) return null;

  const toggleService = (s: string) => {
    setSelectedServices((prev) =>
      prev.includes(s) ? prev.filter((item) => item !== s) : [...prev, s]
    );
  };

  const toggleAiFeature = (f: string) => {
    setAiFeatures((prev) =>
      prev.includes(f) ? prev.filter((item) => item !== f) : [...prev, f]
    );
  };

  // A reliable DZD quote requires reviewing scope, integrations and operating constraints.
  // Do not present invented currency conversions or automated prices as a formal quote.
  const estimatedWeeks =
    scale === 'startup' ? '3 – 5 weeks' : scale === 'smb' ? '6 – 8 weeks' : '10 – 14 weeks';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true); setFailed(false);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${BOOKING_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New project estimate request from ${companyName || email} (${BRAND.NAME} website)`,
          _replyto: email, _template: 'table', _captcha: 'false', _honey: '',
          email, company: companyName || '-', services: selectedServices.join(', '), scale, timeline,
          ai_features: aiFeatures.join(', '), budget_currency: 'DZD', estimate_range: 'Formal quote after scope review', estimated_duration: estimatedWeeks,
          notes: notes || '-', language: lang, page: window.location.href,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error(data.message || `HTTP ${res.status}`);
      setSubmitted(true);
    } catch (err) {
      console.error('Estimate request failed:', err);
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-[#06070b] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-900/60">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              {lang === 'en'
                ? 'Interactive Project Scope & Cost Estimator'
                : 'Configurateur de Périmètre & Estimation Budgétaire'}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === 'en'
                ? 'Select your components for an instant baseline quote and delivery timeline'
                : 'Sélectionnez vos besoins pour obtenir un chiffrage indicatif et un calendrier'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-950/60 border border-emerald-800 rounded-full flex items-center justify-center mx-auto text-emerald-400">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white">
              {lang === 'en' ? 'Estimate & Scope Received' : 'Demande d’Estimation Reçue'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              {lang === 'en'
                ? `Thank you! Our lead systems architect has received your specifications for ${companyName || 'your company'}. We will review your requirements and send a formal proposal to ${email} within 24 business hours.`
                : `Merci ! Notre architecte technique a bien reçu vos spécifications pour ${companyName || 'votre entreprise'}. Nous vous contacterons à l’adresse ${email} sous 24h ouvrées.`}
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-lg text-xs font-semibold"
            >
              {lang === 'en' ? 'Close Window' : 'Fermer la Fenêtre'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            {/* Step 1: Services */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                1. {lang === 'en' ? 'Select Required Engineering Pillars' : 'Sélectionnez les Piliers Requis'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'websites', label: 'Web Platform', labelFr: 'Plateforme Web' },
                  { id: 'mobile', label: 'Mobile Apps', labelFr: 'App Mobile' },
                  { id: 'logiciel', label: 'Custom Logiciel', labelFr: 'Logiciel Métier' },
                  { id: 'ai-automation', label: 'AI Automation', labelFr: 'Automatisation IA' },
                ].map((s) => {
                  const isChecked = selectedServices.includes(s.id);
                  return (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() => toggleService(s.id)}
                      className={`p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all text-left flex items-center justify-between ${
                        isChecked
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span>{lang === 'en' ? s.label : s.labelFr}</span>
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          isChecked ? 'bg-blue-600 border-blue-500 text-white' : 'border-slate-700'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Scale */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                2. {lang === 'en' ? 'Company Scale & Architecture Tier' : 'Taille de l’Entreprise'}
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'startup', label: 'Startup (1-15 staff)', labelFr: 'Startup (1-15)' },
                  { id: 'smb', label: 'Growth / SMB (15-200)', labelFr: 'PME (15-200)' },
                  { id: 'enterprise', label: 'Enterprise (200+)', labelFr: 'Entreprise (200+)' },
                ].map((tier) => (
                  <button
                    type="button"
                    key={tier.id}
                    onClick={() => setScale(tier.id as any)}
                    className={`p-3 rounded-xl border text-xs font-medium transition-all text-center ${
                      scale === tier.id
                        ? 'bg-blue-600/20 border-blue-500 text-white'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {lang === 'en' ? tier.label : tier.labelFr}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Delivery preference */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                3. {lang === 'en' ? 'Preferred delivery pace' : 'Délai souhaité'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'urgent', en: 'Urgent', fr: 'Urgent' },
                  { id: 'standard', en: 'Standard', fr: 'Standard' },
                  { id: 'flexible', en: 'Flexible', fr: 'Flexible' },
                ].map((option) => (
                  <button type="button" key={option.id} onClick={() => setTimeline(option.id as 'urgent' | 'standard' | 'flexible')}
                    aria-pressed={timeline === option.id}
                    className={`rounded-lg border px-3 py-2.5 text-xs transition-colors ${timeline === option.id ? 'border-blue-500 bg-blue-600/20 text-white' : 'border-slate-800 bg-slate-950/60 text-slate-400'}`}>
                    {lang === 'en' ? option.en : option.fr}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: AI Modules */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                3. {lang === 'en' ? 'AI Systems & Operational Modules' : 'Modules IA Spécifiques'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    id: 'customer-agent',
                    label: 'Autonomous Customer Service Bot (WhatsApp + Web)',
                    labelFr: 'Agent Support Client Autonome (WhatsApp & Web)',
                  },
                  {
                    id: 'internal-ops',
                    label: 'Document OCR & Invoice Extraction Pipeline',
                    labelFr: 'Extraction Automatisée de Documents & Factures',
                  },
                  {
                    id: 'erp-bridge',
                    label: 'Legacy Logiciel / SAP / PostgreSQL API Relay',
                    labelFr: 'Passerelle ERP / PostgreSQL & Logiciels Existants',
                  },
                  {
                    id: 'human-loop',
                    label: 'Human-in-the-Loop Audit & Guardrails Dashboard',
                    labelFr: 'Tableau de Supervision & Validation Humaine',
                  },
                ].map((feat) => {
                  const isChecked = aiFeatures.includes(feat.id);
                  return (
                    <button
                      type="button"
                      key={feat.id}
                      onClick={() => toggleAiFeature(feat.id)}
                      className={`p-3 rounded-xl border text-xs transition-all text-left flex items-center justify-between ${
                        isChecked
                          ? 'bg-slate-900 border-blue-500/80 text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="pr-2">{lang === 'en' ? feat.label : feat.labelFr}</span>
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          isChecked ? 'bg-blue-600 border-blue-500 text-white' : 'border-slate-700'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Transparent budget and timeline guidance */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase text-slate-400">
                  {lang === 'en' ? 'Budget' : 'Budget'}
                </div>
                <div className="text-lg font-bold font-mono text-emerald-400">
                  {lang === 'en' ? 'Quoted in DZD after scope review' : 'Devis en DZD après étude du périmètre'}
                </div>
                <p className="mt-1 text-[11px] text-slate-500">
                  {lang === 'en' ? 'This tool collects requirements; it does not generate a binding price.' : 'Cet outil recueille vos besoins ; il ne constitue pas un devis contractuel.'}
                </p>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono uppercase text-slate-400">
                  {lang === 'en' ? 'Indicative delivery window' : 'Délai indicatif'}
                </div>
                <div className="text-sm font-semibold font-mono text-white">{estimatedWeeks}</div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs text-slate-300 font-medium">
                {lang === 'en' ? 'Additional requirements or integrations' : 'Besoins complémentaires ou intégrations'}
              </label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
                placeholder={lang === 'en' ? 'Tell us about existing tools, integrations, constraints or priorities…' : 'Décrivez vos outils actuels, intégrations, contraintes ou priorités…'}
                className="w-full resize-y bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500" />
            </div>

            {/* Contact details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1">
                  {lang === 'en' ? 'Work Email' : 'Email Professionnel'} *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1">
                  {lang === 'en' ? 'Company Name' : 'Nom de l’Entreprise'}
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Acme Inc"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-500">
              {lang === 'ar'
                ? 'تُرسل بيانات المشروع عبر FormSubmit إلى بريد التواصل. لا تُدرج بيانات شخصية حساسة أو معلومات سرية.'
                : lang === 'fr'
                ? 'Les informations du projet sont transmises via FormSubmit à notre adresse de contact. N’incluez aucune donnée personnelle sensible ni information confidentielle.'
                : 'Project details are emailed through FormSubmit to our contact inbox. Do not include sensitive personal data or confidential business information.'}
            </p>
            {failed && (
              <div role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
                {lang === 'fr' ? 'L’envoi a échoué. Contactez-nous directement :' : lang === 'ar' ? 'تعذّر الإرسال. تواصلوا معنا مباشرة:' : 'Sending failed. Please contact us directly:'}{' '}
                <a className="underline" href={`https://wa.me/${intl(CONTACT.dev.phone)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>{' · '}
                <a className="underline" href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>
              </div>
            )}
            <button
              type="submit" disabled={sending}
              className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/20"
            >
              <Send className="w-4 h-4" />
              <span>
                {lang === 'en'
                  ? 'Request Formal Proposal with this Scope'
                  : 'Recevoir le Dossier de Spécification Détaillé'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
