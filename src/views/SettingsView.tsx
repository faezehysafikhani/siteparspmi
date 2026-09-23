import React from 'react';
import { SectionId, ThemeMode } from '../types';
import { motion } from 'motion/react';
import {
  Sun,
  Moon,
  Sparkles,
  CheckCircle2,
  Sliders,
  ShieldCheck,
  Eye,
  Laptop
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SettingsViewProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onNavigate: (section: SectionId) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  theme,
  onThemeChange,
}) => {
  const { t, language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-4 sm:px-6 space-y-8 text-start font-sans">
      {/* 1. Header Section — strictly adhering to existing view typography */}
      <div className="text-center sm:text-start space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 border border-pink-200/80 text-pink-700 text-xs font-semibold">
          <Sliders className="w-3.5 h-3.5 text-pink-600" />
          <span>{t.settings.badge}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {t.settings.title}
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          {t.settings.desc}
        </p>
      </div>

      {/* 2. Main Settings Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-8">
        {/* Title & Segmented Switcher Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pink-600" />
              <span>{t.settings.selectTitle}</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {t.settings.selectSubtitle}
            </p>
          </div>

          {/* Minimal Animated Segmented Control */}
          <div className="bg-slate-100/80 p-1 rounded-xl flex items-center border border-slate-200/60 self-start sm:self-auto shrink-0">
            <button
              onClick={() => onThemeChange('light')}
              className={`relative px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all duration-200 ${
                theme === 'light'
                  ? 'text-slate-950 font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {theme === 'light' && (
                <motion.div
                  layoutId="activeThemePill"
                  className="absolute inset-0 bg-white rounded-lg shadow-xs border border-slate-200/80"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}
              <Sun className={`w-3.5 h-3.5 relative z-10 ${theme === 'light' ? 'text-amber-500' : 'text-slate-400'}`} />
              <span className="relative z-10">{t.settings.lightMode}</span>
            </button>

            <button
              onClick={() => onThemeChange('dark')}
              className={`relative px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all duration-200 ${
                theme === 'dark'
                  ? 'text-slate-950 font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {theme === 'dark' && (
                <motion.div
                  layoutId="activeThemePill"
                  className="absolute inset-0 bg-white rounded-lg shadow-xs border border-slate-200/80"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}
              <Moon className={`w-3.5 h-3.5 relative z-10 ${theme === 'dark' ? 'text-pink-600' : 'text-slate-400'}`} />
              <span className="relative z-10">{t.settings.darkMode}</span>
            </button>

            <button
              onClick={() => onThemeChange('glass-blue')}
              className={`relative px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all duration-200 ${
                theme === 'glass-blue'
                  ? 'text-slate-950 font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {theme === 'glass-blue' && (
                <motion.div
                  layoutId="activeThemePill"
                  className="absolute inset-0 bg-white rounded-lg shadow-xs border border-slate-200/80"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}
              <Sparkles className={`w-3.5 h-3.5 relative z-10 ${theme === 'glass-blue' ? 'text-sky-500' : 'text-slate-400'}`} />
              <span className="relative z-10">{t.settings.glassBlueMode || (isFa ? 'آبی شیشه‌ای' : 'Glass Blue')}</span>
            </button>
          </div>
        </div>

        {/* Interactive Dual-Theme Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Option A: Light Mode Card */}
          <div
            onClick={() => onThemeChange('light')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onThemeChange('light');
              }
            }}
            className={`cursor-pointer rounded-xl p-5 border-2 transition-all duration-200 text-start relative overflow-hidden group ${
              theme === 'light'
                ? 'border-pink-600 bg-pink-50/20 shadow-xs'
                : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50'
            }`}
          >
            {/* Header of Card */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${
                  theme === 'light'
                    ? 'bg-amber-100/70 text-amber-700 border-amber-200'
                    : 'bg-white text-slate-500 border-slate-200'
                }`}>
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{t.settings.lightMode}</span>
                    <span className="text-[10px] font-normal text-slate-400 font-mono">({isFa ? 'Light Mode' : 'Standard'})</span>
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    {isFa ? 'پوسته استاندارد سازمانی' : 'Standard Enterprise Theme'}
                  </span>
                </div>
              </div>

              {/* Status Radio Check */}
              <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                theme === 'light'
                  ? 'border-pink-600 bg-pink-600 text-white shadow-2xs'
                  : 'border-slate-300 bg-white'
              }`}>
                {theme === 'light' && <CheckCircle2 className="w-3.5 h-3.5" />}
              </div>
            </div>

            {/* Stylized Mini Layout Mockup */}
            <div className="rounded-lg bg-slate-100/80 p-3 border border-slate-200/80 space-y-2 mb-3 select-none pointer-events-none">
              <div className="h-3 w-full bg-white rounded flex items-center justify-between px-2">
                <div className="w-8 h-1.5 bg-slate-300 rounded"></div>
                <div className="flex gap-1">
                  <div className="w-3 h-1 bg-pink-400 rounded-full"></div>
                  <div className="w-3 h-1 bg-slate-300 rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-9 bg-white rounded p-1 border border-slate-200/60">
                  <div className="w-4 h-1 bg-slate-300 rounded mb-1"></div>
                  <div className="w-full h-1 bg-slate-200 rounded"></div>
                </div>
                <div className="h-9 bg-white rounded p-1 border border-slate-200/60">
                  <div className="w-4 h-1 bg-pink-500 rounded mb-1"></div>
                  <div className="w-full h-1 bg-slate-200 rounded"></div>
                </div>
                <div className="h-9 bg-white rounded p-1 border border-slate-200/60">
                  <div className="w-4 h-1 bg-slate-300 rounded mb-1"></div>
                  <div className="w-full h-1 bg-slate-200 rounded"></div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t.settings.lightDesc}
            </p>

            {theme === 'light' && (
              <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-pink-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{isFa ? 'پوسته در حال حاضر فعال است' : 'Theme is currently active'}</span>
              </div>
            )}
          </div>

          {/* Option B: Dark Mode Card */}
          <div
            onClick={() => onThemeChange('dark')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onThemeChange('dark');
              }
            }}
            className={`cursor-pointer rounded-xl p-5 border-2 transition-all duration-200 text-start relative overflow-hidden group ${
              theme === 'dark'
                ? 'border-pink-600 bg-pink-50/20 shadow-xs'
                : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50'
            }`}
          >
            {/* Header of Card */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${
                  theme === 'dark'
                    ? 'bg-pink-950 text-pink-300 border-pink-800'
                    : 'bg-white text-slate-500 border-slate-200'
                }`}>
                  <Moon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{t.settings.darkMode}</span>
                    <span className="text-[10px] font-normal text-slate-400 font-mono">({isFa ? 'Dark Mode' : 'High Contrast'})</span>
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    {isFa ? 'پوسته مدرن با اکسنت نئون' : 'Modern Theme with Neon Accent'}
                  </span>
                </div>
              </div>

              {/* Status Radio Check */}
              <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                theme === 'dark'
                  ? 'border-pink-600 bg-pink-600 text-white shadow-2xs'
                  : 'border-slate-300 bg-white'
              }`}>
                {theme === 'dark' && <CheckCircle2 className="w-3.5 h-3.5" />}
              </div>
            </div>

            {/* Stylized Mini Layout Mockup */}
            <div className="rounded-lg bg-[#0b1120] p-3 border border-slate-800 space-y-2 mb-3 select-none pointer-events-none">
              <div className="h-3 w-full bg-[#111827] rounded flex items-center justify-between px-2 border border-slate-800">
                <div className="w-8 h-1.5 bg-slate-600 rounded"></div>
                <div className="flex gap-1">
                  <div className="w-3 h-1 bg-pink-500 rounded-full shadow-[0_0_6px_rgba(236,72,153,0.8)]"></div>
                  <div className="w-3 h-1 bg-slate-700 rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-9 bg-[#111827] rounded p-1 border border-slate-800">
                  <div className="w-4 h-1 bg-slate-600 rounded mb-1"></div>
                  <div className="w-full h-1 bg-slate-800 rounded"></div>
                </div>
                <div className="h-9 bg-[#111827] rounded p-1 border border-pink-900/60 shadow-[0_0_8px_rgba(219,39,119,0.2)]">
                  <div className="w-4 h-1 bg-pink-400 rounded mb-1"></div>
                  <div className="w-full h-1 bg-slate-800 rounded"></div>
                </div>
                <div className="h-9 bg-[#111827] rounded p-1 border border-slate-800">
                  <div className="w-4 h-1 bg-slate-600 rounded mb-1"></div>
                  <div className="w-full h-1 bg-slate-800 rounded"></div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t.settings.darkDesc}
            </p>

            {theme === 'dark' && (
              <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-pink-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{isFa ? 'پوسته در حال حاضر فعال است' : 'Theme is currently active'}</span>
              </div>
            )}
          </div>

          {/* Option C: Glass Blue Card */}
          <div
            onClick={() => onThemeChange('glass-blue')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onThemeChange('glass-blue');
              }
            }}
            className={`cursor-pointer rounded-xl p-5 border-2 transition-all duration-200 text-start relative overflow-hidden group ${
              theme === 'glass-blue'
                ? 'border-sky-500 bg-sky-50/20 shadow-xs'
                : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50'
            }`}
          >
            {/* Header of Card */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${
                  theme === 'glass-blue'
                    ? 'bg-sky-950 text-sky-300 border-sky-800'
                    : 'bg-white text-slate-500 border-slate-200'
                }`}>
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{t.settings.glassBlueMode || (isFa ? 'آبی شیشه‌ای' : 'Glass Blue')}</span>
                    <span className="text-[10px] font-normal text-slate-400 font-mono">({isFa ? 'Glass Blue' : 'Glassmorphism'})</span>
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    {isFa ? 'پوسته شیشه‌ای مات و شفاف' : 'Frosted Blue Glassmorphism'}
                  </span>
                </div>
              </div>

              {/* Status Radio Check */}
              <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                theme === 'glass-blue'
                  ? 'border-sky-500 bg-sky-500 text-white shadow-2xs'
                  : 'border-slate-300 bg-white'
              }`}>
                {theme === 'glass-blue' && <CheckCircle2 className="w-3.5 h-3.5" />}
              </div>
            </div>

            {/* Stylized Mini Layout Mockup */}
            <div className="rounded-lg bg-[#0b1c33] p-3 border border-sky-900/60 space-y-2 mb-3 select-none pointer-events-none">
              <div className="h-3 w-full bg-[#122b4d]/80 rounded flex items-center justify-between px-2 border border-sky-500/20">
                <div className="w-8 h-1.5 bg-sky-200/50 rounded"></div>
                <div className="flex gap-1">
                  <div className="w-3 h-1 bg-sky-400 rounded-full shadow-[0_0_6px_rgba(56,189,248,0.8)]"></div>
                  <div className="w-3 h-1 bg-sky-900 rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-9 bg-[#15345b]/60 backdrop-blur-xs rounded p-1 border border-sky-500/20">
                  <div className="w-4 h-1 bg-sky-300/60 rounded mb-1"></div>
                  <div className="w-full h-1 bg-sky-400/20 rounded"></div>
                </div>
                <div className="h-9 bg-[#1a4170]/80 rounded p-1 border border-sky-400/50 shadow-[0_0_8px_rgba(56,189,248,0.3)]">
                  <div className="w-4 h-1 bg-sky-300 rounded mb-1"></div>
                  <div className="w-full h-1 bg-sky-400/30 rounded"></div>
                </div>
                <div className="h-9 bg-[#15345b]/60 backdrop-blur-xs rounded p-1 border border-sky-500/20">
                  <div className="w-4 h-1 bg-sky-300/60 rounded mb-1"></div>
                  <div className="w-full h-1 bg-sky-400/20 rounded"></div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t.settings.glassBlueDesc || (isFa
                ? 'پوسته مدرن شیشه‌ای با پس‌زمینه آبی آرامش‌بخش، سطوح نیمه‌شفاف مات و لوگوی درخشان سفید'
                : 'Modern glassmorphic theme featuring calm blue ambiance, frosted semi-transparent surfaces, and glowing white logo')}
            </p>

            {theme === 'glass-blue' && (
              <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-sky-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{isFa ? 'پوسته در حال حاضر فعال است' : 'Theme is currently active'}</span>
              </div>
            )}
          </div>
        </div>

        {/* Information & Persistence Note */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-pink-600 shrink-0" />
            <span>
              {isFa
                ? 'تنظیمات شما به‌صورت خودکار در حافظه مرورگر ذخیره شده و در مراجعات بعدی حفظ می‌گردد.'
                : 'Your theme selection is automatically saved in browser storage and remembered for future visits.'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Laptop className="w-3.5 h-3.5" />
            <span>{isFa ? 'پشتیبانی کامل در رایانه، تبلت و تلفن همراه' : 'Full support on desktop, tablet, and mobile'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
