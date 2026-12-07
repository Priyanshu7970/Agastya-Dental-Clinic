 import React from 'react';
export interface LogoProps {
  className?: string;
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', compact = false }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 135 120"
        className={compact ? 'w-10 h-9 shrink-0' : 'w-12 h-11 sm:w-14 sm:h-12 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Vinayakam Dental Clinic Emblem"
      >
        <defs>
          <linearGradient id="vdcBlueCrown" x1="25" y1="22" x2="92" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="50%" stopColor="#0B4EA2" />
            <stop offset="100%" stopColor="#083675" />
          </linearGradient>
          <linearGradient id="vdcRedRoot" x1="40" y1="58" x2="95" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="55%" stopColor="#D92626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <linearGradient id="vdcBlueSwoosh" x1="8" y1="45" x2="98" y2="55" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="65%" stopColor="#0B4EA2" />
            <stop offset="100%" stopColor="#072F66" />
          </linearGradient>
          <linearGradient id="vdcRedSwoosh" x1="55" y1="15" x2="128" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B91C1C" />
            <stop offset="50%" stopColor="#D92626" />
            <stop offset="100%" stopColor="#F87171" />
          </linearGradient>
        </defs>

        <path
          d="M54 22C78 11 114 10 124 26C131 37 117 55 96 68C109 53 115 39 109 30C102 20 77 20 54 22Z"
          fill="url(#vdcRedSwoosh)"
        />
        <path
          d="M42 63C42 78 44 104 53 105C59 105 60 83 68 83C76 83 77 105 83 105C92 104 94 77 95 60C82 68 62 72 42 63Z"
          fill="url(#vdcRedRoot)"
        />
        <path
          d="M36 48C34 31 44 23 55 26C62 28 65 32 70 32C75 32 79 26 88 26C96 26 102 32 101 41C91 54 67 66 41 64C38 59 37 54 36 48Z"
          fill="url(#vdcBlueCrown)"
        />
        <path
          d="M57 31C62 34 66 36 72 35C76 34 80 31 84 31C78 36 72 39 65 38C60 37 58 34 57 31Z"
          fill="#60A5FA"
          fillOpacity="0.55"
        />
        <path
          d="M99 35C95 54 63 72 33 74C13 75 6 62 12 46C16 36 24 29 27 23C29 19 32 19 33 23C34 27 36 28 38 29C40 31 38 34 34 34C27 34 20 42 19 52C18 62 27 67 43 65C69 61 91 47 99 35Z"
          fill="url(#vdcBlueSwoosh)"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight text-[#0B4EA2] ${
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
          style={{ letterSpacing: '-0.025em' }}
        >
          VINAYAKAM
        </span>
        <span
          className={`font-bold tracking-[0.2em] text-slate-900 mt-0.5 ${
            compact ? 'text-[10px]' : 'text-[11px] sm:text-xs'
          }`}
        >
          DENTAL CLINIC
        </span>
      </div>
    </div>
  );
};