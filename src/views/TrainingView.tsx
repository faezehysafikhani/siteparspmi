import React, { useState } from 'react';
import { SectionId } from '../types';
import { GraduationCap, Clock, CheckCircle2, ArrowLeft, ArrowRight, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface TrainingViewProps {
  onNavigate: (section: SectionId) => void;
  onRequestConsultation: () => void;
}

export const TrainingView: React.FC<TrainingViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  const { trainingCourses, t, isRTL } = useLanguage();
  const [activeTier, setActiveTier] = useState<number>(1);
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const roadmapTiers = t.trainingView.roadmapTiers;

  return (
    <div className="space-y-12 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-start">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
          {t.trainingView.headerTag}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.trainingView.title}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {t.trainingView.desc}
        </p>
      </div>

      {/* Interactive Competency Roadmap */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-7 border border-slate-800 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-pink-400" />
            <h3 className="text-sm sm:text-base font-bold text-white">
              {t.trainingView.roadmapTitle}
            </h3>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            {t.trainingView.roadmapSubtitle}
          </span>
        </div>

        {/* 3 Tier Selector Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {roadmapTiers.map((tier) => {
            const isSelected = activeTier === tier.id;
            return (
              <button
                key={tier.id}
                onClick={() => setActiveTier(tier.id)}
                className={`p-4 rounded-xl text-start transition-all border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-pink-600/20 border-pink-500 text-white shadow-md ring-2 ring-pink-500/30'
                    : 'bg-slate-800/80 border-slate-700/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <div>
                  <span className={`text-[10px] font-mono block mb-1 ${
                    isSelected ? 'text-pink-300 font-bold' : 'text-slate-500'
                  }`}>
                    {t.trainingView.stepPrefix}0{tier.id + 1}
                  </span>
                  <h4 className={`text-xs sm:text-sm font-bold ${
                    isSelected ? 'text-white' : 'text-slate-300'
                  }`}>
                    {tier.tierName}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{tier.subtitle}</p>
                </div>
                <span className={`text-[10px] mt-3 font-semibold ${
                  isSelected ? 'text-pink-400' : 'text-slate-500'
                }`}>
                  {isSelected ? t.trainingView.activeTierLabel : t.trainingView.viewSkills}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tier Dynamic Skill Detail */}
        <motion.div
          key={activeTier}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pink-500"></span>
              <span>{t.trainingView.keySkillsPrefix} {roadmapTiers[activeTier].tierName}</span>
            </h4>
            <span className="text-xs text-pink-300 font-medium">
              {t.trainingView.outcomePrefix}: {roadmapTiers[activeTier].outcome}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {roadmapTiers[activeTier].skills.map((sk, idx) => (
              <span
                key={idx}
                className="text-xs bg-slate-900 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
                <span>{sk}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Organizational Training Advantage Notice */}
      <div className="bg-pink-50/60 border border-pink-100 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              {t.trainingView.inHouseTitle}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {t.trainingView.inHouseDesc}
            </p>
          </div>
        </div>
        <button
          onClick={onRequestConsultation}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors shrink-0"
        >
          {t.trainingView.inHouseBtn}
        </button>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainingCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-4 hover:border-pink-300 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-pink-700 bg-pink-50 px-2.5 py-0.5 rounded">
                  {course.level}
                </span>
                <span className="text-slate-500 font-medium">{course.format}</span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 leading-snug">
                {course.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{t.trainingView.durationLabel}: {course.duration}</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {course.description}
              </p>

              {/* Topics */}
              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-700 block">{t.trainingView.topicsLabel}:</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {course.topics.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-slate-50 text-slate-700 px-2 py-0.5 rounded border border-slate-100 leading-relaxed"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="text-[11px] text-slate-500 mb-3">
                <span className="font-semibold text-slate-700">{t.trainingView.audienceLabel}: </span>
                <span>{course.targetRoles.join(isRTL ? '، ' : ', ')}</span>
              </div>

              <button
                onClick={onRequestConsultation}
                className="w-full py-2 bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <span>{t.trainingView.registerBtn}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


