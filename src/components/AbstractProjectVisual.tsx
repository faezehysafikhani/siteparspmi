import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const AbstractProjectVisual: React.FC = () => {
  const { language, isRTL } = useLanguage();
  const [activeStage, setActiveStage] = useState<number>(1);

  const stagesFa = [
    {
      id: 0,
      title: 'استراتژی و سبد طرح‌ها',
      subtitle: 'Portfolio & Strategy',
      shortLabel: 'استراتژی',
      badge: 'تخصیص بهینه منابع',
      progress: '۱۰۰٪ هم‌راستایی',
      status: 'تصویب شده',
      color: 'sky'
    },
    {
      id: 1,
      title: 'برنامه‌ریزی و زمان‌بندی',
      subtitle: 'Integrated Planning',
      shortLabel: 'برنامه‌ریزی',
      badge: 'مسیر بحرانی (CPM)',
      progress: '۹۴٪ تحقق زمانی',
      status: 'در حال پایش',
      color: 'emerald'
    },
    {
      id: 2,
      title: 'حاکمیت و کنترل اجرا',
      subtitle: 'EPMIS Governance',
      shortLabel: 'حاکمیت',
      badge: 'ارزش کسب‌شده (EVM)',
      progress: 'شاخص CPI: ۱.۰۸',
      status: 'کنترل پایدار',
      color: 'indigo'
    },
    {
      id: 3,
      title: 'تحقق ارزش و درس‌آموخته',
      subtitle: 'Value Realization',
      shortLabel: 'تحقق',
      badge: 'بانک دانش سازمانی',
      progress: 'تحویل نهایی',
      status: 'تثبیت کیفیت',
      color: 'slate'
    }
  ];

  const stagesEn = [
    {
      id: 0,
      title: 'Portfolio & Strategy',
      subtitle: 'Portfolio & Strategy',
      shortLabel: 'Strategy',
      badge: 'Resource Allocation',
      progress: '100% Alignment',
      status: 'Approved',
      color: 'sky'
    },
    {
      id: 1,
      title: 'Integrated Planning & Schedule',
      subtitle: 'Integrated Planning',
      shortLabel: 'Planning',
      badge: 'Critical Path (CPM)',
      progress: '94% On Schedule',
      status: 'Monitoring',
      color: 'emerald'
    },
    {
      id: 2,
      title: 'Governance & Execution Control',
      subtitle: 'EPMIS Governance',
      shortLabel: 'Governance',
      badge: 'Earned Value (EVM)',
      progress: 'CPI Index: 1.08',
      status: 'In Control',
      color: 'indigo'
    },
    {
      id: 3,
      title: 'Value Realization & Lessons',
      subtitle: 'Value Realization',
      shortLabel: 'Value',
      badge: 'Knowledge Base',
      progress: 'Final Handover',
      status: 'Quality Assured',
      color: 'slate'
    }
  ];

  const stages = language === 'en' ? stagesEn : stagesFa;
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="relative w-full max-w-lg mx-auto select-none">
      {/* Subtle background ambient ring */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50/60 via-slate-100/40 to-slate-50/20 rounded-3xl -z-10 blur-xl"></div>

      {/* Main Structural Frame */}
      <div className="relative bg-white/90 backdrop-blur-sm border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-sm">
        {/* Minimal Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-600 animate-pulse"></span>
            <span className="text-xs font-semibold text-slate-700">
              {language === 'en' ? 'Integrated Project Governance Monitoring' : 'دیدبانی یکپارچه حاکمیت پروژه'}
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 bg-slate-100/80 px-2 py-0.5 rounded text-left" dir="ltr">
            EPMIS v4.2
          </span>
        </div>

        {/* Minimal Abstract Flow Graph */}
        <div className="relative mb-5 py-2">
          {/* Connection Line */}
          <div className="absolute top-5 right-6 left-6 h-0.5 bg-slate-200 dark:bg-slate-800 -z-0">
            <motion.div
              className={`h-full bg-slate-800 dark:bg-slate-300 ${isRTL ? 'origin-right' : 'origin-left'}`}
              initial={{ width: '0%' }}
              animate={{ width: `${((activeStage + 1) / stages.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          {/* Interactive Milestone Nodes */}
          <div className="relative z-10 flex justify-between items-center">
            {stages.map((stg, idx) => {
              const isActive = activeStage === idx;
              const isPassed = activeStage >= idx;

              return (
                <button
                  key={stg.id}
                  onClick={() => setActiveStage(idx)}
                  className="group flex flex-col items-center focus:outline-none transition-all"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-md ring-2 ring-slate-400/40 scale-110'
                        : isPassed
                        ? 'bg-slate-800 text-white border border-slate-700'
                        : 'bg-white text-slate-400 border border-slate-200 group-hover:border-slate-300'
                    }`}
                  >
                    <span>{isRTL ? `۰${idx + 1}` : `0${idx + 1}`}</span>
                  </div>
                  <span className={`text-[11px] font-medium mt-2 max-w-[70px] text-center leading-tight transition-colors ${
                    isActive ? 'text-slate-900 font-bold' : 'text-slate-500'
                  }`}>
                    {stg.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Detail Card */}
        <motion.div
          key={activeStage}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-slate-50 border border-slate-200/70 rounded-xl p-4"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <span className="text-[11px] font-medium text-pink-700 block mb-0.5">
                {stages[activeStage].subtitle}
              </span>
              <h4 className="text-sm font-bold text-slate-800">
                {stages[activeStage].title}
              </h4>
            </div>
            <span className="text-[10px] font-medium bg-white text-slate-700 border border-slate-200 px-2 py-0.5 rounded-full shrink-0">
              {stages[activeStage].status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-200/60 text-xs">
            <div className="bg-white p-2.5 rounded-lg border border-slate-200/60">
              <span className="text-[10px] text-slate-400 block mb-1">
                {language === 'en' ? 'Key Metric' : 'شاخص کلیدی'}
              </span>
              <span className="font-semibold text-slate-700">{stages[activeStage].badge}</span>
            </div>
            <div className="bg-white p-2.5 rounded-lg border border-slate-200/60">
              <span className="text-[10px] text-slate-400 block mb-1">
                {language === 'en' ? 'Audit Status' : 'وضعیت پایش'}
              </span>
              <span className="font-semibold text-slate-700">{stages[activeStage].progress}</span>
            </div>
          </div>
        </motion.div>

        {/* Minimal Bottom Trust Pill */}
        <div className="mt-4 flex items-center justify-between text-[11px] text-slate-500 px-1">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-pink-700" />
            <span>
              {language === 'en'
                ? 'Aligned with PMI & ISO 21500 standards'
                : 'منطبق بر متدولوژی‌های استاندارد PMI و ISO 21500'}
            </span>
          </div>
          <button 
            onClick={() => setActiveStage((prev) => (prev + 1) % stages.length)}
            className="flex items-center gap-1 text-pink-700 hover:text-pink-800 font-medium transition-colors"
          >
            <span>{language === 'en' ? 'Next Stage' : 'گام بعد'}</span>
            <ArrowIcon className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
