import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Language, ServiceItem, SolutionItem, ProjectItem, TrainingCourse, WhyChooseUsItem } from '../types';
import { translations, TranslationDictionary } from '../data/translations';
import {
  getServicesData,
  getSolutionsData,
  getProjectsData,
  getTrainingCoursesData,
  getWhyChooseUsPillars,
} from '../data/mockData';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  dir: 'rtl' | 'ltr';
  isRTL: boolean;
  t: TranslationDictionary;
  services: ServiceItem[];
  solutions: SolutionItem[];
  projects: ProjectItem[];
  trainingCourses: TrainingCourse[];
  whyChooseUs: WhyChooseUsItem[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'pars_language';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'fa') {
        return saved;
      }
    }
    return 'fa';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, lang);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'fa' ? 'en' : 'fa');
  };

  const dir: 'rtl' | 'ltr' = language === 'fa' ? 'rtl' : 'ltr';
  const isRTL = language === 'fa';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('dir', dir);
      document.documentElement.setAttribute('lang', language);
      document.title =
        language === 'fa'
          ? 'مدیریت پروژه پارس'
          : 'Pars Project Management';
    }
  }, [language, dir]);

  const t = useMemo(() => translations[language], [language]);
  const services = useMemo(() => getServicesData(language), [language]);
  const solutions = useMemo(() => getSolutionsData(language), [language]);
  const projects = useMemo(() => getProjectsData(language), [language]);
  const trainingCourses = useMemo(() => getTrainingCoursesData(language), [language]);
  const whyChooseUs = useMemo(() => getWhyChooseUsPillars(language), [language]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    toggleLanguage,
    dir,
    isRTL,
    t,
    services,
    solutions,
    projects,
    trainingCourses,
    whyChooseUs,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
