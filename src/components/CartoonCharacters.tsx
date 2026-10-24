import React, { useState } from 'react';
import { sounds } from '../utils/soundEffects';

interface KittenProps {
  className?: string;
}

export const DelicatePinkKitten: React.FC<KittenProps> = ({ className = '' }) => {
  const [isPetted, setIsPetted] = useState(false);

  const handlePet = () => {
    sounds.playChime(880, 0.6, 0.08, 'sine');
    setIsPetted(true);
    setTimeout(() => setIsPetted(false), 1600);
  };

  return (
    <div
      onClick={handlePet}
      onTouchStart={handlePet}
      className={`relative inline-block cursor-pointer select-none group transition-transform duration-300 touch-manipulation ${
        isPetted ? 'scale-110' : 'hover:scale-105'
      } ${className}`}
      title="Tap the little kitten ♡"
    >
      {/* Subtle heart floating on tap */}
      {isPetted && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-rose-400 text-xs animate-bounce pointer-events-none">
          purr ♡
        </span>
      )}

      {/* Elegant, minimalist vector kitten */}
      <div className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-sm">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id="kittenSoftPink" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF1F4" />
              <stop offset="100%" stopColor="#FCE7EC" />
            </linearGradient>
          </defs>

          {/* Sleeping/curled delicate body */}
          <ellipse cx="50" cy="68" rx="26" ry="18" fill="url(#kittenSoftPink)" stroke="#FDA4AF" strokeWidth="1" />

          {/* Tail tucked gently */}
          <path d="M 24 66 C 14 62, 16 52, 22 55" stroke="#FDA4AF" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Head */}
          <ellipse cx="58" cy="46" rx="19" ry="16" fill="url(#kittenSoftPink)" stroke="#FDA4AF" strokeWidth="1" />

          {/* Delicate ears */}
          <polygon points="46,36 50,22 58,34" fill="#FCE7EC" stroke="#FDA4AF" strokeWidth="0.8" />
          <polygon points="48,34 51,26 56,33" fill="#FDA4AF" opacity="0.6" />
          <polygon points="62,35 70,23 74,37" fill="#FCE7EC" stroke="#FDA4AF" strokeWidth="0.8" />
          <polygon points="64,34 69,27 72,35" fill="#FDA4AF" opacity="0.6" />

          {/* Peaceful closed curved eyes */}
          <path d="M 52 46 Q 55 49 58 46" stroke="#9F1239" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M 64 46 Q 67 49 70 46" stroke="#9F1239" strokeWidth="1.2" strokeLinecap="round" fill="none" />

          {/* Soft blush cheeks */}
          <circle cx="49" cy="50" r="2.5" fill="#FDA4AF" opacity="0.8" />
          <circle cx="73" cy="50" r="2.5" fill="#FDA4AF" opacity="0.8" />

          {/* Tiny nose */}
          <polygon points="61,49 59,48 63,48" fill="#F43F5E" />

          {/* Delicate whiskers */}
          <line x1="48" y1="48" x2="40" y2="47" stroke="#FDA4AF" strokeWidth="0.8" />
          <line x1="48" y1="51" x2="39" y2="52" stroke="#FDA4AF" strokeWidth="0.8" />
          <line x1="72" y1="48" x2="80" y2="47" stroke="#FDA4AF" strokeWidth="0.8" />
          <line x1="72" y1="51" x2="81" y2="52" stroke="#FDA4AF" strokeWidth="0.8" />
        </svg>
      </div>
    </div>
  );
};
