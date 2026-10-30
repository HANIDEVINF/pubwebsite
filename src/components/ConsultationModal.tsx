import React, { useState, useEffect } from 'react';
import { X, Check, Calendar, Clock, ArrowRight, ShieldCheck, Mail, Building, User, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: Language;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  lang = 'en',
}) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('ai-automation');
  const [projectDescription, setProjectDescription] = useState<string>('');
  const [preferredSlot, setPreferredSlot] = useState<string>('morning');
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Reset state when modal is opened afresh
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const triggerCelebrationConfetti = () => {
    const brandColors = ['#8b5cf6', '#6366f1', '#3b82f6', '#10b981', '#38bdf8', '#fbbf24'];
    const totalCount = 180;
    const defaults = {
      origin: { y: 0.65 },
      zIndex: 100000,
    };

    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(totalCount * particleRatio),
      });
    };

    // Center layered burst
    fire(0.25, {
      spread: 28,
      startVelocity: 55,
      colors: brandColors,
    });
    fire(0.2, {
      spread: 60,
      colors: brandColors,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.85,
      colors: brandColors,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 28,
      decay: 0.92,
      scalar: 1.2,
      colors: brandColors,
    });
    fire(0.1, {
      spread: 130,
      startVelocity: 45,
      colors: brandColors,
    });

    // Side cannon celebratory bursts
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 60,
        origin: { x: 0.05, y: 0.7 },
        zIndex: 100000,
        colors: brandColors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 60,
        origin: { x: 0.95, y: 0.7 },
        zIndex: 100000,
        colors: brandColors,
      });
    }, 280);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    triggerCelebrationConfetti();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative w-full max-w-xl bg-[#090d16] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-900/60">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              {lang === 'ar'
                ? 'حجز جلسة استكشاف تقنية مباشرة'
                : lang === 'fr'
                ? 'Réserver un Échange Technique'
                : 'Schedule a Technical Discovery Call'}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === 'ar'
                ? 'جلسة استشارية مدتها 30 دقيقة مع كبير مهندسي البرمجيات والذكاء الاصطناعي'
                : lang === 'fr'
                ? '30 minutes d’échange direct avec un architecte logiciel & IA'
                : '30-minute direct consultation with a Principal Software & AI Architect'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="p-8 sm:p-10 text-center space-y-5"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 20 }}
              className="relative w-16 h-16 bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 rounded-full mx-auto shadow-lg shadow-emerald-500/25 flex items-center justify-center"
            >
              <div className="w-full h-full bg-[#090d16] rounded-full flex items-center justify-center text-emerald-400">
                <Check className="w-8 h-8 stroke-[2.5]" />
              </div>
            </motion.div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-800/80 text-emerald-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ar'
                    ? 'تم تأكيد الجلسة'
                    : lang === 'fr'
                    ? 'Session Confirmée'
                    : 'Session Confirmed'}
                </span>
              </div>
              <h4 className="text-xl font-bold text-white tracking-tight">
                {lang === 'ar'
                  ? 'تم جدولة اللقاء التقني بنجاح!'
                  : lang === 'fr'
                  ? 'Échange Technique Planifié !'
                  : 'Technical Discovery Scheduled!'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                {lang === 'ar'
                  ? `شكراً لك ${name || ''}! تم تجهيز دعوة Google Meet وإرسالها إلى ${email}. سنراجع ملخص مشروعك بدقة قبل اللقاء.`
                  : lang === 'fr'
                  ? `Merci ${name || ''} ! Une invitation Google Meet vous a été envoyée à l’adresse ${email}. Nous étudierons votre projet avant notre échange.`
                  : `Thank you, ${name || 'there'}! A Google Meet calendar invitation has been prepared for ${email}. We will review your project overview prior to our call.`}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={triggerCelebrationConfetti}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{lang === 'ar' ? 'احتفل مجدداً' : lang === 'fr' ? 'Fêter à nouveau' : 'Celebrate Again'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
              >
                {lang === 'ar' ? 'العودة للموقع' : lang === 'fr' ? 'Retour au site' : 'Return to Agency'}
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 max-h-[75vh] overflow-y-auto">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                {lang === 'ar' ? 'المجال أو الخدمة المطلوبة' : lang === 'fr' ? 'Sujet Principal' : 'Primary Topic of Interest'}
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
              >
                <option value="ai-automation">
                  {lang === 'ar'
                    ? 'أنظمة الأتمتة بالذكاء الاصطناعي (دعم العملاء والعمليات)'
                    : lang === 'fr'
                    ? 'Systèmes d’Automatisation IA (Support Client & Opérations)'
                    : 'AI Automation Systems (Customer Support & Operations)'}
                </option>
                <option value="websites">
                  {lang === 'ar'
                    ? 'منصة ويب مخصصة أو متجر تجارة إلكترونية فائق الأداء'
                    : lang === 'fr'
                    ? 'Site Web Haute Performance / Plateforme Web'
                    : 'Custom High-Performance Website / Web Platform'}
                </option>
                <option value="mobile">
                  {lang === 'ar'
                    ? 'تطبيق جوال أصيل وسريع لأنظمة iOS و Android'
                    : lang === 'fr'
                    ? 'Application Mobile iOS / Android'
                    : 'iOS / Android Mobile Application'}
                </option>
                <option value="logiciel">
                  {lang === 'ar'
                    ? 'برمجيات مكتبية مخصصة أو نظام ERP ومحاسبة'
                    : lang === 'fr'
                    ? 'Logiciel Métier, ERP ou Système de Bureau'
                    : 'Custom Logiciel, ERP or Desktop System'}
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {lang === 'ar' ? 'الاسم الكامل' : lang === 'fr' ? 'Votre Nom' : 'Your Name'} *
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
                  {lang === 'ar' ? 'البريد الإلكتروني المهني' : lang === 'fr' ? 'Email Professionnel' : 'Work Email'} *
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
                {lang === 'ar' ? 'اسم الشركة والموقع الإلكتروني' : lang === 'fr' ? 'Entreprise & Site Web' : 'Company Name & Website'}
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
                {lang === 'ar'
                  ? 'نبذة موجزة عن المشروع أو التحدي المطلوب حله'
                  : lang === 'fr'
                  ? 'Présentation Rapide du Projet ou Problème à Résoudre'
                  : 'Brief Project Overview or Problem Statement'}
              </label>
              <textarea
                rows={3}
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'مثال: نحتاج لأتمتة 4,000 استفسار شهرياً عبر واتساب وربطها مع قاعدة بيانات PostgreSQL ونظام ERP.'
                    : lang === 'fr'
                    ? 'ex : Nous souhaitons automatiser 4 000 demandes de support WhatsApp par mois et synchroniser avec notre base PostgreSQL.'
                    : 'e.g. We need to automate 4,000 monthly customer WhatsApp support requests and sync with our PostgreSQL database.'
                }
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                {lang === 'ar' ? 'الفترة الزمنية المفضلة للمكالمة' : lang === 'fr' ? 'Créneau Préféré' : 'Preferred Call Window'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    id: 'morning',
                    label: lang === 'ar' ? 'صباحاً (09:00 - 12:00)' : 'Morning (09:00 - 12:00 CET)',
                  },
                  {
                    id: 'afternoon',
                    label: lang === 'ar' ? 'مساءً (14:00 - 18:00)' : 'Afternoon (14:00 - 18:00 CET)',
                  },
                ].map((slot) => (
                  <button
                    type="button"
                    key={slot.id}
                    onClick={() => setPreferredSlot(slot.id)}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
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
              className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/20 mt-4 cursor-pointer"
            >
              <span>
                {lang === 'ar'
                  ? 'تأكيد حجز الجلسة الاستكشافية'
                  : lang === 'fr'
                  ? 'Confirmer le Rendez-vous'
                  : 'Confirm Discovery Booking'}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
};
