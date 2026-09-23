import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface PortfolioItem {
  id: string;
  code: string;
  name: string;
  sector: string;
  priority: string;
  priorityColor: string;
  phase: string;
  status: string;
  statusColor: string;
  spi: number;
  cpi: number;
  progressPercent: number;
  budgetAllocated: string;
  milestoneNext: string;
}

const SAMPLE_PORTFOLIO_FA: PortfolioItem[] = [
  {
    id: 'proj-1',
    code: 'PRJ-PETRO-01',
    name: 'طرح توسعه الفین و پتروشیمی خلیج‌فارس',
    sector: 'نفت و گاز و پتروشیمی',
    priority: 'بحرانی',
    priorityColor: 'bg-rose-50 text-rose-700 border-rose-200',
    phase: 'تدارکات و خرید EPC',
    status: 'سبز (مطابق برنامه)',
    statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    spi: 1.02,
    cpi: 0.98,
    progressPercent: 68,
    budgetAllocated: '۲۴۰ میلیارد تومان',
    milestoneNext: 'ورود تجهیزات فرآیندی راکتور به سایت'
  },
  {
    id: 'proj-2',
    code: 'PRJ-INFRA-04',
    name: 'احداث باند دوم بزرگراه ترانزیتی جنوب',
    sector: 'زیرساخت و عمران',
    priority: 'بالا',
    priorityColor: 'bg-amber-50 text-amber-700 border-amber-200',
    phase: 'عملیات خاکی و پل‌سازی',
    status: 'زرد (هشدار انحراف)',
    statusColor: 'text-amber-700 bg-amber-50 border-amber-200',
    spi: 0.93,
    cpi: 1.01,
    progressPercent: 42,
    budgetAllocated: '۱۸۰ میلیارد تومان',
    milestoneNext: 'تکمیل عرشه پل کیلومتر ۳۸ و آسفالت لایه بیندر'
  },
  {
    id: 'proj-3',
    code: 'PRJ-FINTECH-02',
    name: 'مدرن‌سازی سامانه یکپارچه بانکی و مالی',
    sector: 'فناوری و صنایع مالی',
    priority: 'استراتژیک',
    priorityColor: 'bg-pink-50 text-pink-700 border-pink-200',
    phase: 'آزمون پذیرش کاربر (UAT)',
    status: 'سبز (مطابق برنامه)',
    statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    spi: 1.00,
    cpi: 1.04,
    progressPercent: 88,
    budgetAllocated: '۹۵ میلیارد تومان',
    milestoneNext: 'مهاجرت نهایی شعب و استقرار سرویس پایلوت'
  },
  {
    id: 'proj-4',
    code: 'PRJ-IND-07',
    name: 'توسعه خط مونتاژ اتوماتیک قطعات خودرو',
    sector: 'تولید و صنعت',
    priority: 'استاندارد',
    priorityColor: 'bg-slate-100 text-slate-700 border-slate-200',
    phase: 'نصب تجهیزات روباتیک',
    status: 'سبز (مطابق برنامه)',
    statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    spi: 0.98,
    cpi: 0.99,
    progressPercent: 55,
    budgetAllocated: '۱۱۰ میلیارد تومان',
    milestoneNext: 'کالیبراسیون سنسورهای بینایی ماشین'
  }
];

const SAMPLE_PORTFOLIO_EN: PortfolioItem[] = [
  {
    id: 'proj-1',
    code: 'PRJ-PETRO-01',
    name: 'Gulf Olefins & Petrochemicals Expansion',
    sector: 'Oil, Gas & Petrochemical',
    priority: 'Critical',
    priorityColor: 'bg-rose-50 text-rose-700 border-rose-200',
    phase: 'EPC Procurement',
    status: 'Green (On Track)',
    statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    spi: 1.02,
    cpi: 0.98,
    progressPercent: 68,
    budgetAllocated: '$85M Capital',
    milestoneNext: 'Reactor process equipment site delivery'
  },
  {
    id: 'proj-2',
    code: 'PRJ-INFRA-04',
    name: 'Southern Transit Highway Dual Carriageway',
    sector: 'Infrastructure & Civil',
    priority: 'High',
    priorityColor: 'bg-amber-50 text-amber-700 border-amber-200',
    phase: 'Earthworks & Bridges',
    status: 'Amber (Variance Warning)',
    statusColor: 'text-amber-700 bg-amber-50 border-amber-200',
    spi: 0.93,
    cpi: 1.01,
    progressPercent: 42,
    budgetAllocated: '$62M Capital',
    milestoneNext: 'Bridge deck completion KM38 and binder asphalt'
  },
  {
    id: 'proj-3',
    code: 'PRJ-FINTECH-02',
    name: 'Core Banking & Payment Modernization',
    sector: 'FinTech & Banking',
    priority: 'Strategic',
    priorityColor: 'bg-pink-50 text-pink-700 border-pink-200',
    phase: 'User Acceptance Test (UAT)',
    status: 'Green (On Track)',
    statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    spi: 1.00,
    cpi: 1.04,
    progressPercent: 88,
    budgetAllocated: '$32M Capital',
    milestoneNext: 'Branch migration and pilot cutover sign-off'
  },
  {
    id: 'proj-4',
    code: 'PRJ-IND-07',
    name: 'Automated EV Component Assembly Line',
    sector: 'Manufacturing & Industry',
    priority: 'Standard',
    priorityColor: 'bg-slate-100 text-slate-700 border-slate-200',
    phase: 'Robotics Integration',
    status: 'Green (On Track)',
    statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    spi: 0.98,
    cpi: 0.99,
    progressPercent: 55,
    budgetAllocated: '$38M Capital',
    milestoneNext: 'Machine vision sensor calibration'
  }
];

export const PortfolioMatrixVisual: React.FC = () => {
  const { language } = useLanguage();
  const portfolio = language === 'en' ? SAMPLE_PORTFOLIO_EN : SAMPLE_PORTFOLIO_FA;

  const [selectedProjectId, setSelectedProjectId] = useState<string>(portfolio[0].id);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const activeId = hoveredProjectId || selectedProjectId;
  const activeProject = portfolio.find((p) => p.id === activeId) || portfolio[0];

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs space-y-6 text-start select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-bold text-pink-700 uppercase tracking-wider block mb-1">
            {language === 'en' ? 'Strategic Portfolio Telemetry' : 'پایش هوشمند سبد پروژه‌ها'}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            {language === 'en' ? 'Interactive PPM Portfolio Matrix' : 'داشبورد تعاملی پورتفولیو (Strategic PPM Matrix)'}
          </h3>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
            {language === 'en' ? 'Active Mega-Projects: 4 Portfolios' : 'تعداد پروژه‌های فعال: ۴ طرح کلان'}
          </span>
        </div>
      </div>

      {/* Grid of Interactive Project Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {portfolio.map((item) => {
          const isSelected = activeId === item.id;

          return (
            <div
              key={item.id}
              onClick={() => setSelectedProjectId(item.id)}
              onMouseEnter={() => setHoveredProjectId(item.id)}
              onMouseLeave={() => setHoveredProjectId(null)}
              className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-pink-500/30'
                  : 'bg-white text-slate-800 border-slate-200/90 hover:border-pink-300 hover:bg-slate-50'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className={`font-mono px-2 py-0.5 rounded border text-[10px] ${
                    isSelected ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-50 text-slate-500 border-slate-200'
                  }`}>
                    {item.code}
                  </span>
                  <span className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${
                    isSelected ? 'bg-pink-900/60 text-pink-300 border-pink-700/60' : item.priorityColor
                  }`}>
                    {language === 'en' ? 'Priority: ' : 'اولویت: '}{item.priority}
                  </span>
                </div>

                <h4 className="text-xs sm:text-sm font-bold leading-snug line-clamp-1">
                  {item.name}
                </h4>

                <div className="flex items-center justify-between text-[11px]">
                  <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                    {language === 'en' ? 'Phase: ' : 'مرحله: '}{item.phase}
                  </span>
                  <span className={`font-bold font-mono ${isSelected ? 'text-pink-400' : 'text-slate-900'}`}>
                    {item.progressPercent}%
                  </span>
                </div>

                {/* Progress Mini Bar */}
                <div className="w-full h-1.5 bg-slate-200/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isSelected ? 'bg-pink-500' : 'bg-pink-700'
                    }`}
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Status and Health */}
              <div className="pt-2 border-t border-slate-100/20 flex items-center justify-between text-[10px]">
                <span className={isSelected ? 'text-slate-400' : 'text-slate-400'}>
                  {language === 'en' ? 'Sector: ' : 'بخش: '}{item.sector}
                </span>
                <span className={`font-bold ${isSelected ? 'text-emerald-400' : 'text-emerald-700'}`}>
                  SPI: {item.spi} | CPI: {item.cpi}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Project Full Health Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="bg-slate-50 border border-slate-200/90 rounded-xl p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
            <div className="space-y-0.5">
              <span className="text-[11px] font-mono text-slate-400 block">{activeProject.code}</span>
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>{activeProject.name}</span>
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-[11px] px-2.5 py-1 rounded-full border font-semibold ${activeProject.statusColor}`}>
                {activeProject.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
              <span className="text-[10px] text-slate-400 block">{language === 'en' ? 'Schedule Index (SPI)' : 'شاخص زمان (SPI)'}</span>
              <span className="text-sm font-black text-slate-900 font-mono mt-0.5 block">{activeProject.spi}</span>
            </div>
            <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
              <span className="text-[10px] text-slate-400 block">{language === 'en' ? 'Cost Index (CPI)' : 'شاخص هزینه (CPI)'}</span>
              <span className="text-sm font-black text-slate-900 font-mono mt-0.5 block">{activeProject.cpi}</span>
            </div>
            <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
              <span className="text-[10px] text-slate-400 block">{language === 'en' ? 'Physical Progress' : 'پیشرفت فیزیکی'}</span>
              <span className="text-sm font-black text-pink-700 font-mono mt-0.5 block">{activeProject.progressPercent}%</span>
            </div>
            <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
              <span className="text-[10px] text-slate-400 block">{language === 'en' ? 'Approved Budget' : 'بودجه مصوب'}</span>
              <span className="text-xs font-bold text-slate-800 mt-0.5 block">{activeProject.budgetAllocated}</span>
            </div>
          </div>

          <div className="bg-white p-3 rounded-lg border border-slate-200/70 text-xs flex items-center justify-between">
            <span className="font-semibold text-slate-700">
              {language === 'en' ? 'Upcoming Key Milestone:' : 'مایل‌استون کلیدی پیش‌رو:'}
            </span>
            <span className="text-pink-800 font-medium">{activeProject.milestoneNext}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="text-[11px] text-slate-400 text-center">
        {language === 'en'
          ? 'Hover or tap any project card to inspect real-time EVM health metrics and milestone data.'
          : 'با حرکت ماوس یا لمس هر کارت، مقادیر شاخص‌های EVM و وضعیت تصمیم‌گیری سبد پروژه به‌روزرسانی می‌شود.'}
      </p>
    </div>
  );
};

