import React, { useState } from 'react';
import { SectionId } from '../types';
import {
  Server,
  ShieldCheck,
  GraduationCap,
  Activity,
  Database,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Layers,
  Cpu,
  Users,
  Lock,
  HardDrive,
  Terminal,
  Sliders,
  Zap,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

// Dedicated purpose-built project imagery
import installationInfraImg from '../assets/images/installation_infrastructure.svg';
import roleBasedTrainingImg from '../assets/images/role_based_training.svg';
import golivePmoControlImg from '../assets/images/golive_pmo_control.svg';

interface SupportInstallationViewProps {
  onNavigate?: (section: SectionId) => void;
  onRequestConsultation?: () => void;
}

export const SupportInstallationView: React.FC<SupportInstallationViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  const { language, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  // Interactive states
  const [activeInstallStep, setActiveInstallStep] = useState<number>(0);
  const [activeAudience, setActiveAudience] = useState<number>(0);
  const [activeMigrationNode, setActiveMigrationNode] = useState<number>(0);

  // Concise, scannable bilingual content strictly adhering to brand rules (مدیریت پروژه پارس / Pars Project Management)
  const content = {
    fa: {
      badge: 'خدمات تخصصی مدیریت پروژه پارس',
      title: 'خدمات نصب، استقرار و آموزش',
      subtitle:
        'استقرار مهندسی‌شده سامانه سازمانی، انتقال دانش عمیق به تیم‌ها و همراهی اختصاصی تا رسیدن به ثبات و خوداتکایی کامل عملیاتی.',
      highlights: [
        { label: 'آماده‌سازی زیرساخت', sub: 'سخت‌افزار، امنیت و بانک اطلاعاتی' },
        { label: 'آموزش نقش‌محور', sub: 'کاربران، راهبران IT و مدیران ارشد' },
        { label: 'یکپارچه‌سازی ERP', sub: 'مهاجرت داده و وب‌سرویس‌ها' },
        { label: 'پایش Go-Live', sub: 'تثبیت فرآیندها و SLA پایدار' },
      ],

      // Section 1: Standard Installation
      sec1: {
        tag: 'گام اول',
        title: 'نصب و راه‌اندازی استاندارد زیرساخت',
        steps: [
          {
            id: 0,
            title: 'بررسی پیش‌نیازها',
            tag: 'سخت‌افزار و شبکه',
            icon: Server,
            points: ['اعتبارسنجی CPU، حافظه RAM و دیسک NVMe', 'پیکربندی فایروال و پورت‌های شبکه', 'تست Latency و دامنه‌های سازمانی'],
          },
          {
            id: 1,
            title: 'پیکربندی دیتابیس',
            tag: 'بانک اطلاعاتی',
            icon: Database,
            points: ['تنظیم Schema و Collation فارسی/انگلیسی', 'جداسازی سطوح کاربری و اتصال امن', 'بهینه‌سازی ایندکس‌ها و Connection Pool'],
          },
          {
            id: 2,
            title: 'استقرار هسته پارس',
            tag: 'ماژول‌های پایه',
            icon: Cpu,
            points: ['نصب ماژول‌ها و وب‌سرویس‌های تجاری', 'اعتبارسنجی سلامت لایه‌ها و Engine', 'فعال‌سازی لایسنس رسمی مدیریت پروژه پارس'],
          },
          {
            id: 3,
            title: 'سخت‌سازی امنیتی',
            tag: 'رمزنگاری و CIS',
            icon: Lock,
            points: ['نصب گواهی امنیتی SSL/TLS معتبر', 'بستن پورت‌های مازاد و ممانعت از نفوذ', 'اعمال سیاست‌های نشست امن و رمز عبور'],
          },
          {
            id: 4,
            title: 'تست عملکردی نهایی',
            tag: 'صحه‌گذاری End-to-End',
            icon: CheckCircle2,
            points: ['اجرای تست‌های جامع تراکنشی', 'سنجش پاسخگویی تحت بار همزمان', 'تحویل رسمی محیط آماده برای ورود داده'],
          },
        ],
      },

      // Section 2: Training & Knowledge Transfer
      sec2: {
        tag: 'گام دوم',
        title: 'توانمندسازی و آموزش نقش‌محور',
        subtitle: 'کارگاه‌های عملی و انتقال دانش مبتنی بر سناریوهای واقعی سازمان.',
        audiences: [
          {
            id: 0,
            title: 'کاربران عملیاتی و تیم پروژه',
            role: 'ثبت وظایف و پیشرفت',
            icon: Users,
            topics: ['ثبت ساختار شکست کار (WBS)', 'تخصیص منابع و تقویم کاری', 'ثبت تایم‌شیت و پیشرفت فیزیکی', 'کارتابل اسناد و ریسک‌های پروژه'],
          },
          {
            id: 1,
            title: 'راهبران و کارشناسان IT',
            role: 'مدیریت و نگهداری سرور',
            icon: Terminal,
            topics: ['مدیریت کاربران و دسترسی‌ها', 'پشتیبان‌گیری خودکار و بازیابی', 'نظارت بر لاگ‌ها و عیب‌یابی', 'تنظیم وب‌سرویس‌های یکپارچه‌سازی'],
          },
          {
            id: 2,
            title: 'مدیران ارشد و دفاتر PMO',
            role: 'تصمیم‌گیری استراتژیک',
            icon: Layers,
            topics: ['داشبوردهای ارزش کسب‌شده (EVM)', 'تحلیل انحرافات زمان و هزینه', 'گزارش‌گیری تحلیلی لحظه‌ای', 'حاکمیت سبد پروژه‌ها (PPM)'],
          },
        ],
        journey: [
          { step: '۰۱', title: 'نیازسنجی و طرح آموزش' },
          { step: '۰۲', title: 'کارگاه‌های تعاملی عملی' },
          { step: '۰۳', title: 'شبیه‌سازی سناریوهای واقعی' },
          { step: '۰۴', title: 'تحویل ویدیوها و مستندات' },
          { step: '۰۵', title: 'آزمون و استقلال کامل' },
        ],
      },

      // Section 3: Go-Live Early Stabilization
      sec3: {
        tag: 'گام سوم',
        title: 'پشتیبانی دوره بهره‌برداری اولیه (Go-Live)',
        subtitle: 'همراهی بی‌وقفه کارشناسان جهت رفع سریع ابهامات و تثبیت فرآیندها.',
        stats: [
          { title: 'پایش مستمر پایداری', badge: '۹۹.۹٪ SLA', desc: 'نظارت بلادرنگ بر سرعت و سلامت سرور در ساعات اوج مصرف', icon: Activity },
          { title: 'پاسخگویی سریع اولیه', badge: 'پشتیبانی ویژه', desc: 'کانال مستقیم ارتباط با کارشناس استقرار جهت رفع خطاهای احتمالی', icon: Zap },
          { title: 'تیونینگ پارامترها', badge: 'بر مبنای بازخورد', desc: 'بهینه‌سازی کارتابل‌ها، اعلان‌ها و گزارش‌ها طبق عملکرد روزمره تیم', icon: Sliders },
          { title: 'کاهش وابستگی', badge: 'خوداتکایی سازمان', desc: 'توانمندسازی راهبران داخلی تا سطح ۱ پشتیبانی به‌صورت مستقل حل شود', icon: ShieldCheck },
        ],
      },

      // Section 4: Data Migration & Integration
      sec4: {
        tag: 'یکپارچگی سازمانی',
        title: 'مهاجرت داده و ارتباط دوسویه با ERP',
        nodes: [
          {
            id: 0,
            title: 'داده‌های پیشین',
            sub: 'MSP / Excel / سامانه‌های قدیمی',
            points: ['استخراج ساختار WBS و تقویم‌ها', 'پاک‌سازی رکوردهای تکراری', 'اعتبارسنجی تاریخ‌ها و ضرایب'],
          },
          {
            id: 1,
            title: 'موتور نگاشت (ETL)',
            sub: 'Data Mapping & Validation',
            points: ['تطبیق ساختار داده با استاندارد پارس', 'تضمین صحت روابط پیش‌نیازی', 'تست اولیه روی محیط آزمایشی'],
          },
          {
            id: 2,
            title: 'هسته سامانه پارس',
            sub: 'پایگاه داده یکپارچه PMIS',
            points: ['ذخیره اطلاعات زمان، هزینه و اسناد', 'ردیابی کامل سوابق (Audit Trail)', 'پایگاه مرجع برای هوش تجاری'],
          },
          {
            id: 3,
            title: 'اتصال به ERP و مالی',
            sub: 'REST APIs & Webhooks',
            points: ['دریافت هزینه‌های واقعی (Actual Cost)', 'تبادل داده با انبار و تدارکات', 'وب‌سرویس‌های امن با توکن معتبر'],
          },
        ],
      },

      // Section 5: Security & BCP
      sec5: {
        tag: 'امنیت و تداوم',
        title: 'پشتیبان‌گیری، امنیت سرور و تداوم کسب‌وکار',
        cards: [
          { title: 'پشتیبان‌گیری خودکار', target: 'Zero Data Loss', desc: 'پشتیبان تفاضلی روزانه و کامل هفتگی با ذخیره‌سازی خارج از سرور.', icon: HardDrive },
          { title: 'سخت‌سازی امنیتی سرور', target: 'CIS Benchmark', desc: 'پیکربندی امنیتی لایه‌ها، پروتکل TLS 1.3 و ممانعت از نفوذ.', icon: Lock },
          { title: 'آمادگی بازیابی بحران', target: 'RTO < 2h | RPO ≈ 0', desc: 'تعریف و تست دوره‌ای سناریوهای بازیابی فوری در مواقع حادثه.', icon: RefreshCw },
          { title: 'انطباق با BCP', target: 'Business Continuity', desc: 'دستورالعمل‌های شفاف حوادث و هماهنگی کامل با تیم حراست IT.', icon: ShieldCheck },
        ],
      },

      // Section 6: Summary Lifecycle
      sec6: {
        tag: 'مسیر سرتاسری',
        title: 'چرخه جامع استقرار در ۷ مرحله',
        stages: [
          'ارزیابی و طراحی',
          'آماده‌سازی سرور',
          'پیکربندی و داده',
          'آموزش کاربران',
          'افتتاح Go-Live',
          'پایش و بهینه‌سازی',
          'بهره‌برداری مستقل',
        ],
      },

      cta: {
        title: 'آماده ارزیابی زیرساخت و آغاز استقرار هستید؟',
        desc: 'کارشناسان مدیریت پروژه پارس آماده بررسی پیش‌نیازهای فنی متناسب با مقیاس سازمان شما هستند.',
        btnConsult: 'درخواست جلسه بررسی زیرساخت',
        btnServerReq: 'مشاهده سرور مورد نیاز برای نصب',
      },
    },
    en: {
      badge: 'Pars Project Management Specialized Services',
      title: 'Installation, Deployment & Training Services',
      subtitle:
        'Engineered enterprise system deployment, deep role-based knowledge transfer, and dedicated go-live mentorship to guarantee complete operational stability and self-sufficiency.',
      highlights: [
        { label: 'Infrastructure Readiness', sub: 'Hardware, Security & Database' },
        { label: 'Role-Based Training', sub: 'Users, IT Admins & PMO Executives' },
        { label: 'ERP & Data Sync', sub: 'Migration & Secure Web Services' },
        { label: 'Go-Live Stabilization', sub: 'Workflow Tuning & 99.9% SLA' },
      ],

      sec1: {
        tag: 'Step 1',
        title: 'Standard Installation & Infrastructure Setup',
        steps: [
          {
            id: 0,
            title: 'Prerequisite Audit',
            tag: 'Hardware & Network',
            icon: Server,
            points: ['CPU, RAM & NVMe sizing audit', 'Firewall rules & open port policies', 'Network latency & domain binding'],
          },
          {
            id: 1,
            title: 'Database Setup',
            tag: 'Data Architecture',
            icon: Database,
            points: ['Schema deployment with UTF-8 support', 'Least-privilege secure user roles', 'Connection pooling & index tuning'],
          },
          {
            id: 2,
            title: 'Pars Core Deployment',
            tag: 'Base Modules',
            icon: Cpu,
            points: ['Application services & REST APIs', 'Health-check across system layers', 'Genuine Pars Project Management license'],
          },
          {
            id: 3,
            title: 'Security Hardening',
            tag: 'Encryption & CIS',
            icon: Lock,
            points: ['Valid SSL/TLS certificate installation', 'Closing redundant ports & intrusion limits', 'Strict session & password policies'],
          },
          {
            id: 4,
            title: 'Integration Testing',
            tag: 'End-to-End Verification',
            icon: CheckCircle2,
            points: ['Full functional transaction testing', 'Concurrent user load validation', 'Formal handover ready for data entry'],
          },
        ],
      },

      sec2: {
        tag: 'Step 2',
        title: 'Role-Based Training & Knowledge Transfer',
        subtitle: 'Hands-on practical workshops mapped to authentic organizational workflows.',
        audiences: [
          {
            id: 0,
            title: 'Operational Users & Project Teams',
            role: 'Tasks & Progress Logging',
            icon: Users,
            topics: ['Work Breakdown Structure (WBS) creation', 'Resource allocation & calendar assignments', 'Daily timesheets & physical progress', 'Project registers, documents & issues'],
          },
          {
            id: 1,
            title: 'IT Administrators & System Engineers',
            role: 'System Governance & Backups',
            icon: Terminal,
            topics: ['User roles & authorization matrices', 'Automated backup schedules & restoration', 'System health logs & first-line triage', 'Configuring REST API integrations'],
          },
          {
            id: 2,
            title: 'Executive Leaders & PMO Directors',
            role: 'Strategic Decision-Making',
            icon: Layers,
            topics: ['Earned Value Management (EVM) metrics', 'Schedule & cost variance analytics', 'Real-time executive BI dashboards', 'Portfolio governance & prioritization'],
          },
        ],
        journey: [
          { step: '01', title: 'Needs Discovery' },
          { step: '02', title: 'Interactive Workshops' },
          { step: '03', title: 'Real-World Simulations' },
          { step: '04', title: 'Documentation Handover' },
          { step: '05', title: 'Full Autonomy' },
        ],
      },

      sec3: {
        tag: 'Step 3',
        title: 'Early Go-Live Stabilization & Support',
        subtitle: 'Specialists stand by your team to swiftly resolve queries and solidify processes.',
        stats: [
          { title: 'Continuous Health Monitoring', badge: '99.9% SLA', desc: 'Real-time observation of server response metrics during peak work hours', icon: Activity },
          { title: 'Rapid Issue Escalation', badge: 'Direct Channel', desc: 'Direct access to deployment specialists to resolve early operational questions', icon: Zap },
          { title: 'Workflow Parameter Tuning', badge: 'Usage-Driven', desc: 'Calibrating workbenches, alerts and reports based on actual team habits', icon: Sliders },
          { title: 'Self-Sufficiency Coaching', badge: 'Internal Mastery', desc: 'Empowering internal admins to resolve level-1 inquiries autonomously', icon: ShieldCheck },
        ],
      },

      sec4: {
        tag: 'Integration Architecture',
        title: 'Data Migration & Bi-directional ERP Sync',
        nodes: [
          {
            id: 0,
            title: 'Legacy Sources',
            sub: 'MSP / Excel / Legacy Apps',
            points: ['Extracting WBS and project calendars', 'Deduplication and data scrubbing', 'Validation of dates and weightings'],
          },
          {
            id: 1,
            title: 'ETL Mapping Engine',
            sub: 'Data Mapping & Validation',
            points: ['Schema alignment to Pars PMIS specs', 'Preserving predecessor relationships', 'Audit trial run in staging sandbox'],
          },
          {
            id: 2,
            title: 'Pars Core PMIS',
            sub: 'Central Data Warehouse',
            points: ['Integrated cost, schedule & document data', 'Comprehensive audit trails on changes', 'Single source of truth for BI'],
          },
          {
            id: 3,
            title: 'Connected ERP & Finance',
            sub: 'REST APIs & Webhooks',
            points: ['Syncing Actual Costs from Accounting', 'Material & procurement status exchange', 'Secure token-authenticated APIs'],
          },
        ],
      },

      sec5: {
        tag: 'Security & Availability',
        title: 'Backups, Server Security & Business Continuity',
        cards: [
          { title: 'Automated Backups', target: 'Zero Data Loss', desc: 'Automated daily differential and weekly full snapshots with off-site vault storage.', icon: HardDrive },
          { title: 'CIS Server Hardening', target: 'CIS Benchmark', desc: 'Operating system security benchmarks, TLS 1.3 encryption, and intrusion shielding.', icon: Lock },
          { title: 'Disaster Recovery', target: 'RTO < 2h | RPO ≈ 0', desc: 'Documented Recovery Time Objectives tested regularly with simulated disaster drills.', icon: RefreshCw },
          { title: 'BCP Compliance', target: 'Business Continuity', desc: 'Transparent escalation procedures aligned with corporate IT compliance mandates.', icon: ShieldCheck },
        ],
      },

      sec6: {
        tag: 'Complete Roadmap',
        title: 'The 7-Phase Deployment Lifecycle',
        stages: [
          'Assessment & Planning',
          'Server Infrastructure',
          'Config & Migration',
          'Role-Based Training',
          'Go-Live Launch',
          'Early Stabilization',
          'Autonomous Operation',
        ],
      },

      cta: {
        title: 'Ready to assess your infrastructure and begin deployment?',
        desc: 'Senior specialists at Pars Project Management are ready to evaluate your technical prerequisites.',
        btnConsult: 'Request Infrastructure Discovery Meeting',
        btnServerReq: 'View Server Requirements for Installation',
      },
    },
  };

  const t = language === 'fa' ? content.fa : content.en;
  const currentStep = t.sec1.steps[activeInstallStep];
  const currentAudience = t.sec2.audiences[activeAudience];
  const currentMigrationNode = t.sec4.nodes[activeMigrationNode];

  return (
    <div className="space-y-16 py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-start">
      {/* 1. Header & Hero with High-Tech Infrastructure Photography */}
      <section className="space-y-6 border-b border-slate-200 pb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-pink-50 text-pink-800 border border-pink-200">
          <Sparkles className="w-3.5 h-3.5 text-pink-600" />
          <span>{t.badge}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text / Overview */}
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {t.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>

            {/* 4 Quick Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {t.highlights.map((h, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/90 rounded-xl p-3 shadow-2xs flex items-start gap-2.5"
                >
                  <div className="w-6 h-6 rounded-md bg-pink-100/80 text-pink-700 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{h.label}</h4>
                    <span className="text-[11px] text-slate-500 block leading-tight">{h.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Authentic Enterprise Datacenter / Technology Picture */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-md group min-h-[260px]">
            <img
              src={installationInfraImg}
              alt="Enterprise Deployment Infrastructure"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[260px] group-hover:scale-105 transition-transform duration-500"
            />
            {/* Elegant overlay card with quick technical stats */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-end p-5 text-white">
              <div className="flex items-center justify-between text-xs font-mono text-pink-300 mb-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {isRTL ? 'زیرساخت ابری و سازمانی' : 'Enterprise Infrastructure'}
                </span>
                <span>99.9% Uptime SLA</span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                {isRTL ? 'استقرار استاندارد مدیریت پروژه پارس' : 'Pars Standard Enterprise Deployment'}
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Step 1: Standard Installation (Interactive Stepper & Visual Details) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
            {t.sec1.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.sec1.title}
          </h2>
        </div>

        {/* 5 Step Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {t.sec1.steps.map((step) => {
            const isSelected = activeInstallStep === step.id;
            const StepIcon = step.icon;
            return (
              <button
                key={step.id}
                onClick={() => setActiveInstallStep(step.id)}
                className={`p-3 rounded-xl border text-start transition-all flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-white border-pink-500 shadow-md ring-2 ring-pink-500/20'
                    : 'bg-white/70 border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400">0{step.id + 1}</span>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-pink-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <StepIcon className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                    {step.title}
                  </h4>
                  <span className="text-[10px] text-slate-500 block">{step.tag}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Details (Concise Bullet Chips) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeInstallStep}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-md">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest">
                  {isRTL ? `مرحله ۰${currentStep.id + 1}` : `Phase 0${currentStep.id + 1}`}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-pink-300 border border-slate-700">
                  {currentStep.tag}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {currentStep.title}
              </h3>
            </div>

            {/* Concise Bullet Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1">
              {currentStep.points.map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3 text-xs text-slate-200 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{pt}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. Step 2: Role-Based Training with Authentic Team Picture */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
            {t.sec2.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.sec2.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">{t.sec2.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Authentic Team Training Picture */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm group min-h-[280px]">
            <img
              src={roleBasedTrainingImg}
              alt="Team Training and Collaboration"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[280px] group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent flex flex-col justify-end p-5 text-white">
              <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider mb-1">
                {isRTL ? 'کارگاه‌های تعاملی پارس' : 'Hands-on Interactive Workshops'}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {isRTL ? 'انتقال دانش و سناریوهای واقعی سازمان' : 'Scenario-Based Knowledge Transfer'}
              </h3>
            </div>
          </div>

          {/* Interactive Role Tabs & Topics */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            {/* 3 Role Selection Buttons */}
            <div className="grid grid-cols-3 gap-2">
              {t.sec2.audiences.map((aud) => {
                const isSelected = activeAudience === aud.id;
                const AudIcon = aud.icon;
                return (
                  <button
                    key={aud.id}
                    onClick={() => setActiveAudience(aud.id)}
                    className={`p-3 rounded-xl border text-start transition-all flex flex-col justify-between gap-1.5 ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <AudIcon className={`w-4 h-4 ${isSelected ? 'text-pink-400' : 'text-slate-400'}`} />
                    <div>
                      <h4 className="text-xs font-bold leading-tight">{aud.title}</h4>
                      <span className={`text-[10px] block ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>
                        {aud.role}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Role Topics */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAudience}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs flex-1 space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    {currentAudience.title}
                  </h4>
                  <span className="text-[11px] font-semibold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-md border border-pink-100">
                    {currentAudience.role}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentAudience.topics.map((tpc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-pink-700 shrink-0" />
                      <span>{tpc}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 5-Step Learning Roadmap Pills */}
            <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 grid grid-cols-5 gap-1 text-center">
              {t.sec2.journey.map((j, idx) => (
                <div key={idx} className="space-y-0.5">
                  <span className="text-[10px] font-mono font-bold text-pink-700 block">{j.step}</span>
                  <span className="text-[10px] text-slate-700 font-medium block leading-tight truncate">
                    {j.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Step 3: Go-Live Operations with PMO Control Center Picture */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
            {t.sec3.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.sec3.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">{t.sec3.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 4 Metric Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {t.sec3.stats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-pink-50 border border-pink-100 text-pink-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <StatIcon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-md border border-pink-100">
                      {stat.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">{stat.title}</h3>
                    <p className="text-[11px] text-slate-500 leading-snug mt-1">{stat.desc}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-medium pt-1 border-t border-slate-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{isRTL ? 'پایش فعال' : 'Active Oversight'}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PMO Control Center Photo */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm group min-h-[260px]">
            <img
              src={golivePmoControlImg}
              alt="PMO Operations and Go-Live Control Center"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[260px] group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-end p-5 text-white">
              <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider mb-1">
                {isRTL ? 'اتاق کنترل و مانیتورینگ PMO' : 'PMO Control & Monitoring Center'}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {isRTL ? 'پایش پایداری و تثبیت فرآیندهای Go-Live' : 'Go-Live Process Stabilization'}
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Integration Architecture Pipeline (Interactive Flow Nodes) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
            {t.sec4.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.sec4.title}
          </h2>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-md space-y-5">
          {/* 4 Connected Pipeline Nodes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {t.sec4.nodes.map((node) => {
              const isSelected = activeMigrationNode === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setActiveMigrationNode(node.id)}
                  className={`p-3.5 rounded-xl text-start transition-all border flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-pink-600/25 border-pink-500 text-white shadow-md ring-2 ring-pink-500/30'
                      : 'bg-slate-800/80 border-slate-700/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-pink-400">Node 0{node.id + 1}</span>
                    <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-pink-400' : 'bg-slate-600'}`} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">{node.title}</h4>
                    <span className="text-[10px] text-slate-400 block truncate">{node.sub}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Node Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMigrationNode}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.15 }}
              className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-pink-400 uppercase tracking-wider block">
                  {currentMigrationNode.sub}
                </span>
                <h4 className="text-sm font-bold text-white">{currentMigrationNode.title}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentMigrationNode.points.map((pt, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/90 text-slate-200 text-xs border border-slate-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    <span>{pt}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. Security & Business Continuity Cards */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
            {t.sec5.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.sec5.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.sec5.cards.map((card, idx) => {
            const CardIcon = card.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs hover:border-slate-300 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-pink-50 border border-pink-100 text-pink-700 flex items-center justify-center">
                    <CardIcon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-md border border-pink-100">
                    {card.target}
                  </span>
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900">{card.title}</h3>
                  <p className="text-[11px] text-slate-500 leading-snug mt-1">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Summary Lifecycle 7-Step Road */}
      <section className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
            {t.sec6.tag}
          </span>
          <span className="text-xs font-bold text-slate-900">{t.sec6.title}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {t.sec6.stages.map((stage, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-xl p-3 text-center space-y-1 shadow-2xs"
            >
              <span className="text-[10px] font-mono text-pink-700 block">0{idx + 1}</span>
              <span className="text-xs font-bold text-slate-800 block leading-tight">{stage}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Bottom Action Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800">
        <div className="space-y-1 text-center md:text-start">
          <h3 className="text-lg sm:text-xl font-bold text-white">{t.cta.title}</h3>
          <p className="text-xs text-slate-300 max-w-xl">{t.cta.desc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onRequestConsultation && (
            <button
              onClick={onRequestConsultation}
              className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold shadow-xs transition-colors"
            >
              {t.cta.btnConsult}
            </button>
          )}
          {onNavigate && (
            <button
              onClick={() => onNavigate('support-server')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-colors inline-flex items-center gap-1.5"
            >
              <span>{t.cta.btnServerReq}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
