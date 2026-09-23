import React from 'react';
import { SectionId } from '../types';
import { ParsLogo } from './ParsLogo';
import { MapPin, Phone, Mail, Clock, ArrowUpLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
  onRequestConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onRequestConsultation }) => {
  const { language, isRTL, t } = useLanguage();

  const handleNav = (id: SectionId) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Info */}
          <div className="space-y-4">
            <div className="brightness-125">
              <ParsLogo size="md" inverted={true} />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t.footer.aboutText}
            </p>
            <div className="flex items-center gap-2 text-[11px] text-slate-400 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg w-fit">
              <ShieldCheck className="w-4 h-4 text-pink-400 shrink-0" />
              <span>{t.footer.standardBadge}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-s-2 border-pink-600 ps-2">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group text-start"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-pink-400 transition-colors"></span>
                  <span>{t.footer.aboutLink}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group text-start"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-pink-400 transition-colors"></span>
                  <span>{t.footer.servicesLink}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('solutions')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group text-start"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-pink-400 transition-colors"></span>
                  <span>{t.footer.solutionsLink}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('projects')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group text-start"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-pink-400 transition-colors"></span>
                  <span>{t.footer.projectsLink}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('training')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group text-start"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-pink-400 transition-colors"></span>
                  <span>{t.footer.trainingLink}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Specialized Solutions */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-s-2 border-pink-600 ps-2">
              {t.footer.coreServices}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {t.footer.servicesList.map((service, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="text-slate-600">•</span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-s-2 border-pink-600 ps-2">
              {t.footer.contactTitle}
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{t.footer.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-pink-400 shrink-0" />
                <span className="font-mono text-slate-300" dir="ltr">{t.footer.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-pink-400 shrink-0" />
                <span className="font-mono text-slate-300" dir="ltr">{t.footer.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-pink-400 shrink-0" />
                <span>{t.footer.workingHours}</span>
              </div>
            </div>

            <button
              onClick={onRequestConsultation}
              className="mt-4 w-full flex items-center justify-center gap-2 py-2 px-3 bg-slate-900 hover:bg-slate-800 text-pink-300 hover:text-white text-xs font-semibold rounded-lg border border-slate-700 hover:border-pink-500/50 transition-colors"
            >
              <span>{t.footer.consultationCta}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            <button onClick={() => handleNav('about')} className="hover:text-slate-400 transition-colors">
              {t.nav.about}
            </button>
            <span>•</span>
            <button onClick={() => handleNav('contact')} className="hover:text-slate-400 transition-colors">
              {t.nav.contact}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

