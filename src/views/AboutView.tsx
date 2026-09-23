import React from 'react';
import { SectionId } from '../types';
import { ShieldCheck, Compass, Eye, Award, Target, Sparkles } from 'lucide-react';
import { ProjectLifecycleInteractive } from '../components/ProjectLifecycleInteractive';
import { useLanguage } from '../context/LanguageContext';
import teamPlanningImg from '../assets/images/project_team_planning_1788594674533.jpg';

interface AboutViewProps {
  onNavigate: (section: SectionId) => void;
  onRequestConsultation: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onRequestConsultation }) => {
  const { t } = useLanguage();

  const valueIcons = [Target, Sparkles, ShieldCheck, Award];

  return (
    <div className="space-y-16 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-start">
      {/* Header Banner */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
          {t.about.headerTag}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.about.title}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {t.about.desc}
        </p>
      </div>

      {/* Mission & Vision with Authentic Team Planning Context */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Mission */}
          <div className="lg:col-span-4 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-3 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-700 flex items-center justify-center border border-pink-100">
                <Compass className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">{t.about.missionTitle}</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.about.missionDesc}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-[11px] font-semibold text-pink-700">
              {t.about.missionFootnote}
            </div>
          </div>

          {/* Genuine Project Planning Photography */}
          <div className="lg:col-span-4 relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs min-h-[220px] group">
            <img
              src={teamPlanningImg}
              alt={t.about.planningImageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
              <span className="text-white text-xs font-semibold backdrop-blur-xs px-3 py-1.5 rounded-lg bg-slate-900/60 border border-white/10">
                {t.about.planningImageTag}
              </span>
            </div>
          </div>

          {/* Vision */}
          <div className="lg:col-span-4 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-3 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-pink-400 flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">{t.about.visionTitle}</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.about.visionDesc}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-500">
              {t.about.visionFootnote}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core Organizational Values */}
      <div className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
            {t.about.valuesTag}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {t.about.valuesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.about.values.map((v, i) => {
            const IconComp = valueIcons[i] || Target;
            return (
              <div
                key={i}
                className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-3 hover:border-pink-300 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center">
                  <IconComp className="w-4 h-4 text-pink-700" />
                </div>
                <h3 className="text-xs font-bold text-slate-900">{v.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Methodology & Frameworks Section */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold text-pink-400 uppercase tracking-wider">
            {t.about.standardsTag}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {t.about.standardsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {t.about.standardsDesc}
          </p>
        </div>

        {/* Interactive Lifecycle Visualizer */}
        <div className="pt-2">
          <ProjectLifecycleInteractive />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {t.about.standardsList.map((std, i) => (
            <div key={i} className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-2">
              <h4 className="text-sm font-bold text-pink-300">{std.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {std.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Footnote */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 border border-slate-200 p-6 rounded-2xl">
        <div>
          <h4 className="text-sm font-bold text-slate-900">{t.about.ctaTitle}</h4>
          <p className="text-xs text-slate-500 mt-1">{t.about.ctaDesc}</p>
        </div>
        <button
          onClick={onRequestConsultation}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors shrink-0"
        >
          {t.about.ctaBtn}
        </button>
      </div>
    </div>
  );
};

