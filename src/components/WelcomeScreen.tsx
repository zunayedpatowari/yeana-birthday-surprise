import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { triggerBirthdayConfetti } from '../utils/confetti';
import { DelicatePinkKitten } from './CartoonCharacters';

interface WelcomeScreenProps {
  onOpenSurprise: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onOpenSurprise }) => {
  const [openingStage, setOpeningStage] = useState<'closed' | 'untying' | 'glowing' | 'revealed'>('closed');

  const handleOpen = () => {
    if (openingStage !== 'closed') return;

    setOpeningStage('untying');
    sounds.playRibbonUntie();

    setTimeout(() => {
      setOpeningStage('glowing');
      sounds.playMagicalSurprise();
      triggerBirthdayConfetti(0.5);
    }, 550);

    setTimeout(() => {
      setOpeningStage('revealed');
      onOpenSurprise();
    }, 1300);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden p-4 transition-all duration-1000 ${
        openingStage === 'revealed'
          ? 'opacity-0 pointer-events-none scale-105'
          : 'opacity-100 scale-100'
      } bg-gradient-to-b from-[#FFF5F8] via-[#FDF0F4] to-[#FCE7EE]`}
    >
      {/* Delicate floating ambient pink bokeh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/3 w-[360px] sm:w-[500px] h-[360px] sm:h-[500px] bg-rose-200/25 rounded-full blur-[80px] sm:blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-1/4 right-1/3 w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] bg-pink-100/40 rounded-full blur-[70px] sm:blur-[90px] translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Main Atmospheric Gift Container */}
      <div className="relative z-10 w-full max-w-md mx-auto my-auto text-center flex flex-col items-center">
        {/* Subtle pill tag */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-xs border border-rose-200/70 text-[11px] sm:text-xs font-sans-magic text-rose-600 font-medium mb-3 shadow-xs max-w-full truncate">
          <Sparkles className="w-3.5 h-3.5 text-rose-400 shrink-0" />
          <span className="truncate">A Little Birthday Surprise for Yeana 🎀</span>
        </div>

        <p className="font-sans-magic text-[11px] sm:text-xs text-rose-900/60 mb-2 px-2">
          Made with love and a little bit of madness by Anjum Zinat.
        </p>

        {/* Headline */}
        <h1 className="font-serif-magic text-2xl sm:text-4xl md:text-5xl font-normal text-rose-950 tracking-tight leading-tight mb-3 text-balance px-2">
          Yeana, Someone Has a Little Surprise for You!
        </h1>

        {/* Clean, Elegant 3D Pink Gift Box Centerpiece */}
        <div className="relative my-2 sm:my-3">
          {/* Subtle kitten resting peacefully beside the gift box */}
          <div className="absolute -bottom-1 -left-2 sm:-left-8 z-20">
            <DelicatePinkKitten />
          </div>

          <div
            onClick={handleOpen}
            onTouchStart={handleOpen}
            className="group relative cursor-pointer transform hover:scale-102 active:scale-98 transition-transform duration-300 touch-manipulation"
            title="Tap to unwrap Yeana's surprise"
          >
            {/* Glow on opening */}
            {openingStage === 'glowing' && (
              <div className="absolute -inset-6 sm:-inset-8 bg-radial from-rose-300/60 via-pink-200/40 to-transparent rounded-full blur-xl sm:blur-2xl animate-pulse pointer-events-none" />
            )}

            {/* Gift Box SVG with responsive sizing (w-52 h-52 on small mobile, w-64+ on tablet) */}
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 drop-shadow-xl mx-auto">
              <svg viewBox="0 0 300 300" className="w-full h-full">
                <defs>
                  <linearGradient id="pinkBoxFront" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2F5" />
                    <stop offset="100%" stopColor="#FBCFE8" />
                  </linearGradient>
                  <linearGradient id="pinkBoxSide" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F9A8D4" />
                    <stop offset="100%" stopColor="#F472B6" />
                  </linearGradient>
                  <linearGradient id="pinkBoxLid" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#FCE7F3" />
                  </linearGradient>
                  <linearGradient id="roseSatinRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FDA4AF" />
                    <stop offset="50%" stopColor="#FB7185" />
                    <stop offset="100%" stopColor="#E11D48" />
                  </linearGradient>
                </defs>

                {/* Box Shadow */}
                <ellipse cx="150" cy="265" rx="95" ry="20" fill="#E2BDC5" opacity="0.45" />

                {/* Main Box Body */}
                <g id="box-base" className="transition-transform duration-700">
                  <path d="M 70 140 L 150 175 L 150 250 L 70 215 Z" fill="url(#pinkBoxFront)" stroke="#FDA4AF" strokeWidth="0.8" />
                  <path d="M 150 175 L 230 140 L 230 215 L 150 250 Z" fill="url(#pinkBoxSide)" stroke="#F472B6" strokeWidth="0.8" />
                  <path d="M 105 155 L 115 160 L 115 235 L 105 230 Z" fill="url(#roseSatinRibbon)" opacity="0.9" />
                  <path d="M 185 160 L 195 155 L 195 230 L 185 235 Z" fill="url(#roseSatinRibbon)" opacity="0.9" />
                </g>

                {/* Box Lid */}
                <g
                  id="box-lid"
                  className={`transition-all duration-700 ${
                    openingStage === 'untying' || openingStage === 'glowing'
                      ? 'transform -translate-y-16 opacity-75'
                      : ''
                  }`}
                >
                  <path d="M 150 90 L 236 125 L 150 160 L 64 125 Z" fill="url(#pinkBoxLid)" stroke="#FDA4AF" strokeWidth="0.8" />
                  <path d="M 64 125 L 150 160 L 150 175 L 64 140 Z" fill="url(#pinkBoxFront)" stroke="#FDA4AF" strokeWidth="0.8" />
                  <path d="M 150 160 L 236 125 L 236 140 L 150 175 Z" fill="url(#pinkBoxSide)" stroke="#F472B6" strokeWidth="0.8" />

                  <path d="M 102 109 L 198 143 L 188 147 L 92 113 Z" fill="url(#roseSatinRibbon)" />
                  <path d="M 198 109 L 102 143 L 112 147 L 208 113 Z" fill="url(#roseSatinRibbon)" />

                  {/* Bow */}
                  <g
                    id="ribbon-bow"
                    className={`transition-all duration-500 ${
                      openingStage !== 'closed' ? 'opacity-0 scale-125 -translate-y-4' : 'opacity-100'
                    }`}
                  >
                    <path
                      d="M 150 115 C 120 85 100 100 125 118 C 135 125 145 120 150 115 Z"
                      fill="url(#roseSatinRibbon)"
                      stroke="#BE123C"
                      strokeWidth="0.5"
                    />
                    <path
                      d="M 150 115 C 180 85 200 100 175 118 C 165 125 155 120 150 115 Z"
                      fill="url(#roseSatinRibbon)"
                      stroke="#BE123C"
                      strokeWidth="0.5"
                    />
                    <ellipse cx="150" cy="117" rx="7" ry="5.5" fill="#E11D48" />
                    <path d="M 148 120 C 135 140 120 148 110 155" stroke="url(#roseSatinRibbon)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                    <path d="M 152 120 C 165 140 175 145 188 152" stroke="url(#roseSatinRibbon)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  </g>
                </g>

                {/* Gift Tag for Yeana */}
                <g
                  id="gift-tag"
                  className={`transition-all duration-500 ${
                    openingStage !== 'closed' ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <path d="M 150 120 Q 185 130 195 155" stroke="#E11D48" strokeWidth="1" fill="none" />
                  <rect x="180" y="150" width="75" height="38" rx="4" fill="#FFFDF9" stroke="#FDA4AF" strokeWidth="1" transform="rotate(10 210 167)" />
                  <circle cx="188" cy="158" r="2.5" fill="#E11D48" />
                  <text x="194" y="165" fill="#881337" fontSize="8.5" fontFamily="'Caveat', cursive" transform="rotate(10 210 167)">
                    For: Yeana 🎀
                  </text>
                  <text x="194" y="176" fill="#9F1239" fontSize="7" fontFamily="'Plus Jakarta Sans', sans-serif" transform="rotate(10 210 167)">
                    From: Anjum Zinat ♡
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Required Button: “Open Your Surprise ✨” (Mobile Touch Friendly: min 48px height) */}
        <div className="mt-5 w-full max-w-xs flex flex-col items-center">
          <button
            onClick={handleOpen}
            disabled={openingStage !== 'closed'}
            className="w-full group relative inline-flex items-center justify-center gap-2.5 min-h-[50px] px-8 py-3.5 bg-gradient-to-r from-rose-500 via-rose-600 to-rose-500 hover:from-rose-600 hover:to-rose-700 active:scale-98 text-white font-medium text-sm sm:text-base rounded-full shadow-lg hover:shadow-rose-300/50 transition-all duration-300 cursor-pointer disabled:opacity-75"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-rose-200 shrink-0 transition-transform group-hover:rotate-12" />
            <span className="tracking-wide">
              {openingStage === 'closed'
                ? 'Open Your Surprise ✨'
                : openingStage === 'untying'
                ? 'Untying the Ribbon...'
                : 'Unwrapping Magic...'}
            </span>
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-200 fill-rose-200 shrink-0 group-hover:scale-110 transition-transform" />
          </button>

          <p className="mt-3 text-[11px] text-rose-800/50 font-sans-magic">
            Tap the gift box or button to begin
          </p>
        </div>
      </div>
    </div>
  );
};
