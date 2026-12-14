import React, { useState, useEffect } from 'react';
import { X, Check, Calendar, Clock, ArrowRight, ShieldCheck, Mail, Building, User, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { BOOKING_EMAIL } from '../brand';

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
  const [phone, setPhone] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('ai-automation');
  const [projectDescription, setProjectDescription] = useState<string>('');
  const [preferredSlot, setPreferredSlot] = useState<string>('morning');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [sending, setSending] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);
  const [failReason, setFailReason] = useState<string>('');

  // Reset state when modal is opened afresh
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const triggerCelebrationConfetti = () => {
    const brandColors = ['#3b82f6', '#6366f1', '#3b82f6', '#10b981', '#38bdf8', '#fbbf24'];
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true); setFailed(false); setFailReason('');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${BOOKING_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New booking request from ${name} (DZYNAPSE website)`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
          name,
          phone,
          email,
          company: company || '-',
          service: selectedService,
          preferred_time: preferredSlot,
          timezone: 'Africa/Algiers (UTC+1)',
          project: projectDescription || '-',
          language: lang,
          page: window.location.href,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error(data.message || `HTTP ${res.status}`);
      setSubmitted(true);
      triggerCelebrationConfetti();
    } catch (err) {
      console.error('Booking email failed:', err);
      setFailReason(err instanceof Error ? err.message : String(err));
      setFailed(true);
    } finally {
      setSending(false);
    }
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
        className="relative w-full max-w-xl bg-[#06070b] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8"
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
              <div className="w-full h-full bg-[#06070b] rounded-full flex items-center justify-center text-emerald-400">
                <Check className="w-8 h-8 stroke-[2.5]" />
              </div>
            </motion.div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-800/80 text-emerald-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ar'
                    ? 'تم استلام الطلب'
                    : lang === 'fr'
                    ? 'Demande reçue'
                    : 'Request received'}
                </span>
              </div>
              <h4 className="text-xl font-bold text-white tracking-tight">
                {lang === 'ar'
                  ? 'تم استلام طلب الاستشارة'
                  : lang === 'fr'
                  ? 'Demande de consultation reçue'
                  : 'Consultation request received'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                {lang === 'ar'
                  ? `شكراً لك ${name || ''}! وصلنا طلب الحجز. سنتواصل معك على ${email} لتأكيد الموعد قريباً.`
                  : lang === 'fr'
                  ? `Merci ${name || ''} ! Nous avons bien reçu votre demande. Nous vous contactons sur ${email} pour confirmer l’horaire très bientôt.`
                  : `Thank you, ${name || 'there'}! We received your booking request. We will contact you at ${email} shortly to confirm the time.`}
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
                className="w-full sm:w-auto px-6 py-2 btn-primary text-white rounded-lg text-xs font-semibold cursor-pointer"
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
                <label className="block text-xs font-medium text-slate-300 mb-1">{lang === 'ar' ? 'الاسم الكامل' : lang === 'fr' ? 'Nom complet' : 'Full name'} *</label>
                <input type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{lang === 'ar' ? 'رقم الهاتف' : lang === 'fr' ? 'Téléphone' : 'Phone number'} *</label>
                <input type="tel" required autoComplete="tel" inputMode="tel" minLength={8} dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{lang === 'ar' ? 'البريد الإلكتروني' : lang === 'fr' ? 'Email' : 'Email'} *</label>
                <input type="email" required autoComplete="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{lang === 'ar' ? 'الشركة (اختياري)' : lang === 'fr' ? 'Entreprise (facultatif)' : 'Company (optional)'}</label>
                <input type="text" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {lang === 'ar'
                  ? 'ماذا تريد أن نؤتمت أو نبني؟ (اختياري)'
                  : lang === 'fr'
                  ? 'Que souhaitez-vous automatiser ou créer ? (facultatif)'
                  : 'What would you like to automate or build? (optional)'}
              </label>
              <textarea
                rows={3}
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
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
                    label: lang === 'ar' ? 'صباحاً (09:00 - 12:00)' : 'Morning (09:00–12:00 Algeria time, UTC+1)',
                  },
                  {
                    id: 'afternoon',
                    label: lang === 'ar' ? 'مساءً (14:00 - 18:00)' : 'Afternoon (14:00–18:00 Algeria time, UTC+1)',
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

            <p className="text-[11px] leading-relaxed text-slate-500">
              {lang === 'ar'
                ? 'تُرسل بيانات هذا الطلب عبر FormSubmit إلى بريد التواصل المعروض. لا ترسل معلومات حساسة؛ سنستخدم التفاصيل للرد على طلبك.'
                : lang === 'fr'
                ? 'Les informations de cette demande sont transmises via FormSubmit à notre adresse de contact. N’envoyez pas de données sensibles ; ces informations servent à répondre à votre demande.'
                : 'This request is emailed through FormSubmit to our contact inbox. Do not submit sensitive information; the details are used to respond to this enquiry.'}
            </p>
            {failed && (
              <p role="alert" className="text-xs text-red-300 bg-red-500/10 border border-red-400/30 rounded-lg px-3 py-2.5">
                {lang === 'ar' ? 'تعذّر إرسال الطلب. حاول مرة أخرى أو راسلنا مباشرة على ' : lang === 'fr' ? 'Envoi impossible. Réessayez ou écrivez-nous directement à ' : 'We could not send your request. Please try again or email us at '}
                <a className="underline" href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>
                {['localhost', '127.0.0.1'].includes(window.location.hostname) && failReason && (
                  <span className="block mt-1.5 text-[11px] text-red-200/80">Dev info: {failReason}</span>
                )}
              </p>
            )}
            <button
              type="submit"
              disabled={sending}
              className="w-full disabled:opacity-60 disabled:cursor-wait py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/20 mt-4 cursor-pointer"
            >
              <span>
                {sending
                  ? (lang === 'ar' ? 'جارٍ الإرسال…' : lang === 'fr' ? 'Envoi…' : 'Sending…')
                  : lang === 'ar'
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
