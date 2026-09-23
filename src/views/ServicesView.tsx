import React, { useState } from 'react';
import { SectionId } from '../types';
import { LayoutGrid, Briefcase, PieChart, GraduationCap, CheckCircle2, ArrowLeft, ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectLifecycleInteractive } from '../components/ProjectLifecycleInteractive';
import { ConnectedSystemVisual } from '../components/ConnectedSystemVisual';
import { PortfolioMatrixVisual } from '../components/PortfolioMatrixVisual';
import { useLanguage } from '../context/LanguageContext';

interface ServicesViewProps {
  onNavigate: (section: SectionId) => void;
  onRequestConsultation: () => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  const { services, t, isRTL } = useLanguage();
  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0]?.id || 'pmis');
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const getIcon = (name: string) => {
    switch (name) {
      case 'LayoutGrid':
        return <LayoutGrid className="w-5 h-5" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'PieChart':
        return <PieChart className="w-5 h-5" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  const selectedService = services.find((s) => s.id === selectedServiceId) || services[0];

  return (
    <div className="space-y-12 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-start">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
          {t.servicesView.headerTag}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.servicesView.title}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {t.servicesView.desc}
        </p>
      </div>

      {/* Interactive Tabs / Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {services.map((svc) => {
          const isSelected = svc.id === selectedServiceId;
          return (
            <button
              key={svc.id}
              onClick={() => setSelectedServiceId(svc.id)}
              className={`p-4 rounded-xl text-start transition-all border flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-pink-500/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="space-y-2">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-pink-500/20 text-pink-400' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {getIcon(svc.iconName)}
                </div>
                <h3 className="text-xs sm:text-sm font-bold leading-snug">{svc.title}</h3>
              </div>
              <span
                className={`text-[11px] font-medium mt-3 block ${
                  isSelected ? 'text-pink-300' : 'text-slate-400'
                }`}
              >
                {isSelected ? t.servicesView.viewingDetails : t.servicesView.viewRequirements}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Service Detailed View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedService.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="space-y-1">
              <span className="text-xs font-bold text-pink-700">{t.servicesView.detailTag}</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {selectedService.title}
              </h2>
            </div>
            <button
              onClick={onRequestConsultation}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors self-start md:self-auto"
            >
              <span>{t.servicesView.consultationBtn}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
            {selectedService.fullDesc}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Features / Capabilities */}
            <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-5 space-y-3">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-pink-700" />
                <span>{t.servicesView.featuresTitle}</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {selectedService.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-600 mt-1.5 shrink-0"></span>
                    <span className="leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables / Output */}
            <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-5 space-y-3">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t.servicesView.deliverablesTitle}</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {selectedService.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                    <span className="leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Target Audience Pill */}
          <div className="bg-slate-100/70 rounded-xl p-4 flex items-center justify-between text-xs text-slate-600">
            <div>
              <span className="font-bold text-slate-800">{t.servicesView.targetAudienceLabel}: </span>
              <span>{selectedService.targetAudience}</span>
            </div>
          </div>

          {/* Contextual Interactive Visual for the Selected Service */}
          <div className="pt-2">
            {selectedService.id === 'ppm' && <PortfolioMatrixVisual />}
            {selectedService.id === 'pmis' && <ConnectedSystemVisual />}
            {(selectedService.id === 'pmo' || selectedService.id === 'training') && (
              <ProjectLifecycleInteractive />
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Grid of all 4 services summary */}
      <div className="pt-6 border-t border-slate-200">
        <h3 className="text-sm font-bold text-slate-900 mb-4">{t.servicesView.otherServicesTitle}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s) => (
            <div
              key={s.id}
              onClick={() => setSelectedServiceId(s.id)}
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-pink-300 transition-colors cursor-pointer space-y-2 text-start"
            >
              <h4 className="text-xs font-bold text-slate-900">{s.title}</h4>
              <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{s.shortDesc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

