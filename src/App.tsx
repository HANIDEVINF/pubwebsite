import React, { Suspense, lazy, useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AutomateSection } from './components/AutomateSection';
import { StickyCTA } from './components/ui/StickyCTA';
import { Intro } from './components/ui/Intro';
import { INITIAL_PROJECTS } from './data/agencyData';
import { PortfolioProject, Language } from './types';
import { useLanguage } from './context/LanguageContext';
import { useSEO } from './hooks/useSEO';
import { getRouteSEO } from './data/seoData';

const PortfolioSection = lazy(() => import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection })));
const SimulatorSection = lazy(() => import('./components/SimulatorSection').then((m) => ({ default: m.SimulatorSection })));
const ProjectEstimatorModal = lazy(() => import('./components/ProjectEstimatorModal').then((m) => ({ default: m.ProjectEstimatorModal })));
const ConsultationModal = lazy(() => import('./components/ConsultationModal').then((m) => ({ default: m.ConsultationModal })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));
const AISystemsSection = lazy(() => import('./components/AISystemsSection').then((m) => ({ default: m.AISystemsSection })));
const ProcessSection = lazy(() => import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection })));
const TrustSection = lazy(() => import('./components/TrustSection').then((m) => ({ default: m.TrustSection })));
const ContactSection = lazy(() => import('./components/ContactSection').then((m) => ({ default: m.ContactSection })));
const FitSection = lazy(() => import('./components/FitSection').then((m) => ({ default: m.FitSection })));
const WorkflowDemoSection = lazy(() => import('./components/WorkflowDemoSection').then((m) => ({ default: m.WorkflowDemoSection })));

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
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -60px 0px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1], // fluid luxury deceleration curve
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const warm = () => { [import('./components/WorkflowDemoSection'), import('./components/PortfolioSection'), import('./components/AISystemsSection'), import('./components/ContactSection'), import('./components/Footer')]; };

export default function App() {
  useEffect(() => { const w = window as any; (w.requestIdleCallback || ((f: () => void) => setTimeout(f, 300)))(warm); }, []);
  const [introDone, setIntroDone] = useState<boolean>(() => sessionStorage.getItem('dzynapse-intro') === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [siteVisible, setSiteVisible] = useState<boolean>(introDone);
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
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col font-sans relative">
      {!introDone && <Intro onReveal={() => setSiteVisible(true)} onDone={() => setIntroDone(true)} />}
      <div className="site-bg" aria-hidden="true" />
      {siteVisible && <>
      <StickyCTA onClick={() => setIsConsultationOpen(true)} lang={lang} />
      {/* Precision Ambient Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 z-50 origin-left shadow-[0_0_12px_rgba(139,92,246,0.6)]"
        style={{ scaleX }}
      />

      {/* 3-Zone Top Navigation */}
      <Navbar
        onOpenConsultation={() => setIsConsultationOpen(true)}
        lang={lang}
        setLang={setLang}
      />

      <main id="main-content" className="flex-1">
        {/* Hero Section with Immediate Fluid Entrance */}
        <motion.div
          key={introDone ? 'on' : 'off'}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroSection
            onOpenConsultation={() => setIsConsultationOpen(true)}
            onOpenEstimator={() => setIsEstimatorOpen(true)}
            lang={lang}
          />
        </motion.div>

        <SectionReveal>
          <AutomateSection lang={lang} />
        </SectionReveal>

        <Suspense fallback={null}>
        <WorkflowDemoSection onOpenConsultation={() => setIsConsultationOpen(true)} lang={lang} />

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

        <SectionReveal>
          <FitSection lang={lang} />
        </SectionReveal>

        {/* Interactive Commercial Operations Simulator */}
        <SectionReveal>
          <SimulatorSection onOpenConsultation={() => setIsConsultationOpen(true)} lang={lang} />
        </SectionReveal>

        {/* Automation ROI & Savings Calculator */}
        

        <SectionReveal>
          <ContactSection onOpenConsultation={() => setIsConsultationOpen(true)} onOpenEstimator={() => setIsEstimatorOpen(true)} lang={lang} />
        </SectionReveal>
        </Suspense>
      </main>

      <Suspense fallback={null}>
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
      </Suspense>
      </>}
    </div>
  );
}
