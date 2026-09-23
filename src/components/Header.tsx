import React, { useState, useEffect, useRef } from 'react';
import { SectionId } from '../types';
import { ParsLogo } from './ParsLogo';
import { Menu, X, PhoneCall, Paintbrush, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onRequestConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onRequestConsultation,
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isSupportDropdownOpen, setIsSupportDropdownOpen] = useState<boolean>(false);
  const [mobileSupportExpanded, setMobileSupportExpanded] = useState<boolean>(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'solutions', label: t.nav.solutions },
    { id: 'projects', label: t.nav.projects },
    { id: 'training', label: t.nav.training },
    { id: 'support', label: t.nav.support },
    { id: 'contact', label: t.nav.contact },
  ];

  const supportSubItems: {
    id: SectionId;
    label: string;
    href?: string;
    isExternal?: boolean;
  }[] = [
    { id: 'support-installation', label: t.nav.supportInstallation },
    {
      id: 'support-tickets',
      label: t.nav.supportTickets,
      href: 'https://portal.parspmi.ir/customer-login',
      isExternal: true,
    },
    { id: 'support-server', label: t.nav.supportServer },
  ];

  const isSupportActive =
    activeSection === 'support' ||
    activeSection === 'support-installation' ||
    activeSection === 'support-tickets' ||
    activeSection === 'support-server';

  const handleSupportMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setIsSupportDropdownOpen(true);
  };

  const handleSupportMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsSupportDropdownOpen(false);
    }, 160);
  };

  const handleNavClick = (id: SectionId) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setIsSupportDropdownOpen(false);
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-slate-100 py-4`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Right side (start): Logo & Brand */}
        <button
          onClick={() => handleNavClick('home')}
          className="focus:outline-none flex items-center text-start group"
          aria-label={language === 'fa' ? 'صفحه اصلی مدیریت پروژه پارس' : 'Pars Project Management Home'}
        >
          <ParsLogo size={'md'} />
        </button>

        {/* Center: Desktop Navigation Bar */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-slate-100/70 p-1 rounded-full border border-slate-200/60">
          {navItems.map((item) => {
            if (item.id === 'support') {
              return (
                <div
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={handleSupportMouseEnter}
                  onMouseLeave={handleSupportMouseLeave}
                >
                  <button
                    onClick={() => handleNavClick('support')}
                    className={`relative px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap flex items-center gap-1 ${
                      isSupportActive
                        ? 'text-pink-950 font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                    aria-expanded={isSupportDropdownOpen}
                    aria-haspopup="true"
                  >
                    {isSupportActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 bg-pink-100 border border-pink-200/80 rounded-full shadow-xs"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    <ChevronDown
                      className={`w-3 h-3 relative z-10 transition-transform duration-200 opacity-60 ${
                        isSupportDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Desktop Support Dropdown */}
                  <AnimatePresence>
                    {isSupportDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="absolute top-full start-0 mt-2 min-w-[260px] p-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-lg z-50"
                      >
                        <div className="flex flex-col gap-0.5">
                          {supportSubItems.map((subItem) => {
                            const isSubActive = activeSection === subItem.id;
                            if (subItem.isExternal && subItem.href) {
                              return (
                                <a
                                  key={subItem.id}
                                  href={subItem.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => {
                                    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                                    setIsSupportDropdownOpen(false);
                                  }}
                                  className={`w-full block text-start px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                                    isSubActive
                                      ? 'bg-pink-100 text-pink-950 font-bold'
                                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                                  }`}
                                >
                                  {subItem.label}
                                </a>
                              );
                            }
                            return (
                              <button
                                key={subItem.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNavClick(subItem.id);
                                }}
                                className={`w-full text-start px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                                  isSubActive
                                    ? 'bg-pink-100 text-pink-950 font-bold'
                                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                              >
                                {subItem.label}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-pink-950 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-pink-100 border border-pink-200/80 rounded-full shadow-xs"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Left side (end): Header CTA, Theme Brush Icon, Language Switcher & Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={onRequestConsultation}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs hover:shadow transition-all duration-200 active:scale-95 whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-pink-400" />
            <span>{t.nav.consultationBtn}</span>
          </button>

          {/* Theme Paint Brush Icon Button */}
          <button
            onClick={() => handleNavClick('settings')}
            className={`p-2 rounded-lg transition-all duration-200 flex items-center justify-center active:scale-95 ${
              activeSection === 'settings'
                ? 'bg-pink-100 text-pink-950 border border-pink-200/80 shadow-xs'
                : 'text-slate-600 hover:text-pink-700 hover:bg-pink-50/50 border border-transparent'
            }`}
            title={t.nav.themeTitle}
            aria-label={t.nav.themeTitle}
          >
            <Paintbrush className="w-4 h-4" />
          </button>

          {/* Language Switcher: فا | EN */}
          <div
            className="flex items-center h-8 px-1 rounded-lg border border-slate-200/80 bg-slate-100/70 select-none shrink-0"
            role="group"
            aria-label={t.nav.langTitle}
          >
            <button
              type="button"
              onClick={() => setLanguage('fa')}
              className={`px-1.5 py-0.5 rounded text-xs leading-none transition-all duration-200 ${
                language === 'fa'
                  ? 'text-pink-950 font-black bg-pink-100 border border-pink-200/80 shadow-xs'
                  : 'text-slate-400 hover:text-slate-700 font-medium border border-transparent'
              }`}
              title="فارسی"
              aria-label="تغییر به زبان فارسی"
            >
              فا
            </button>
            <span className="text-slate-300 mx-0.5 text-[10px] leading-none select-none">|</span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-1.5 py-0.5 rounded text-xs leading-none transition-all duration-200 font-sans ${
                language === 'en'
                  ? 'text-pink-950 font-black bg-pink-100 border border-pink-200/80 shadow-xs'
                  : 'text-slate-400 hover:text-slate-700 font-medium border border-transparent'
              }`}
              title="English"
              aria-label="Switch to English"
            >
              EN
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none transition-colors"
            aria-label={t.nav.menuToggle}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 shadow-lg overflow-hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                if (item.id === 'support') {
                  return (
                    <div key={item.id} className="flex flex-col">
                      <div
                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                          isSupportActive
                            ? 'bg-pink-100 text-pink-950 font-bold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <button
                          onClick={() => handleNavClick('support')}
                          className="flex-1 text-start flex items-center justify-between"
                        >
                          <span>{item.label}</span>
                          {isSupportActive && !mobileSupportExpanded && (
                            <span className="w-1.5 h-1.5 rounded-full bg-pink-600 me-2" />
                          )}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setMobileSupportExpanded(!mobileSupportExpanded);
                          }}
                          className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                          aria-label="Toggle support submenus"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileSupportExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence>
                        {mobileSupportExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="ps-4 pe-1 py-1 space-y-1 overflow-hidden"
                          >
                            {supportSubItems.map((subItem) => {
                              const isSubActive = activeSection === subItem.id;
                              if (subItem.isExternal && subItem.href) {
                                return (
                                  <a
                                    key={subItem.id}
                                    href={subItem.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => {
                                      setMobileMenuOpen(false);
                                    }}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors text-start ${
                                      isSubActive
                                        ? 'bg-pink-100/80 text-pink-950 font-bold'
                                        : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                                  >
                                    <span>{subItem.label}</span>
                                    {isSubActive && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-pink-600" />
                                    )}
                                  </a>
                                );
                              }
                              return (
                                <button
                                  key={subItem.id}
                                  onClick={() => handleNavClick(subItem.id)}
                                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors text-start ${
                                    isSubActive
                                      ? 'bg-pink-100/80 text-pink-950 font-bold'
                                      : 'text-slate-600 hover:bg-slate-100'
                                  }`}
                                >
                                  <span>{subItem.label}</span>
                                  {isSubActive && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-pink-600" />
                                  )}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors text-start ${
                      isActive
                        ? 'bg-pink-100 text-pink-950 font-bold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-pink-600"></span>}
                  </button>
                );
              })}
              <div className="pt-3 mt-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onRequestConsultation();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-pink-700 hover:bg-pink-800 text-white text-xs font-bold transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{t.nav.consultationBtn}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

