import React from 'react';
import { SectionId } from '../types';
import { CheckCircle2, ArrowLeft, ArrowRight, Network } from 'lucide-react';
import { ConnectedSystemVisual } from '../components/ConnectedSystemVisual';
import { useLanguage } from '../context/LanguageContext';
import pmoControlRoomImg from '../assets/images/pmo_control_center_1788594656952.jpg';

interface SolutionsViewProps {
  onNavigate: (section: SectionId) => void;
  onRequestConsultation: () => void;
}

export const SolutionsView: React.FC<SolutionsViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  const { solutions, t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-12 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-start">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
          {t.solutionsView.headerTag}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.solutionsView.title}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {t.solutionsView.desc}
        </p>
      </div>

      {/* Solutions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {solutions.map((sol, index) => (
          <div
            key={sol.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 space-y-5 hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-pink-700 bg-pink-50 px-2.5 py-1 rounded-md border border-pink-100">
                  {sol.tagline}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {isRTL ? `۰${index + 1}` : `0${index + 1}`}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900">{sol.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sol.description}</p>

              {/* Benefits */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-800 block">{t.solutionsView.benefitsTitle}</span>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {sol.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-pink-700 mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modules / Features */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
                <span className="text-[11px] font-bold text-slate-700 block">{t.solutionsView.modulesTitle}</span>
                <div className="flex flex-wrap gap-2">
                  {sol.modules.map((m, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-white text-slate-700 px-2.5 py-1 rounded-md border border-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={onRequestConsultation}
                className="text-xs font-bold text-slate-900 hover:text-pink-700 flex items-center gap-1.5 transition-colors"
              >
                <span>{t.solutionsView.demoBtn}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
 
      {/* Interactive Connected PMIS Architecture Diagram */}
      <div className="pt-2">
        <ConnectedSystemVisual />
      </div>

      {/* Integration Tech Architecture Note with Authentic Control Center Imagery */}
      <div className="bg-slate-900 text-white rounded-2xl overflow-hidden border border-slate-800 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-pink-400 text-xs font-bold uppercase tracking-wider">
              <Network className="w-4 h-4" />
              <span>{t.solutionsView.integrationTag}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">{t.solutionsView.integrationTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.solutionsView.integrationDesc}
            </p>
            <div className="flex flex-wrap gap-2 pt-2 text-xs">
              <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">Primavera P6 EPPM</span>
              <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">MS Project Server</span>
              <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">ERP & Financial Bridges</span>
              <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">Power BI Gateway</span>
            </div>
          </div>

          <div className={`lg:col-span-5 h-full min-h-[220px] relative overflow-hidden border-t lg:border-t-0 ${isRTL ? 'lg:border-r' : 'lg:border-l'} border-slate-800 group`}>
            <img
              src={pmoControlRoomImg}
              alt={t.solutionsView.controlRoomAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
              <span className="text-white text-[11px] font-semibold backdrop-blur-xs px-2.5 py-1 rounded-md bg-slate-900/70 border border-white/10">
                {t.solutionsView.controlRoomTag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

