/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SectionId, ProjectItem, ThemeMode } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { FloatingChatbot } from './components/FloatingChatbot';
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ServicesView } from './views/ServicesView';
import { SolutionsView } from './views/SolutionsView';
import { ProjectsView } from './views/ProjectsView';
import { TrainingView } from './views/TrainingView';
import { SupportView } from './views/SupportView';
import { SupportInstallationView } from './views/SupportInstallationView';
import { SupportTicketsView } from './views/SupportTicketsView';
import { SupportServerView } from './views/SupportServerView';
import { ContactView } from './views/ContactView';
import { SettingsView } from './views/SettingsView';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function AppContent() {
  const { dir, language, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pars_theme');
      if (saved === 'dark' || saved === 'light' || saved === 'glass-blue') return saved;
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'glass-blue');
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else if (theme === 'glass-blue') {
      root.classList.add('glass-blue');
      root.setAttribute('data-theme', 'glass-blue');
    } else {
      root.setAttribute('data-theme', 'light');
    }
    try {
      localStorage.setItem('pars_theme', theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveSection('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Section titles for clean breadcrumb
  const sectionLabels: Record<SectionId, string> = {
    home: t.nav.home,
    about: t.nav.about,
    services: t.nav.services,
    solutions: t.nav.solutions,
    projects: t.nav.projects,
    training: t.nav.training,
    support: t.nav.support,
    'support-installation': t.nav.supportInstallation,
    'support-tickets': t.nav.supportTickets,
    'support-server': t.nav.supportServer,
    contact: t.nav.contact,
    settings: t.nav.settings,
  };

  const ChevronIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-pink-100 selection:text-pink-900 font-sans relative" dir={dir}>
      {/* Global Background Layer — Company logo floating in background behind site content */}
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          className={`site-bg-logo transition-all duration-300 flex items-center justify-center p-6 ${
            theme === 'dark'
              ? 'opacity-[0.20] sm:opacity-[0.26]'
              : theme === 'glass-blue'
              ? 'opacity-[0.16] sm:opacity-[0.22]'
              : 'opacity-[0.08] sm:opacity-[0.12]'
          }`}
        >
          <img
            src="/company-logo.png"
            alt=""
            className="w-[280px] sm:w-[420px] md:w-[540px] lg:w-[620px] xl:w-[700px] max-h-[80vh] object-contain select-none pointer-events-none"
          />
        </div>
        {/* Soft harmonious overlay */}
        <div
          className={`absolute inset-0 transition-colors duration-300 ${
            theme === 'dark' || theme === 'glass-blue'
              ? 'bg-transparent'
              : 'bg-slate-50/25 backdrop-blur-[0.5px]'
          }`}
        />
      </div>

      {/* 1. Fixed / Persistent Minimal Header */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onRequestConsultation={() => setIsConsultationModalOpen(true)}
      />

      {/* Breadcrumb Navigation for Non-Home Views */}
      {activeSection !== 'home' && (
        <div className="relative z-10 bg-slate-100/70 border-b border-slate-200/60 py-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleNavigate('home')}
                className="hover:text-slate-900 flex items-center gap-1 transition-colors"
              >
                <Home className="w-3.5 h-3.5 text-slate-400" />
                <span>{t.nav.home}</span>
              </button>
              <ChevronIcon className="w-3.5 h-3.5 text-slate-300" />
              {activeSection.startsWith('support-') ? (
                <>
                  <button
                    onClick={() => handleNavigate('support')}
                    className="hover:text-slate-900 transition-colors"
                  >
                    {t.nav.support}
                  </button>
                  <ChevronIcon className="w-3.5 h-3.5 text-slate-300" />
                  <span className="font-semibold text-slate-800">{sectionLabels[activeSection]}</span>
                </>
              ) : (
                <span className="font-semibold text-slate-800">{sectionLabels[activeSection]}</span>
              )}
            </div>
            <button
              onClick={() => handleNavigate('home')}
              className="text-pink-700 hover:text-pink-900 font-medium text-[11px] transition-colors"
            >
              {language === 'fa' ? 'بازگشت به صفحه نخست' : 'Back to Home'}
            </button>
          </div>
        </div>
      )}

      {/* 2. Dynamic Content Area with Smooth Swift Motion Transition */}
      <main className="flex-1 w-full overflow-hidden relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full"
          >
            {activeSection === 'home' && (
              <HomeView
                onNavigate={handleNavigate}
                onRequestConsultation={() => setIsConsultationModalOpen(true)}
                onSelectProject={handleSelectProject}
              />
            )}

            {activeSection === 'about' && (
              <AboutView
                onNavigate={handleNavigate}
                onRequestConsultation={() => setIsConsultationModalOpen(true)}
              />
            )}

            {activeSection === 'services' && (
              <ServicesView
                onNavigate={handleNavigate}
                onRequestConsultation={() => setIsConsultationModalOpen(true)}
              />
            )}

            {activeSection === 'solutions' && (
              <SolutionsView
                onNavigate={handleNavigate}
                onRequestConsultation={() => setIsConsultationModalOpen(true)}
              />
            )}

            {activeSection === 'projects' && (
              <ProjectsView
                onNavigate={handleNavigate}
                onRequestConsultation={() => setIsConsultationModalOpen(true)}
                onSelectProject={handleSelectProject}
              />
            )}

            {activeSection === 'training' && (
              <TrainingView
                onNavigate={handleNavigate}
                onRequestConsultation={() => setIsConsultationModalOpen(true)}
              />
            )}

            {activeSection === 'support' && (
              <SupportInstallationView
                onNavigate={handleNavigate}
                onRequestConsultation={() => setIsConsultationModalOpen(true)}
              />
            )}
            {activeSection === 'support-installation' && (
              <SupportInstallationView
                onNavigate={handleNavigate}
                onRequestConsultation={() => setIsConsultationModalOpen(true)}
              />
            )}
            {activeSection === 'support-tickets' && <SupportTicketsView />}
            {activeSection === 'support-server' && <SupportServerView />}

            {activeSection === 'contact' && (
              <ContactView onNavigate={handleNavigate} />
            )}

            {activeSection === 'settings' && (
              <SettingsView
                theme={theme}
                onThemeChange={setTheme}
                onNavigate={handleNavigate}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Persistent Minimal Corporate Footer */}
      <div className="relative z-10">
        <Footer
          onNavigate={handleNavigate}
          onRequestConsultation={() => setIsConsultationModalOpen(true)}
        />
      </div>

      {/* 4. Consultation Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
      />

      {/* 5. Floating AI Chatbot */}
      <FloatingChatbot
        theme={theme}
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
