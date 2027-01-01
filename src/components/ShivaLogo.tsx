import React from 'react';

interface ShivaLogoProps {
  variant?: 'dark' | 'light' | 'compact';
  showTagline?: boolean;
  className?: string;
}

export const ShivaLogo: React.FC<ShivaLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  className = ''
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Stylish Monogram Crest Emblem */}
      <div className="relative flex items-center justify-center shrink-0">
        <div
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shadow-sm relative overflow-hidden transition-transform duration-300 group-hover:scale-105 border ${
            isLight
              ? 'bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 border-amber-500/40 text-amber-400 shadow-amber-500/10'
              : 'bg-gradient-to-br from-stone-950 via-stone-900 to-stone-950 border-amber-600/30 text-amber-500 shadow-stone-950/20'
          }`}
        >
          {/* Subtle gold inner accent */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-400/20 via-transparent to-transparent pointer-events-none" />

          {/* Stylized Trident & Crescent Monogram SVG */}
          <svg
            className="w-5 h-5 drop-shadow-sm"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Elegant Trishul / Lotus motif */}
            <path d="M12 2v19" stroke="url(#goldGradient)" strokeWidth="2.2" />
            <path d="M6 7c0 4 3 6.5 6 6.5s6-2.5 6-6.5" stroke="url(#goldGradient)" />
            <path d="M4 5c0 6 4 10 8 10s8-4 8-10" stroke="url(#goldGradient)" strokeOpacity="0.6" />
            <circle cx="12" cy="2" r="1.5" fill="currentColor" />
            <path d="M9 21h6" stroke="url(#goldGradient)" strokeWidth="2" />
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Stylish Typography */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline gap-1.5 leading-none">
          <span
            className={`font-display text-lg sm:text-2xl font-bold tracking-wider ${
              isLight ? 'text-white' : 'text-stone-950'
            }`}
          >
            SHIVA
          </span>
          <span className="text-[9px] sm:text-xs font-semibold tracking-[0.15em] sm:tracking-[0.25em] text-amber-600 uppercase font-sans">
            COLLECTION
          </span>
        </div>
        {showTagline && (
          <span
            className={`text-[9px] tracking-widest uppercase font-medium mt-0.5 ${
              isLight ? 'text-stone-400' : 'text-stone-500'
            }`}
          >
            Curated Indian Fashion Boutique
          </span>
        )}
      </div>
    </div>
  );
};
