import React from 'react';

// ==========================================
// 1. SINGLE SOURCE OF TRUTH (Edit here only)
// ==========================================
const BRAND_CONFIG = {
  logoSrc: '/logo.png', // Put your Agastya Dental Clinic logo path here
  logoContainsText: true, // Set false if using an icon-only image so text renders beside it
  name: 'AGASTYA',
  subtitle: 'DENTAL CLINIC',
  tagline: 'Dental Surgeon',
};

export interface LogoProps {
  className?: string;
  imgClassName?: string;
  compact?: boolean;
  logoSrc?: string;
  logoContainsText?: boolean;
  name?: string;
  subtitle?: string;
  tagline?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  imgClassName = '',
  compact = false,
  logoSrc = BRAND_CONFIG.logoSrc,
  logoContainsText = BRAND_CONFIG.logoContainsText,
  name = BRAND_CONFIG.name,
  subtitle = BRAND_CONFIG.subtitle,
  tagline = BRAND_CONFIG.tagline,
}) => {
  const fullLabel = `${name} ${subtitle} ${tagline}`.trim();
  const isFillContainer = className.includes('w-full') || className.includes('h-full');

  const defaultImageSize = isFillContainer
    ? 'w-full h-full'
    : logoContainsText
    ? compact
      ? 'h-10 sm:h-11 w-auto rounded-xl'
      : 'h-12 sm:h-14 w-auto rounded-2xl'
    : compact
    ? 'h-9 w-auto rounded-lg'
    : 'h-11 sm:h-12 w-auto rounded-xl';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={logoSrc}
        alt={`${fullLabel} Logo`}
        className={`${defaultImageSize} object-contain shrink-0 ${imgClassName}`}
      />

      {!logoContainsText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-extrabold tracking-tight text-[#0B3B60] ${
              compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
            }`}
            style={{ letterSpacing: '-0.02em' }}
          >
            {name} <span className="text-[#68B044] font-bold">{subtitle}</span>
          </span>
          {tagline && (
            <span
              className={`italic text-slate-600 tracking-wide mt-1 ${
                compact ? 'text-[10px]' : 'text-[11px] sm:text-xs'
              }`}
            >
              — {tagline} —
            </span>
          )}
        </div>
      )}
    </div>
  );
};