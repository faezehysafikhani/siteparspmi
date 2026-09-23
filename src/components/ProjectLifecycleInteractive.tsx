import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  CalendarClock, 
  PlayCircle, 
  Activity, 
  CheckCircle,
  Layers,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface StageInfo {
  id: number;
  label: string;
  enTitle: string;
  icon: React.ElementType;
  keyOutput: string;
  tools: string[];
  governanceKPI: string;
  summary: string;
}

const LIFECYCLE_STAGES_FA: StageInfo[] = [
  {
    id: 0,
    label: 'شروع و منشور',
    enTitle: 'Project Initiation',
    icon: Play,
    keyOutput: 'منشور مصوب پروژه (Project Charter)',
    tools: ['تحلیل ذی‌نفعان', 'ماتریس RACI', 'توجیه استراتژیک'],
    governanceKPI: 'تصویب سرمایه‌گذاری (IRR/NPV)',
    summary: 'تعریف شفاف محدوده کلان، انتصاب مدیر پروژه و تثبیت اهداف تجاری مورد توافق کارفرما.'
  },
  {
    id: 1,
    label: 'برنامه‌ریزی یکپارچه',
    enTitle: 'Integrated Planning',
    icon: CalendarClock,
    keyOutput: 'خطوط مبنای هزینه و زمان (Baselines)',
    tools: ['ساختار WBS و CBS', 'شبکه CPM با P6/MSP', 'ماتریس ارزیابی ریسک'],
    governanceKPI: 'تحقق بودجه و زمان‌بندی مبنا',
    summary: 'تهیه برنامه تفصیلی، تعریف مایل‌استون‌های پرداخت و تحلیل مسیر بحرانی منابع.'
  },
  {
    id: 2,
    label: 'هدایت و اجرا',
    enTitle: 'Execution & Delivery',
    icon: PlayCircle,
    keyOutput: 'بسته‌های کاری و احجام اجرایی (Work Packages)',
    tools: ['گردش کار EDMS', 'سیستم مدیریت ادعا و تاخیرات', 'تدارکات و خرید EPC'],
    governanceKPI: 'نرخ تحقق احجام فیزیکی ماهانه',
    summary: 'هماهنگی تیم‌های مهندسی، پیمانکاران و تامین‌کنندگان جهت تحویل مطابق استاندارد کیفیت.'
  },
  {
    id: 3,
    label: 'پایش و کنترل',
    enTitle: 'Monitoring & EVM',
    icon: Activity,
    keyOutput: 'داشبوردهای هوش تجاری و شاخص‌های EVM',
    tools: ['شاخص‌های زمانی و هزینه‌ای (SPI/CPI)', 'تحلیل واریانس', 'پیش‌بینی هزینه در تکمیل (EAC)'],
    governanceKPI: 'انحراف زیر ۳٪ از خط مبنا',
    summary: 'سنجش برخط پیشرفت واقعی در برابر برنامه و اجرای اقدامات اصلاحی زودهنگام.'
  },
  {
    id: 4,
    label: 'تحویل و درس‌آموخته',
    enTitle: 'Handover & Lessons Learned',
    icon: CheckCircle,
    keyOutput: 'صورت‌جلسه تحویل دائم و کتابچه تجربیات',
    tools: ['آرشیو مدارک As-Built', 'بانک دانش سازمانی', 'تسویه‌حساب نهایی پیمانکاران'],
    governanceKPI: 'تثبیت ۱۰۰٪ انطباق کیفی',
    summary: 'انتقال کامل پروژه به بهره‌بردار و ثبت ساختاریافته درس‌آموخته‌ها در سامانه PMIS.'
  }
];

const LIFECYCLE_STAGES_EN: StageInfo[] = [
  {
    id: 0,
    label: 'Initiation & Charter',
    enTitle: 'Project Initiation',
    icon: Play,
    keyOutput: 'Approved Project Charter',
    tools: ['Stakeholder Matrix', 'RACI Chart', 'Business Case'],
    governanceKPI: 'Investment Gate Sign-off (IRR/NPV)',
    summary: 'High-level scope baseline, PM appointment, and strategic commercial objectives agreement.'
  },
  {
    id: 1,
    label: 'Integrated Planning',
    enTitle: 'Integrated Planning',
    icon: CalendarClock,
    keyOutput: 'Time & Cost Baselines',
    tools: ['WBS & CBS Dictionaries', 'CPM Schedules (P6/MSP)', 'Risk Register'],
    governanceKPI: 'Baseline Budget & Timeline Lock',
    summary: 'Detailed work plans, cash flow curves, payment milestones, and critical path analysis.'
  },
  {
    id: 2,
    label: 'Execution & Delivery',
    enTitle: 'Execution & Delivery',
    icon: PlayCircle,
    keyOutput: 'Work Packages & Deliverables',
    tools: ['EDMS Workflows', 'Claims & Delay Logs', 'EPC Procurement'],
    governanceKPI: 'Monthly Physical Volume Delivery',
    summary: 'Cross-functional orchestration of engineering, contractors, and suppliers to specifications.'
  },
  {
    id: 3,
    label: 'Monitoring & EVM',
    enTitle: 'Monitoring & EVM',
    icon: Activity,
    keyOutput: 'BI Dashboards & EVM Metrics',
    tools: ['Earned Value (SPI/CPI)', 'Variance Analysis', 'Estimate at Completion (EAC)'],
    governanceKPI: 'Under 3% Baseline Variance',
    summary: 'Real-time telemetry of actuals vs baseline with automated proactive corrective interventions.'
  },
  {
    id: 4,
    label: 'Handover & Closure',
    enTitle: 'Handover & Lessons Learned',
    icon: CheckCircle,
    keyOutput: 'Final Acceptance & Lessons Learned',
    tools: ['As-Built Archive', 'Enterprise Knowledge Base', 'Commercial Final Settlement'],
    governanceKPI: '100% Quality Conformance',
    summary: 'Asset transfer to operator and structured capture of project learnings into enterprise PMIS.'
  }
];

export const ProjectLifecycleInteractive: React.FC = () => {
  const { language, isRTL } = useLanguage();
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [hoveredStageId, setHoveredStageId] = useState<number | null>(null);

  const stages = language === 'en' ? LIFECYCLE_STAGES_EN : LIFECYCLE_STAGES_FA;
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const displayStageId = hoveredStageId !== null ? hoveredStageId : activeStageId;
  const currentStage = stages[displayStageId];

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-7 border border-slate-800 shadow-sm space-y-6 text-start select-none">
      {/* Visual Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
            <span className="text-[11px] font-bold text-pink-400 uppercase tracking-wider">
              {language === 'en' ? '5-Phase Process Model' : 'مدل فرآیندی ۵ گانه'}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            {language === 'en' ? 'Project Governance Lifecycle' : 'چرخه حیات حاکمیت پروژه (Project Lifecycle)'}
          </h3>
        </div>
        <span className="text-[11px] text-slate-400 font-mono bg-slate-800/80 px-2.5 py-1 rounded-lg self-start sm:self-auto" dir="ltr">
          ISO 21500 / PMI Standard
        </span>
      </div>

      {/* Interactive Process Flow Bar */}
      <div className="relative py-2">
        {/* Background Connecting Track */}
        <div className="absolute top-6 right-6 left-6 h-1 bg-slate-800 -z-0 rounded-full">
          <motion.div
            className={`h-full bg-gradient-to-l from-pink-600 to-pink-400 rounded-full ${isRTL ? 'origin-right' : 'origin-left'}`}
            initial={{ width: '0%' }}
            animate={{ width: `${((displayStageId) / (stages.length - 1)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* 5 Node Buttons */}
        <div className="relative z-10 flex justify-between items-start gap-1">
          {stages.map((stg) => {
            const isSelected = displayStageId === stg.id;
            const isPassed = displayStageId >= stg.id;
            const IconComponent = stg.icon;
            const stepLabel = isRTL ? `گام ۰${stg.id + 1}` : `Step 0${stg.id + 1}`;

            return (
              <button
                key={stg.id}
                onClick={() => {
                  setActiveStageId(stg.id);
                  setHoveredStageId(null);
                }}
                onMouseEnter={() => setHoveredStageId(stg.id)}
                onMouseLeave={() => setHoveredStageId(null)}
                className="group flex flex-col items-center focus:outline-none transition-all flex-1"
              >
                {/* Node Pill */}
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                    isSelected
                      ? 'bg-pink-600 text-white shadow-lg shadow-pink-600/30 scale-110 ring-4 ring-pink-500/20'
                      : isPassed
                      ? 'bg-slate-800 text-pink-400 border border-pink-500/40'
                      : 'bg-slate-800/80 text-slate-500 border border-slate-700 group-hover:border-slate-500 group-hover:text-slate-300'
                  }`}
                >
                  <IconComponent className="w-5 h-5 transition-transform group-hover:scale-110" />
                </div>

                {/* Node Label */}
                <span
                  className={`text-[10px] sm:text-xs font-semibold mt-2.5 text-center leading-tight transition-colors ${
                    isSelected
                      ? 'text-pink-400 font-bold'
                      : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  {stg.label}
                </span>
                <span className="text-[9px] text-slate-500 font-mono hidden sm:block mt-0.5">
                  {stepLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Detail Card for the Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="bg-slate-800/70 border border-slate-700/80 rounded-xl p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-700/60">
            <div>
              <span className="text-[11px] font-mono text-pink-400 block mb-0.5">
                {currentStage.enTitle}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span>{language === 'en' ? `Phase: ${currentStage.label}` : `مرحله ${currentStage.label}`}</span>
                <span className="text-[10px] bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded border border-pink-500/30">
                  {language === 'en' ? 'Deliverable: ' : 'خروجی کلیدی: '}{currentStage.keyOutput}
                </span>
              </h4>
            </div>
            <div className="text-start bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700 shrink-0">
              <span className="text-[10px] text-slate-400 block">{language === 'en' ? 'Governance Metric (KPI):' : 'معیار حاکمیت (KPI):'}</span>
              <span className="text-xs font-bold text-emerald-400">{currentStage.governanceKPI}</span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {currentStage.summary}
          </p>

          {/* Interactive Tools Badges */}
          <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-pink-400" />
              <span>{language === 'en' ? 'Frameworks & Operational Tools:' : 'ابزارها و چارچوب‌های عملیاتی:'}</span>
            </span>
            {currentStage.tools.map((t, idx) => (
              <span
                key={idx}
                className="text-[11px] bg-slate-900/90 text-slate-200 px-2.5 py-1 rounded-md border border-slate-700 hover:border-pink-500/50 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Helper Footer Hint */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
        <span>{language === 'en' ? 'Click or tap any phase to view methodology details and key deliverables.' : 'با لمس یا کلیک روی هر گام، جزئیات متدولوژی و اقلام تحویل نمایش داده می‌شود.'}</span>
        <button
          onClick={() => setActiveStageId((prev) => (prev + 1) % stages.length)}
          className="text-pink-400 hover:text-pink-300 font-semibold flex items-center gap-1 transition-colors"
        >
          <span>{language === 'en' ? 'Next Phase' : 'گام بعد'}</span>
          <ArrowIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

