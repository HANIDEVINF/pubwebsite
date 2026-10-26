import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { OpenSourceWorkflowsSection } from './components/OpenSourceWorkflowsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AIPlaygroundSection } from './components/AIPlaygroundSection';
import { ROICalculatorSection } from './components/ROICalculatorSection';
import { GitHubImporterModal } from './components/GitHubImporterModal';
import { GitHubCloneModal } from './components/GitHubCloneModal';
import { ProjectEstimatorModal } from './components/ProjectEstimatorModal';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { INITIAL_PROJECTS } from './data/agencyData';
import { loadSavedProjects, saveProjectsToStorage } from './services/githubService';
import { PortfolioProject, OpenSourceEngine } from './types';

export default function App() {
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [isGitHubModalOpen, setIsGitHubModalOpen] = useState<boolean>(false);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState<boolean>(false);
  const [selectedEngineForClone, setSelectedEngineForClone] = useState<OpenSourceEngine | null>(null);
  const [isCloneModalOpen, setIsCloneModalOpen] = useState<boolean>(false);

  // Initialize projects from localStorage + presets
  useEffect(() => {
    const saved = loadSavedProjects();
    if (saved && saved.length > 0) {
      const savedIds = new Set(saved.map((p) => p.id));
      const remainingPresets = INITIAL_PROJECTS.filter((p) => !savedIds.has(p.id));
      setProjects([...saved, ...remainingPresets]);
    } else {
      setProjects(INITIAL_PROJECTS);
    }
  }, []);

  const handleImportProjects = (newProjects: PortfolioProject[]) => {
    setProjects((prev) => {
      const newIds = new Set(newProjects.map((p) => p.id));
      const updated = [...newProjects, ...prev.filter((p) => !newIds.has(p.id))];
      saveProjectsToStorage(updated);
      return updated;
    });
  };

  const handleSelectServiceForEstimate = (serviceId: string) => {
    setIsEstimatorOpen(true);
  };

  const handleOpenCloneModal = (engine: OpenSourceEngine) => {
    setSelectedEngineForClone(engine);
    setIsCloneModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#07050d] text-slate-100 flex flex-col font-sans selection:bg-violet-600 selection:text-white">
      {/* 3-Zone Top Navigation */}
      <Navbar
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onOpenGitHubModal={() => setIsGitHubModalOpen(true)}
        lang={lang}
        setLang={setLang}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onOpenConsultation={() => setIsConsultationOpen(true)}
          onOpenGitHubModal={() => setIsGitHubModalOpen(true)}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          lang={lang}
        />

        {/* Client Production Showcase (Tadjmeel, Enterprise DZD ERP, Allure) */}
        <PortfolioSection
          projects={projects}
          onOpenGitHubModal={() => setIsGitHubModalOpen(true)}
          onOpenConsultation={() => setIsConsultationOpen(true)}
          lang={lang}
        />

        {/* 3 Open Source Automation Workflow Engines (Clinic, E-Com, Omnichannel Voice/Calls AI) */}
        <OpenSourceWorkflowsSection
          onOpenCloneModal={handleOpenCloneModal}
          lang={lang}
        />

        {/* 4 Core Engineering Pillars */}
        <CapabilitiesSection
          onSelectServiceForEstimate={handleSelectServiceForEstimate}
          lang={lang}
        />

        {/* Interactive Commercial Operations Simulator */}
        <AIPlaygroundSection
          onOpenConsultation={() => setIsConsultationOpen(true)}
          lang={lang}
        />

        {/* Automation ROI & Savings Calculator */}
        <ROICalculatorSection
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          lang={lang}
        />
      </main>

      {/* Quiet Footer */}
      <Footer
        onOpenGitHubModal={() => setIsGitHubModalOpen(true)}
        onOpenConsultation={() => setIsConsultationOpen(true)}
        lang={lang}
      />

      {/* 1-Click GitHub Repository Cloner Modal */}
      <GitHubCloneModal
        isOpen={isCloneModalOpen}
        onClose={() => setIsCloneModalOpen(false)}
        selectedEngine={selectedEngineForClone}
        lang={lang}
      />

      {/* GitHub Sync Studio & Access Guide Modal */}
      <GitHubImporterModal
        isOpen={isGitHubModalOpen}
        onClose={() => setIsGitHubModalOpen(false)}
        onImportProjects={handleImportProjects}
        lang={lang}
      />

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
