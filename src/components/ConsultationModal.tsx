import React, { useState } from 'react';
import { X, Check, Calendar, Clock, ArrowRight, ShieldCheck, Mail, Building, User } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'fr';
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('ai-automation');
  const [projectDescription, setProjectDescription] = useState<string>('');
  const [preferredSlot, setPreferredSlot] = useState<string>('morning');
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-xl bg-[#090d16] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-900/60">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              {lang === 'en' ? 'Schedule a Technical Discovery Call' : 'Réserver un Échange Technique'}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === 'en'
                ? '30-minute direct consultation with a Principal Software & AI Architect'
                : '30 minutes d’échange direct avec un architecte logiciel & IA'}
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
          <div className="p-8 sm:p-10 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-950/60 border border-emerald-800 rounded-full flex items-center justify-center mx-auto text-emerald-400">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white">
              {lang === 'en' ? 'Consultation Confirmed' : 'Rendez-vous Confirmé'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
              {lang === 'en'
                ? `Thank you, ${name || 'there'}! A Google Meet calendar invitation has been prepared for ${email}. We will review your project overview prior to our call.`
                : `Merci ${name || ''} ! Une invitation Google Meet vous a été envoyée à l’adresse ${email}. Nous étudierons votre projet avant notre échange.`}
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-lg text-xs font-semibold"
            >
              {lang === 'en' ? 'Done' : 'Terminer'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 max-h-[75vh] overflow-y-auto">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                {lang === 'en' ? 'Primary Topic of Interest' : 'Sujet Principal'}
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
              >
                <option value="ai-automation">
                  {lang === 'en'
                    ? 'AI Automation Systems (Customer Support & Operations)'
                    : 'Systèmes d’Automatisation IA (Support Client & Opérations)'}
                </option>
                <option value="websites">
                  {lang === 'en'
                    ? 'Custom High-Performance Website / Web Platform'
                    : 'Site Web Haute Performance / Plateforme Web'}
                </option>
                <option value="mobile">
                  {lang === 'en'
                    ? 'iOS / Android Mobile Application'
                    : 'Application Mobile iOS / Android'}
                </option>
                <option value="logiciel">
                  {lang === 'en'
                    ? 'Custom Logiciel, ERP or Desktop System'
                    : 'Logiciel Métier, ERP ou Système de Bureau'}
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {lang === 'en' ? 'Your Name' : 'Votre Nom'} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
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
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {lang === 'en' ? 'Company Name & Website' : 'Entreprise & Site Web'}
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Technologies · acme.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {lang === 'en'
                  ? 'Brief Project Overview or Problem Statement'
                  : 'Présentation Rapide du Projet ou Problème à Résoudre'}
              </label>
              <textarea
                rows={3}
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'e.g. We need to automate 4,000 monthly customer WhatsApp support requests and sync with our PostgreSQL database.'
                    : 'ex : Nous souhaitons automatiser 4 000 demandes de support WhatsApp par mois et synchroniser avec notre base PostgreSQL.'
                }
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                {lang === 'en' ? 'Preferred Call Window' : 'Créneau Préféré'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'morning', label: 'Morning (09:00 - 12:00 CET)' },
                  { id: 'afternoon', label: 'Afternoon (14:00 - 18:00 CET)' },
                ].map((slot) => (
                  <button
                    type="button"
                    key={slot.id}
                    onClick={() => setPreferredSlot(slot.id)}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                      preferredSlot === slot.id
                        ? 'bg-blue-600/20 border-blue-500 text-white'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/20 mt-4"
            >
              <span>{lang === 'en' ? 'Confirm Discovery Booking' : 'Confirmer le Rendez-vous'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
