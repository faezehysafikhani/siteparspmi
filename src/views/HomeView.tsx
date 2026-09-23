import React from 'react';
import { SectionId, ProjectItem } from '../types';
import { AbstractProjectVisual } from '../components/AbstractProjectVisual';
import { useLanguage } from '../context/LanguageContext';
import {
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
  Briefcase,
  PieChart,
  GraduationCap,
  ShieldCheck,
  Network,
  Sliders,
  Cpu,
  Target,
  CheckCircle2,
  Layers,
  PhoneCall
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (section: SectionId) => void;
  onRequestConsultation: () => void;
  onSelectProject?: (proj: ProjectItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  const { language, isRTL, t, services, whyChooseUs } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const getIcon = (name: string, className: string = 'w-5 h-5') => {
    switch (name) {
      case 'LayoutGrid':
        return <LayoutGrid className={className} />;
      case 'Briefcase':
        return <Briefcase className={className} />;
      case 'PieChart':
        return <PieChart className={className} />;
      case 'GraduationCap':
        return <GraduationCap className={className} />;
      case 'ShieldCheck':
        return <ShieldCheck className={className} />;
      case 'Network':
        return <Network className={className} />;
      case 'Sliders':
        return <Sliders className={className} />;
      case 'Cpu':
        return <Cpu className={className} />;
      case 'Target':
        return <Target className={className} />;
      default:
        return <Layers className={className} />;
    }
  };

  const flowStepsFa: Record<string, string[]> = {
    pmis: ['تحلیل نیازمندی‌ها', 'طراحی و پیکربندی', 'استقرار و آموزش'],
    consulting: ['ارزیابی بلوغ', 'تدوین فرآیند', 'استقرار PMO'],
    ppm: ['غربالگری پروژه‌ها', 'اولویت‌بندی منابع', 'پایش عملکرد'],
    training: ['بررسی نیازسنجی', 'برگزاری دوره', 'سنجش اثربخشی'],
  };

  const flowStepsEn: Record<string, string[]> = {
    pmis: ['Requirements Analysis', 'Design & Configuration', 'Deployment & Training'],
    consulting: ['Maturity Assessment', 'Process Design', 'PMO Establishment'],
    ppm: ['Project Screening', 'Resource Prioritization', 'Performance Monitoring'],
    training: ['Needs Assessment', 'Course Delivery', 'Effectiveness Evaluation'],
  };

  const visualConceptTagsFa: Record<number, string[]> = {
    0: ['تجربه میدانی', 'صنایع نفت و گاز', 'پروژه‌های بزرگ'],
    1: ['یکپارچگی سازمانی', 'نگاه سیستمی', 'حاکمیت پروژه'],
    2: ['طراحی اختصاصی', 'فرهنگ سازمانی', 'ظرفیت تیم'],
    3: ['PMBOK و PRINCE2', 'هوش تجاری', 'ابزارهای دیجیتال'],
    4: ['خروجی عملیاتی', 'قابل اجرا', 'نتیجه‌محور']
  };

  const visualConceptTagsEn: Record<number, string[]> = {
    0: ['Field Experience', 'Oil & Gas', 'Megaprojects'],
    1: ['Enterprise Integration', 'Systems Thinking', 'Project Governance'],
    2: ['Custom Design', 'Organizational Culture', 'Team Capability'],
    3: ['PMBOK & PRINCE2', 'Business Intelligence', 'Digital Platforms'],
    4: ['Operational Output', 'Implementable', 'Results-Oriented']
  };

  const flowSteps = language === 'en' ? flowStepsEn : flowStepsFa;
  const visualConceptTags = language === 'en' ? visualConceptTagsEn : visualConceptTagsFa;

  return (
    <div className="space-y-16 sm:space-y-20 py-4 sm:py-6">
      {/* 1. HERO SECTION */}
      <section className="relative pt-4 sm:pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Start Content */}
            <div className="lg:col-span-7 space-y-6 text-start">
              {/* Trust Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-50 border border-pink-100 text-pink-900 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-pink-600"></span>
                <span>{t.home.trustTag}</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.3] sm:leading-[1.25]">
                {t.home.headlinePart1} <br className="hidden sm:block" />
                <span className="text-pink-700">{t.home.headlinePart2}</span>
              </h1>

              {/* Subheadline */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
                {t.home.subheadline}
              </p>

              {/* Core Deliverable Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-slate-700">
                {t.home.bulletPoints.map((bullet, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-pink-700 shrink-0" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  onClick={onRequestConsultation}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 group"
                >
                  <PhoneCall className="w-4 h-4 text-pink-400" />
                  <span>{t.home.consultationBtn}</span>
                  <ArrowIcon className={`w-4 h-4 transition-transform ${isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </button>

                <button
                  onClick={() => onNavigate('services')}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-semibold border border-slate-300 shadow-xs transition-colors"
                >
                  {t.home.servicesBtn}
                </button>
              </div>
            </div>

            {/* End Abstract Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <AbstractProjectVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICES SECTION (Compact Preview) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="text-start space-y-1">
            <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
              {t.home.servicesTag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.home.servicesTitle}
            </h2>
          </div>
          <button
            onClick={() => onNavigate('services')}
            className="text-xs font-bold text-pink-700 hover:text-pink-900 flex items-center gap-1.5 self-start md:self-auto"
          >
            <span>{t.home.viewAllServices}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((svc) => {
            const steps = flowSteps[svc.id] || (language === 'en' ? ['Analysis', 'Rollout', 'Monitoring'] : ['تحلیل', 'پیاده‌سازی', 'پایش']);

            return (
              <div
                key={svc.id}
                onClick={() => onNavigate('services')}
                className="group bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-pink-300 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-50 group-hover:bg-pink-50 text-slate-700 group-hover:text-pink-700 border border-slate-200 group-hover:border-pink-200 flex items-center justify-center transition-colors">
                    {getIcon(svc.iconName, 'w-5 h-5')}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-pink-950 transition-colors leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {svc.shortDesc}
                  </p>

                  {/* Minimal Interactive Visual Flow Steps */}
                  <div className="pt-2 space-y-1.5 bg-slate-50/80 group-hover:bg-pink-50/40 p-2.5 rounded-xl border border-slate-100 group-hover:border-pink-100 transition-colors">
                    <span className="text-[10px] font-bold text-slate-400 group-hover:text-pink-700 uppercase tracking-wider block">
                      {t.home.valueStreamLabel}:
                    </span>
                    <div className="flex items-center justify-between text-[10px] font-medium text-slate-600 group-hover:text-slate-900">
                      {steps.map((st, i) => (
                        <React.Fragment key={i}>
                          <span className="truncate max-w-[70px] text-center" title={st}>{st}</span>
                          {i < steps.length - 1 && (
                            <span className="text-pink-400 font-bold px-0.5">{isRTL ? '←' : '→'}</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-pink-700 group-hover:text-pink-800">
                  <span>{t.home.viewDetails}</span>
                  <ArrowIcon className={`w-3.5 h-3.5 transition-transform ${isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. WHY PARS PMI? (Core Pillars - Clear & Factual) */}
      <section className="bg-slate-900 text-white rounded-3xl py-10 px-6 sm:px-10 max-w-7xl mx-auto shadow-sm">
        <div className="max-w-3xl mb-8 text-start space-y-2">
          <span className="text-xs font-bold text-pink-400 uppercase tracking-wider">
            {t.home.whyChooseTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t.home.whyChooseTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {t.home.whyChooseDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyChooseUs.slice(0, 5).map((item, idx) => {
            const tags = visualConceptTags[idx] || (language === 'en' ? ['Quality', 'Expertise', 'Impact'] : ['کیفیت', 'تخصص', 'نتیجه']);
            const indexLabel = isRTL ? `۰${idx + 1}` : `0${idx + 1}`;

            return (
              <div
                key={item.id}
                className="group bg-slate-800/70 border border-slate-700/70 rounded-xl p-5 hover:border-pink-500/50 hover:bg-slate-800 transition-all duration-200 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-pink-500/10 text-pink-400 group-hover:bg-pink-600 group-hover:text-white flex items-center justify-center shrink-0 border border-pink-500/20 transition-colors">
                        {getIcon(item.iconName, 'w-4 h-4')}
                      </div>
                      <span className="text-xs font-mono text-slate-400">{indexLabel}</span>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-pink-400 transition-colors"></span>
                  </div>

                  <h4 className="text-sm font-bold text-white group-hover:text-pink-300 transition-colors">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                </div>

                {/* Minimal Interactive Connection Concept Tags */}
                <div className="pt-2 border-t border-slate-700/60 flex items-center gap-1.5 flex-wrap">
                  {tags.map((tg, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-medium bg-slate-900/90 text-slate-300 group-hover:text-pink-200 group-hover:border-pink-500/30 px-2 py-0.5 rounded border border-slate-700 transition-colors"
                    >
                      {tg}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Quick Consultation Highlight Card */}
          <div className="bg-gradient-to-br from-pink-950/60 to-slate-800 border border-pink-500/30 rounded-xl p-5 flex flex-col justify-between text-start">
            <div>
              <span className="text-[11px] font-bold text-pink-300">{t.home.assessmentTag}</span>
              <h4 className="text-sm font-bold text-white mt-1">{t.home.assessmentTitle}</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {t.home.assessmentDesc}
              </p>
            </div>
            <button
              onClick={onRequestConsultation}
              className="mt-4 inline-flex items-center justify-center gap-2 py-2 px-4 bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold rounded-lg transition-colors"
            >
              <span>{t.home.assessmentBtn}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. HIGH-IMPACT FINAL CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-lg border border-slate-800">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="text-xs font-bold text-pink-400 uppercase tracking-widest">
              {t.home.ctaTag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
              {t.home.ctaTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.home.ctaDesc}
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={onRequestConsultation}
                className="px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs sm:text-sm font-extrabold shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{t.home.consultationBtn}</span>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-semibold border border-slate-700 transition-colors"
              >
                {t.home.contactBtn}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};


