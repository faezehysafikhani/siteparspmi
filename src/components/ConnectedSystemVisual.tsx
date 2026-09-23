import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users2, 
  Building, 
  Briefcase, 
  Cpu, 
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SystemNode {
  id: 'teams' | 'sites' | 'executives';
  title: string;
  subTitle: string;
  enTitle: string;
  icon: React.ElementType;
  position: 'top' | 'bottom-right' | 'bottom-left';
  dataStream: string;
  deliverables: string[];
  statusBadge: string;
}

const SYSTEM_NODES_FA: SystemNode[] = [
  {
    id: 'executives',
    title: 'مدیریت ارشد و ارکان تصمیم‌گیر',
    subTitle: 'اتخاذ تصمیمات استراتژیک',
    enTitle: 'Executive Leadership & PMO',
    icon: Briefcase,
    position: 'top',
    dataStream: 'گزارش‌های انحراف زمان، شاخص‌های ارزش کسب‌شده (EVM) و تصمیم‌گیری‌های کلان سبد',
    deliverables: ['داشبورد Power BI مدیران', 'تحلیل ریسک و سناریوها', 'تخصیص بودجه و سرمایه'],
    statusBadge: 'پایش استراتژیک'
  },
  {
    id: 'teams',
    title: 'تیم‌های مهندسی و برنامه‌ریزی',
    subTitle: 'تدوین WBS و زمان‌بندی',
    enTitle: 'Engineering & Project Controls',
    icon: Users2,
    position: 'bottom-right',
    dataStream: 'ساختار شکست کار (WBS)، شبکه زمان‌بندی Primavera P6 و بسته‌های مهندسی EDMS',
    deliverables: ['پایش مسیر بحرانی (CPM)', 'کنترل مدارک مهندسی', 'به‌روزرسانی هفتگی برنامه'],
    statusBadge: 'یکپارچه‌سازی فرآیند'
  },
  {
    id: 'sites',
    title: 'پروژه‌ها و کارگاه‌های اجرایی',
    subTitle: 'ثبت احجام واقعی کار',
    enTitle: 'Sites & EPC Operations',
    icon: Building,
    position: 'bottom-left',
    dataStream: 'احجام کار انجام‌شده، صورت‌وضعیت پیمانکاران، پیشرفت فیزیکی واقعی و کنترل ادعا',
    deliverables: ['گزارش روزانه کارگاهی', 'تایید صورت‌وضعیت‌ها', 'مدیریت انحرافات کیفی'],
    statusBadge: 'جریان داده زنده'
  }
];

const SYSTEM_NODES_EN: SystemNode[] = [
  {
    id: 'executives',
    title: 'Executive Leadership & PMO',
    subTitle: 'Strategic Decision-Making',
    enTitle: 'Executive Leadership & PMO',
    icon: Briefcase,
    position: 'top',
    dataStream: 'Variance reports, Earned Value (EVM) metrics, and portfolio capital reallocations',
    deliverables: ['Executive Power BI Dashboards', 'Risk & Scenario Modelling', 'Capital Allocation Gateway'],
    statusBadge: 'Strategic Telemetry'
  },
  {
    id: 'teams',
    title: 'Engineering & Project Controls',
    subTitle: 'WBS & Schedule Baseline',
    enTitle: 'Engineering & Project Controls',
    icon: Users2,
    position: 'bottom-right',
    dataStream: 'Work Breakdown Structure (WBS), Primavera P6 CPM schedule, and EDMS engineering packages',
    deliverables: ['Critical Path (CPM) Tracking', 'Engineering Document Review', 'Weekly Schedule Updates'],
    statusBadge: 'Process Integration'
  },
  {
    id: 'sites',
    title: 'Sites & EPC Operations',
    subTitle: 'Actual Physical Volumes',
    enTitle: 'Sites & EPC Operations',
    icon: Building,
    position: 'bottom-left',
    dataStream: 'As-built physical quantities, contractor payment claims, site progress, and delay events',
    deliverables: ['Daily Construction Logs', 'Payment App Verification', 'Quality Conformance Tracking'],
    statusBadge: 'Live Data Stream'
  }
];

export const ConnectedSystemVisual: React.FC = () => {
  const { language, isRTL } = useLanguage();
  const [activeNodeId, setActiveNodeId] = useState<'teams' | 'sites' | 'executives'>('executives');

  const nodes = language === 'en' ? SYSTEM_NODES_EN : SYSTEM_NODES_FA;
  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[0];

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs space-y-6 text-start select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-bold text-pink-700 uppercase tracking-wider block mb-1">
            {language === 'en' ? 'Information Flow Architecture' : 'معماری جریان اطلاعات'}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            {language === 'en' ? 'Connected PMIS Ecosystem' : 'اکوسیستم متصل حاکمیت پروژه (Connected PMIS)'}
          </h3>
        </div>
        <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full self-start sm:self-auto">
          {language === 'en' ? 'Bi-directional Real-Time Data Flow' : 'جریان داده ۲ طرفه و برخط'}
        </span>
      </div>

      {/* Interactive System Canvas / Diagram */}
      <div className="relative py-6 px-2 bg-slate-50/70 border border-slate-100 rounded-xl overflow-hidden">
        {/* Subtle decorative grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:24px_24px] opacity-60"></div>

        {/* Dynamic SVG Connecting Lines between Central Hub and 3 Nodes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {/* Top Line to Hub */}
          <line
            x1="50%"
            y1="22%"
            x2="50%"
            y2="50%"
            stroke={activeNodeId === 'executives' ? '#DB2777' : '#cbd5e1'}
            strokeWidth={activeNodeId === 'executives' ? '2.5' : '1.5'}
            strokeDasharray={activeNodeId === 'executives' ? '4 2' : 'none'}
            className={`transition-colors duration-300 ${activeNodeId === 'executives' ? 'active-system-line' : ''}`}
          />
          {/* Bottom-Right Line to Hub */}
          <line
            x1="50%"
            y1="50%"
            x2="78%"
            y2="78%"
            stroke={activeNodeId === 'teams' ? '#DB2777' : '#cbd5e1'}
            strokeWidth={activeNodeId === 'teams' ? '2.5' : '1.5'}
            strokeDasharray={activeNodeId === 'teams' ? '4 2' : 'none'}
            className={`transition-colors duration-300 ${activeNodeId === 'teams' ? 'active-system-line' : ''}`}
          />
          {/* Bottom-Left Line to Hub */}
          <line
            x1="50%"
            y1="50%"
            x2="22%"
            y2="78%"
            stroke={activeNodeId === 'sites' ? '#DB2777' : '#cbd5e1'}
            strokeWidth={activeNodeId === 'sites' ? '2.5' : '1.5'}
            strokeDasharray={activeNodeId === 'sites' ? '4 2' : 'none'}
            className={`transition-colors duration-300 ${activeNodeId === 'sites' ? 'active-system-line' : ''}`}
          />
        </svg>

        {/* 1. Top Node: Executives */}
        <div className="relative z-10 flex justify-center mb-10">
          <button
            onClick={() => setActiveNodeId('executives')}
            className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all duration-200 ${
              activeNodeId === 'executives'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-4 ring-pink-500/20 scale-105'
                : 'bg-white text-slate-700 border-slate-200 hover:border-pink-300 hover:bg-slate-50'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              activeNodeId === 'executives' ? 'bg-pink-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              <Briefcase className="w-4 h-4" />
            </div>
            <div className="text-start">
              <span className="text-xs font-bold block leading-none">
                {language === 'en' ? 'Leadership & PMO' : 'مدیریت ارشد و PMO'}
              </span>
              <span className={`text-[10px] block mt-1 ${
                activeNodeId === 'executives' ? 'text-pink-300' : 'text-slate-400'
              }`}>
                {nodes[0].subTitle}
              </span>
            </div>
          </button>
        </div>

        {/* 2. Center Hub Node */}
        <div className="relative z-10 flex justify-center my-6">
          <div className="relative bg-gradient-to-br from-pink-600 to-pink-700 text-white px-5 py-3 rounded-2xl shadow-md border-2 border-white flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div className="text-start">
              <span className="text-[10px] font-mono text-pink-200 block uppercase tracking-wider">
                EPMIS Hub Core
              </span>
              <span className="text-xs sm:text-sm font-black">
                {language === 'en' ? 'Integrated Project Governance Data Lake' : 'پایگاه داده یکپارچه حاکمیت پروژه'}
              </span>
            </div>
          </div>
        </div>

        {/* 3. Bottom Row: Sites and Teams */}
        <div className="relative z-10 flex justify-between items-center px-2 sm:px-6 pt-6">
          {/* Sites & Operations */}
          <button
            onClick={() => setActiveNodeId('sites')}
            className={`group flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border transition-all duration-200 ${
              activeNodeId === 'sites'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-4 ring-pink-500/20 scale-105'
                : 'bg-white text-slate-700 border-slate-200 hover:border-pink-300 hover:bg-slate-50'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              activeNodeId === 'sites' ? 'bg-pink-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              <Building className="w-4 h-4" />
            </div>
            <div className="text-start">
              <span className="text-xs font-bold block leading-none">
                {language === 'en' ? 'Sites & Contractors' : 'کارگاه‌ها و پیمانکاران'}
              </span>
              <span className={`text-[10px] block mt-1 ${
                activeNodeId === 'sites' ? 'text-pink-300' : 'text-slate-400'
              }`}>
                {nodes[2].subTitle}
              </span>
            </div>
          </button>

          {/* Teams & Engineering */}
          <button
            onClick={() => setActiveNodeId('teams')}
            className={`group flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border transition-all duration-200 ${
              activeNodeId === 'teams'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-4 ring-pink-500/20 scale-105'
                : 'bg-white text-slate-700 border-slate-200 hover:border-pink-300 hover:bg-slate-50'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              activeNodeId === 'teams' ? 'bg-pink-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              <Users2 className="w-4 h-4" />
            </div>
            <div className="text-start">
              <span className="text-xs font-bold block leading-none">
                {language === 'en' ? 'Engineering & Controls' : 'تیم‌های مهندسی و کنترل'}
              </span>
              <span className={`text-[10px] block mt-1 ${
                activeNodeId === 'teams' ? 'text-pink-300' : 'text-slate-400'
              }`}>
                {nodes[1].subTitle}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Dynamic Detail Card for Active Node */}
      <motion.div
        key={activeNode.id}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pink-600"></span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900">
              {language === 'en' ? `Interactive Stream: ${activeNode.title}` : `جریان تعاملی: ${activeNode.title}`}
            </h4>
          </div>
          <span className="text-[10px] font-semibold text-pink-700 bg-pink-50 border border-pink-100 px-2.5 py-0.5 rounded-full">
            {activeNode.statusBadge}
          </span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          <strong className="text-slate-800">
            {language === 'en' ? 'Data Exchange with Core Hub: ' : 'تبادل اطلاعات با هسته سامانه: '}
          </strong>
          {activeNode.dataStream}
        </p>

        {/* Deliverables tags */}
        <div className="pt-2 border-t border-slate-200/60 flex flex-wrap gap-2 text-xs">
          {activeNode.deliverables.map((d, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 text-[11px] bg-white text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 font-medium"
            >
              <CheckCircle2 className="w-3 h-3 text-pink-600" />
              <span>{d}</span>
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

