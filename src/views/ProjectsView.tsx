import React, { useState } from 'react';
import { SectionId, ProjectItem } from '../types';
import { ArrowLeft, ArrowRight, CheckCircle2, Filter } from 'lucide-react';
import { PortfolioMatrixVisual } from '../components/PortfolioMatrixVisual';
import { useLanguage } from '../context/LanguageContext';

interface ProjectsViewProps {
  onNavigate: (section: SectionId) => void;
  onRequestConsultation: () => void;
  onSelectProject?: (project: ProjectItem) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  const { projects, t, isRTL } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const sectors = t.projectsView.sectors;

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => {
          // Match either English or Persian sector names or mapped keys
          const activeSectorObj = sectors.find(s => s.id === activeFilter);
          return p.sector === activeFilter || (activeSectorObj && p.sector === activeSectorObj.label);
        });

  return (
    <div className="space-y-12 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-start">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
          {t.projectsView.headerTag}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.projectsView.title}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {t.projectsView.desc}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 me-2">
          <Filter className="w-3.5 h-3.5" />
          <span>{t.projectsView.filterLabel}:</span>
        </div>
        {sectors.map((sec) => (
          <button
            key={sec.id}
            onClick={() => setActiveFilter(sec.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeFilter === sec.id
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* Interactive Portfolio Governance Showcase */}
      <div className="pt-2">
        <PortfolioMatrixVisual />
      </div>

      {/* Projects Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-sm font-bold text-slate-900">{t.projectsView.caseStudiesTitle}</h3>
          <span className="text-xs text-slate-500 font-medium">
            {t.projectsView.showingProjects(filteredProjects.length)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-5 hover:border-pink-300 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800 bg-slate-100 px-3 py-1 rounded-full">
                  {project.sector}
                </span>
                <span className="font-mono text-slate-400">{project.year}</span>
              </div>

              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {project.title}
              </h3>

              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                {project.client}
              </p>

              <div className="space-y-3 pt-2">
                {/* Challenge */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1">
                  <span className="font-bold text-slate-800 block">{t.projectsView.challengeLabel}:</span>
                  <p className="text-slate-600 leading-relaxed">{project.challenge}</p>
                </div>

                {/* Solution */}
                <div className="bg-pink-50/50 p-3 rounded-xl border border-pink-100 text-xs space-y-1">
                  <span className="font-bold text-pink-950 block">{t.projectsView.solutionLabel}:</span>
                  <p className="text-slate-700 leading-relaxed">{project.solution}</p>
                </div>

                {/* Outcome */}
                <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 text-xs space-y-1">
                  <span className="font-bold text-emerald-900 block flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{t.projectsView.outcomeLabel}:</span>
                  </span>
                  <p className="text-slate-700 leading-relaxed font-semibold">{project.outcome}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">{t.projectsView.brandTag}</span>
              <button
                onClick={onRequestConsultation}
                className="text-xs font-bold text-pink-700 hover:text-pink-800 flex items-center gap-1"
              >
                <span>{t.projectsView.consultationBtn}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
        </div>
      </div>

      {/* Case Study Consultation Footer */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-white">{t.projectsView.footerTitle}</h3>
          <p className="text-xs text-slate-300 mt-1">{t.projectsView.footerDesc}</p>
        </div>
        <button
          onClick={onRequestConsultation}
          className="px-5 py-2.5 bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold rounded-lg transition-colors shrink-0"
        >
          {t.projectsView.footerBtn}
        </button>
      </div>
    </div>
  );
};

