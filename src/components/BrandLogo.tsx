import React from 'react';

interface BrandLogoProps {
  className?: string;
  onClick?: () => void;
  size?: 'normal' | 'compact' | 'large';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', onClick, size = 'normal' }) => {
  const isCompact = size === 'compact';
  const isLarge = size === 'large';

  return (
    <div
      onClick={onClick}
      className={`inline-flex flex-col items-center justify-center cursor-pointer select-none group transition-transform duration-300 hover:scale-[1.02] ${className}`}
    >
      {/* Decorative Circular Indian-Inspired Mandala Emblem */}
      <div className={`relative flex items-center justify-center ${isLarge ? 'w-16 h-16 mb-2' : isCompact ? 'w-9 h-9 mb-1' : 'w-12 h-12 mb-1.5'}`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-[#c9a35f] drop-shadow-[0_2px_12px_rgba(201,163,95,0.35)] transition-transform duration-700 group-hover:rotate-45"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer dotted arch decorative circle */}
          <circle cx="50" cy="50" r="47.5" stroke="url(#goldLogoGrad)" strokeWidth="0.8" strokeDasharray="1.5 3.5" opacity="0.65" />
          
          {/* Main outer ring */}
          <circle cx="50" cy="50" r="44" stroke="url(#goldLogoGrad)" strokeWidth="1.2" />
          
          {/* Inner ring */}
          <circle cx="50" cy="50" r="40" stroke="url(#goldLogoGrad)" strokeWidth="0.6" opacity="0.6" />

          {/* 16 Floral Jali Petals forming the Indian Mandala border */}
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <g key={i} transform={`rotate(${angle} 50 50)`}>
                <path
                  d="M50 7.5 C52 11.5, 53.5 15, 50 17 C46.5 15, 48 11.5, 50 7.5 Z"
                  fill="url(#goldLogoGrad)"
                  opacity="0.75"
                />
                <circle cx="50" cy="6" r="0.9" fill="#f7efdc" />
              </g>
            );
          })}

          {/* Inner decorative medallion circle */}
          <circle cx="50" cy="50" r="31" stroke="url(#goldLogoGrad)" strokeWidth="1.2" />
          <circle cx="50" cy="50" r="28" fill="rgba(11, 21, 14, 0.85)" stroke="url(#goldLogoGrad)" strokeWidth="0.6" opacity="0.7" />

          {/* 4 Cardinal Diamond Accents */}
          <polygon points="50,19.5 51.8,21.5 50,23.5 48.2,21.5" fill="#f7efdc" />
          <polygon points="50,76.5 51.8,78.5 50,80.5 48.2,78.5" fill="#f7efdc" />
          <polygon points="19.5,50 21.5,51.8 23.5,50 21.5,48.2" fill="#f7efdc" />
          <polygon points="76.5,50 78.5,51.8 80.5,50 78.5,48.2" fill="#f7efdc" />

          {/* Stylized Serif Letter 'R' */}
          <text
            x="50"
            y="58"
            textAnchor="middle"
            fontFamily="'Playfair Display', 'Cormorant Garamond', Georgia, serif"
            fontSize="26"
            fontWeight="500"
            fontStyle="normal"
            fill="url(#goldLogoGrad)"
            className="tracking-normal select-none"
          >
            R
          </text>

          {/* Gold Gradient Definition */}
          <defs>
            <linearGradient id="goldLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbf7ee" />
              <stop offset="25%" stopColor="#f0e5c6" />
              <stop offset="55%" stopColor="#c9a35f" />
              <stop offset="85%" stopColor="#8a6420" />
              <stop offset="100%" stopColor="#c9a35f" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Name Typography */}
      <div className="flex flex-col items-center">
        <span
          className={`font-serif tracking-[0.38em] uppercase font-normal text-[#f0e5c6] transition-colors duration-300 group-hover:text-[#f9ecc4] ${
            isLarge ? 'text-2xl tracking-[0.42em]' : isCompact ? 'text-[13px] tracking-[0.3em]' : 'text-[15px] sm:text-[17px]'
          }`}
          style={{ fontFamily: "'Playfair Display', Georgia, serif", textIndent: '0.38em' }}
        >
          RANGREZ
        </span>

        {/* Small Decorative Gold Line / Subtitle beneath */}
        <div className="flex items-center justify-center gap-2 mt-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <span className="w-5 sm:w-7 h-[1px] bg-gradient-to-r from-transparent via-[#c9a35f] to-[#c9a35f]" />
          <span className="text-[7.5px] sm:text-[8.5px] tracking-[0.32em] uppercase font-medium text-[#c9a35f] font-sans" style={{ textIndent: '0.32em' }}>
            ATELIER
          </span>
          <span className="w-5 sm:w-7 h-[1px] bg-gradient-to-l from-transparent via-[#c9a35f] to-[#c9a35f]" />
        </div>
      </div>
    </div>
  );
};
