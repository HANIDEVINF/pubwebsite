import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { SimulatorSection } from './components/SimulatorSection';
import { SavingsSection } from './components/SavingsSection';
import { ProjectEstimatorModal } from './components/ProjectEstimatorModal';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { AICoreCanvas } from './components/3d/AICoreCanvas';
import { CustomCursor } from './components/ui/CustomCursor';
import { useLenis } from './hooks/useLenis';
import { AISystemsSection } from './components/AISystemsSection';
import { ProcessSection } from './components/ProcessSection';
import { TrustSection } from './components/TrustSection';
import { ContactSection } from './components/ContactSection';
import { Intro } from './components/ui/Intro';
import { INITIAL_PROJECTS } from './data/agencyData';
import { PortfolioProject, Language } from './types';
import { useLanguage } from './context/LanguageContext';
import { useSEO } from './hooks/useSEO';
import { getRouteSEO } from './data/seoData';

interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Reusable motion wrapper with smooth cubic-bezier easing, subtle upward drift,
 * and delicate blur dissolve for a high-end luxury SaaS agency feel.
 */
const SectionReveal: React.FC<SectionRevealProps> = ({ children, delay = 0, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -60px 0px' }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1], // fluid luxury deceleration curve
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  useLenis();
  const [introDone, setIntroDone] = useState<boolean>(() => sessionStorage.getItem('axoniq-intro') === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches);
  const { language: lang, setLanguage: setLang, isRTL } = useLanguage();
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState<boolean>(false);

  // Active section tracking for route-specific SEO injection
  const [activeSection, setActiveSection] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return window.location.hash.replace('#', '') || 'home';
    }
    return 'home';
  });

  // Track hashchange and scroll positions for dynamic route SEO
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setActiveSection(hash);
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    // Section scroll observer to keep SEO metadata in sync as user navigates
    const sectionIds = ['portfolio', 'ai-systems', 'estimator', 'faq'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: [0.2, 0.5],
        rootMargin: '-80px 0px -40% 0px',
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      observer.disconnect();
    };
  }, []);

  // Determine current active route key prioritizing open interactive modals, then page section
  const currentRouteKey = isConsultationOpen
    ? 'consultation'
    : isEstimatorOpen
    ? 'estimator'
    : activeSection || 'home';

  // Dynamic SEO Injection for Social Sharing and Search Engines
  const currentSEO = getRouteSEO(currentRouteKey, lang);
  useSEO({
    title: currentSEO.title,
    description: currentSEO.description,
    canonicalUrl: currentSEO.canonicalUrl,
    keywords: currentSEO.keywords,
    locale: lang,
    structuredData: currentSEO.structuredData,
  });

  // Smooth scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => { setProjects(INITIAL_PROJECTS); }, []);

  const handleSelectServiceForEstimate = (serviceId: string) => {
    setIsEstimatorOpen(true);
  };


  return (
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col font-sans selection:bg-violet-600 selection:text-white relative">
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      <AICoreCanvas />
      <CustomCursor />
      {/* Precision Ambient Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 z-50 origin-left shadow-[0_0_12px_rgba(139,92,246,0.6)]"
        style={{ scaleX }}
      />

      {/* 3-Zone Top Navigation */}
      <Navbar
        onOpenConsultation={() => setIsConsultationOpen(true)}
        lang={lang}
        setLang={setLang}
      />

      <main className="flex-1">
        {/* Hero Section with Immediate Fluid Entrance */}
        <motion.div
          key={introDone ? 'on' : 'off'}
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroSection
            onOpenConsultation={() => setIsConsultationOpen(true)}
            onOpenEstimator={() => setIsEstimatorOpen(true)}
            lang={lang}
          />
        </motion.div>

        {/* Client Production Showcase (Tadjmeel, Enterprise DZD ERP, Allure) */}
        <SectionReveal>
          <PortfolioSection
            projects={projects}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            lang={lang}
          />
        </SectionReveal>

        {/* AI automation systems (replaces the old Engineering Pillars section) */}
        <SectionReveal>
          <AISystemsSection onOpenConsultation={() => setIsConsultationOpen(true)} lang={lang} />
        </SectionReveal>

        <SectionReveal>
          <ProcessSection lang={lang} />
        </SectionReveal>

        <SectionReveal>
          <TrustSection lang={lang} />
        </SectionReveal>

        {/* Interactive Commercial Operations Simulator */}
        <SectionReveal>
          <SimulatorSection onOpenConsultation={() => setIsConsultationOpen(true)} lang={lang} />
        </SectionReveal>

        {/* Automation ROI & Savings Calculator */}
        <SectionReveal>
          <SavingsSection onOpenEstimator={() => setIsEstimatorOpen(true)} lang={lang} />
        </SectionReveal>

        <SectionReveal>
          <ContactSection onOpenConsultation={() => setIsConsultationOpen(true)} lang={lang} />
        </SectionReveal>
      </main>

      {/* Quiet Footer */}
      <SectionReveal delay={0.08}>
        <Footer
          onOpenConsultation={() => setIsConsultationOpen(true)}
          lang={lang}
        />
      </SectionReveal>

      {/* Interactive Scope & Ballpark Estimator */}
      <ProjectEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        lang={lang}
      />

      {/* Discovery Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        lang={lang}
      />
    </div>
  );
}
