import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ParsLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  inverted?: boolean;
}

export const ParsLogo: React.FC<ParsLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  inverted = false,
}) => {
  const { t } = useLanguage();
  const iconDimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  }[size];

  const titleSize = {
    sm: 'text-xs font-extrabold',
    md: 'text-sm font-extrabold sm:text-base',
    lg: 'text-lg font-extrabold sm:text-xl',
  }[size];

  const subSize = {
    sm: 'text-[9px]',
    md: 'text-[11px]',
    lg: 'text-xs',
  }[size];

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* Official Pars Project Emblem */}
      <div className={`pars-logo-emblem relative flex items-center justify-center ${iconDimensions} shrink-0`}>
        <img
          src="/company-logo.png"
          alt={t.brand.name}
          className="w-full h-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      {showText && (
        <div className="flex flex-col text-start leading-none">
          <span
            className={`${titleSize} ${
              inverted ? 'text-white' : 'text-slate-950'
            } tracking-tight font-black transition-colors pars-logo-title`}
          >
            {t.brand.name}
          </span>
          <span
            className={`${subSize} ${
              inverted ? 'text-slate-400' : 'text-slate-500'
            } font-medium tracking-normal mt-1 transition-colors pars-logo-subtitle`}
          >
            {t.brand.subtitle}
          </span>
        </div>
      )}
    </div>
  );
};
