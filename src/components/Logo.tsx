import React from 'react';

// ==========================================
// 1. SINGLE SOURCE OF TRUTH (Edit here only)
// ==========================================
const BRAND_CONFIG = {
  logoSrc: '/logo.svg', // Put your image path here
  logoContainsText: true, // Set false if using an icon-only image so text renders beside it
  name: 'RAGINI',
  subtitle: 'DENTAL CLINIC',
  tagline: 'Dental Surgeon',
};

export interface LogoProps {
  className?: string;
  compact?: boolean;
  logoSrc?: string;
  logoContainsText?: boolean;
  name?: string;
  subtitle?: string;
  tagline?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  compact = false,
  logoSrc = BRAND_CONFIG.logoSrc,
  logoContainsText = BRAND_CONFIG.logoContainsText,
  name = BRAND_CONFIG.name,
  subtitle = BRAND_CONFIG.subtitle,
  tagline = BRAND_CONFIG.tagline,
}) => {
  const fullLabel = `${name} ${subtitle} ${tagline}`.trim();

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={logoSrc}
        alt={`${fullLabel} Logo`}
        className={
          logoContainsText
            ? compact
              ? 'h-10 sm:h-11 w-auto rounded-xl object-contain shrink-0'
              : 'h-12 sm:h-14 w-auto rounded-2xl object-contain shrink-0'
            : compact
            ? 'h-9 w-auto rounded-lg object-contain shrink-0'
            : 'h-11 sm:h-12 w-auto rounded-xl object-contain shrink-0'
        }
      />

      {!logoContainsText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-extrabold tracking-tight text-[#0A1D37] ${
              compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
            }`}
            style={{ letterSpacing: '-0.02em' }}
          >
            {name} <span className="text-[#0097B2] font-bold">{subtitle}</span>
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