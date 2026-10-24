import React, { useState } from 'react';
import { Wind, RotateCcw, Sparkles, Heart, Utensils } from 'lucide-react';
import { triggerBirthdayConfetti } from '../utils/confetti';
import { sounds } from '../utils/soundEffects';

type CakePhase = 'initial' | 'wishing' | 'blown' | 'cutting' | 'sliced';

export const InteractiveCakeSection: React.FC = () => {
  const [phase, setPhase] = useState<CakePhase>('initial');

  const handleMakeWish = () => {
    sounds.playChime(659.25, 1.2, 0.12, 'sine');
    setPhase('wishing');
  };

  const handleBlowCandles = () => {
    sounds.playCandleBlow();

    setTimeout(() => {
      setPhase('blown');
      triggerBirthdayConfetti(0.45);
    }, 450);
  };

  const handleCutCake = () => {
    setPhase('cutting');
    sounds.playKnifeCut();

    setTimeout(() => {
      setPhase('sliced');
      sounds.playPlateServe();
      triggerBirthdayConfetti(0.5);
    }, 1200);
  };

  const handleReset = () => {
    sounds.playChime(523.25, 0.8, 0.1, 'sine');
    setPhase('initial');
  };

  const candlesLit = phase === 'initial' || phase === 'wishing';
  const isCut = phase === 'sliced';
  const isCutting = phase === 'cutting';

  return (
    <section id="cake" className="py-14 sm:py-24 bg-gradient-to-b from-[#FFF8FA] via-[#FFF0F4] to-[#FFF7F9] relative overflow-hidden">
      {/* Delicate pink ambient lighting */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[600px] h-[340px] sm:h-[600px] bg-rose-200/25 rounded-full blur-[90px] sm:blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        {/* Section kicker */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-sans-magic text-rose-500 font-medium tracking-wide uppercase mb-2">
          <span>The Centerpiece Moment</span>
          <span aria-hidden="true">&middot;</span>
          <span>Crafted for Yeana</span>
        </div>

        {/* Section title */}
        <h2 className="font-serif-magic text-2xl sm:text-4xl md:text-5xl font-normal text-rose-950 mb-2 text-balance px-2">
          Yeana&apos;s Birthday Cake
        </h2>

        <p className="max-w-md mx-auto text-rose-900/70 text-xs sm:text-base font-sans-magic mb-6 sm:mb-8 px-3">
          {phase === 'initial' && 'An elegant pink layered cake frosted with love. Tap "Make a Wish" to begin.'}
          {phase === 'wishing' && 'Think of your deepest, happiest wish, Yeana, and blow out your candles.'}
          {phase === 'blown' && 'May your wishes find their way to you! Ready to cut the first sweet slice.'}
          {phase === 'cutting' && 'Gently cutting into Yeana\'s birthday cake...'}
          {phase === 'sliced' && 'A Sweet Birthday Moment for Yeana. Freshly served on fine porcelain.'}
        </p>

        {/* ================= REALISTIC PINK 3D-STYLE BIRTHDAY CAKE (Responsive Mobile SVG) ================= */}
        <div className="relative max-w-xl mx-auto py-1 sm:py-2 flex flex-col items-center">
          <svg
            viewBox="0 0 540 430"
            className="w-full h-auto max-w-[440px] sm:max-w-[480px] drop-shadow-xl sm:drop-shadow-2xl select-none"
            style={{ overflow: 'visible' }}
          >
            <defs>
              {/* Stand Gradients */}
              <linearGradient id="pinkStandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFF5F7" />
                <stop offset="45%" stopColor="#FFFFFF" />
                <stop offset="85%" stopColor="#FDE2E8" />
                <stop offset="100%" stopColor="#F9CBD5" />
              </linearGradient>

              <linearGradient id="roseGoldRim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E11D48" />
                <stop offset="35%" stopColor="#FDA4AF" />
                <stop offset="70%" stopColor="#F43F5E" />
                <stop offset="100%" stopColor="#BE123C" />
              </linearGradient>

              {/* Frosting Gradients (All-Pink Palette) */}
              <linearGradient id="bottomFrosting" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F9A8D4" />
                <stop offset="30%" stopColor="#FDE2EB" />
                <stop offset="70%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#E879F9" />
              </linearGradient>

              <linearGradient id="bottomTop" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF5F8" />
                <stop offset="100%" stopColor="#FBCFE8" />
              </linearGradient>

              <linearGradient id="topFrosting" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FCE7F3" />
                <stop offset="30%" stopColor="#FFFFFF" />
                <stop offset="75%" stopColor="#FBCFE8" />
                <stop offset="100%" stopColor="#F472B6" />
              </linearGradient>

              <linearGradient id="topTop" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FCE7F3" />
              </linearGradient>

              {/* Sponge Layers */}
              <linearGradient id="spongeCake" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="50%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#FBBF24" />
              </linearGradient>

              <linearGradient id="creamFilling" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FDA4AF" />
                <stop offset="100%" stopColor="#FB7185" />
              </linearGradient>

              <filter id="cakeGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="glow" />
                <feComposite in="SourceGraphic" in2="glow" operator="over" />
              </filter>
            </defs>

            {/* Cake Pedestal Stand */}
            <g id="cake-stand">
              <ellipse cx="270" cy="385" rx="135" ry="16" fill="#F3D3DC" opacity="0.4" />
              <path
                d="M 230 380 C 230 380, 240 345, 255 330 L 285 330 C 300 345, 310 380, 310 380 Z"
                fill="url(#pinkStandGrad)"
                stroke="#F9CBD5"
                strokeWidth="1"
              />
              <ellipse cx="270" cy="380" rx="42" ry="7" fill="url(#pinkStandGrad)" stroke="#F9CBD5" strokeWidth="1" />
              <ellipse cx="270" cy="335" rx="24" ry="4" fill="url(#roseGoldRim)" />
              <ellipse cx="270" cy="318" rx="168" ry="23" fill="url(#pinkStandGrad)" stroke="#F9CBD5" strokeWidth="1.5" />
              <ellipse cx="270" cy="315" rx="162" ry="21" fill="#FFFFFF" opacity="0.95" />
              <ellipse cx="270" cy="315" rx="165" ry="21.5" fill="none" stroke="url(#roseGoldRim)" strokeWidth="1.2" strokeDasharray="3,3" />
            </g>

            {/* ================= BOTTOM TIER WITH EXACT EDIBLE INSCRIPTION ================= */}
            <g id="bottom-tier">
              <path d="M 130 220 L 130 295 C 130 318, 410 318, 410 295 L 410 220 Z" fill="url(#bottomFrosting)" />
              <path d="M 130 295 C 130 318, 410 318, 410 295 C 410 305, 130 305, 130 295 Z" fill="#DB2777" opacity="0.25" />
              <ellipse cx="270" cy="220" rx="140" ry="22" fill="url(#bottomTop)" stroke="#FBCFE8" strokeWidth="1" />

              {/* Bottom tier delicate sugar pearls */}
              {[...Array(18)].map((_, i) => {
                const angle = (i / 18) * Math.PI;
                const px = 270 - 138 * Math.cos(angle);
                const py = 295 + 21 * Math.sin(angle);
                return (
                  <circle key={`b-pearl-${i}`} cx={px} cy={py} r="3.5" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="0.8" />
                );
              })}

              {/* Elegant Rose-Gold Belt */}
              <path d="M 130 255 C 130 277, 410 277, 410 255 L 410 260 C 410 282, 130 282, 130 260 Z" fill="url(#roseGoldRim)" opacity="0.85" />

              {/* ================= EXACT INSCRIPTION: Happy Birthday Yeana ================= */}
              <g id="cake-inscription">
                {/* Edible White & Rose Chocolate Scroll Plaque (Optimized for Mobile Viewing) */}
                <rect
                  x="172"
                  y="261"
                  width="196"
                  height="28"
                  rx="7"
                  fill="#FFF7F9"
                  stroke="url(#roseGoldRim)"
                  strokeWidth="1.2"
                  filter="url(#cakeGlow)"
                />
                <circle cx="180" cy="275" r="2.2" fill="#E11D48" />
                <circle cx="360" cy="275" r="2.2" fill="#E11D48" />

                {/* Edible lettering: Happy Birthday Yeana */}
                <text
                  x="270"
                  y="280"
                  textAnchor="middle"
                  fill="#9F1239"
                  fontSize="15"
                  fontWeight="600"
                  fontFamily="'Caveat', cursive"
                  letterSpacing="0.4"
                >
                  Happy Birthday Yeana
                </text>
              </g>
            </g>

            {/* ================= TOP TIER (Includes Cut Section) ================= */}
            <g id="top-tier">
              {isCut ? (
                /* Main cake body with a clean slice wedge removed */
                <g id="cake-cut-opening">
                  <path d="M 175 145 L 175 210 C 175 228, 270 235, 270 215 L 270 145 Z" fill="url(#topFrosting)" />
                  <path d="M 320 148 L 320 215 C 340 220, 365 215, 365 210 L 365 145 Z" fill="url(#topFrosting)" />

                  {/* Cut Interior Wall 1 (facing left) */}
                  <path d="M 270 145 L 270 215 L 320 215 L 320 148 Z" fill="url(#spongeCake)" stroke="#F59E0B" strokeWidth="0.8" />
                  <path d="M 270 168 L 320 170" stroke="url(#creamFilling)" strokeWidth="4.5" strokeLinecap="round" />
                  <path d="M 270 192 L 320 194" stroke="url(#creamFilling)" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Cut Interior Wall 2 (facing front) */}
                  <path d="M 270 145 L 270 215 L 235 220 L 235 150 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="0.8" />
                  <path d="M 270 168 L 235 172" stroke="url(#creamFilling)" strokeWidth="4.5" strokeLinecap="round" />
                  <path d="M 270 192 L 235 196" stroke="url(#creamFilling)" strokeWidth="4.5" strokeLinecap="round" />

                  <path
                    d="M 175 145 C 175 130, 270 125, 365 145 C 345 152, 320 148, 270 145 C 235 150, 195 152, 175 145 Z"
                    fill="url(#topTop)"
                  />
                </g>
              ) : (
                /* Full Uncut Top Tier */
                <g id="cake-full-top">
                  <path d="M 175 145 L 175 210 C 175 228, 365 228, 365 210 L 365 145 Z" fill="url(#topFrosting)" />
                  <ellipse cx="270" cy="145" rx="95" ry="17" fill="url(#topTop)" stroke="#FCE7EC" strokeWidth="1" />

                  {/* Cream Swags */}
                  {[...Array(9)].map((_, i) => {
                    const angle = (i / 8) * Math.PI;
                    const dx = 270 - 92 * Math.cos(angle);
                    const dy = 145 + 16 * Math.sin(angle);
                    return <ellipse key={`swag-${i}`} cx={dx} cy={dy + 4} rx="6.5" ry="8" fill="#FFFFFF" opacity="0.9" />;
                  })}
                </g>
              )}

              {/* Sugar flowers */}
              <g id="sugar-flowers">
                <circle cx="215" cy="144" r="4.5" fill="#FDA4AF" />
                <circle cx="215" cy="144" r="2" fill="#FFFFFF" />
                <circle cx="228" cy="148" r="4" fill="#F472B6" />
                <circle cx="310" cy="146" r="4.5" fill="#FDA4AF" />
                <circle cx="310" cy="146" r="2" fill="#FFFFFF" />
              </g>
            </g>

            {/* ================= CANDLES & FLAMES ================= */}
            <g id="candles" className="transition-all duration-500">
              {/* Candle 1 (Left) */}
              <g transform="translate(225, 78)">
                <rect x="0" y="24" width="6" height="42" rx="2" fill="#FFF1F4" stroke="#FDA4AF" strokeWidth="0.8" />
                <line x1="1" y1="34" x2="5" y2="30" stroke="#FB7185" strokeWidth="1.2" />
                <line x1="1" y1="46" x2="5" y2="42" stroke="#FB7185" strokeWidth="1.2" />
                <line x1="1" y1="58" x2="5" y2="54" stroke="#FB7185" strokeWidth="1.2" />
                <line x1="3" y1="20" x2="3" y2="24" stroke="#52525B" strokeWidth="1.5" />

                {candlesLit ? (
                  <g className="animate-flame" style={{ transformOrigin: '3px 20px', animationDelay: '0s' }}>
                    <ellipse cx="3" cy="12" rx="9" ry="14" fill="#FDE68A" opacity="0.35" filter="url(#cakeGlow)" />
                    <path d="M 3 2 C 7 8, 8 16, 3 19 C -2 16, -1 8, 3 2 Z" fill="#F59E0B" />
                    <path d="M 3 6 C 5 10, 5 15, 3 18 C 1 15, 1 10, 3 6 Z" fill="#FFFFFF" />
                  </g>
                ) : (
                  <path d="M 3 18 Q 6 10, 1 4" stroke="#A1A1AA" strokeWidth="1.5" fill="none" className="animate-smoke" />
                )}
              </g>

              {/* Candle 2 (Center - Taller) */}
              <g transform="translate(267, 65)">
                <rect x="0" y="24" width="7" height="52" rx="2" fill="#FFF1F4" stroke="#FDA4AF" strokeWidth="0.8" />
                <line x1="1" y1="36" x2="6" y2="32" stroke="#FB7185" strokeWidth="1.2" />
                <line x1="1" y1="50" x2="6" y2="46" stroke="#FB7185" strokeWidth="1.2" />
                <line x1="1" y1="64" x2="6" y2="60" stroke="#FB7185" strokeWidth="1.2" />
                <line x1="3.5" y1="20" x2="3.5" y2="24" stroke="#52525B" strokeWidth="1.5" />

                {candlesLit ? (
                  <g className="animate-flame" style={{ transformOrigin: '3.5px 20px', animationDelay: '0.2s' }}>
                    <ellipse cx="3.5" cy="11" rx="10" ry="16" fill="#FDE68A" opacity="0.4" filter="url(#cakeGlow)" />
                    <path d="M 3.5 0 C 8 7, 9 16, 3.5 19 C -2 16, -1 7, 3.5 0 Z" fill="#F59E0B" />
                    <path d="M 3.5 5 C 6 10, 6 15, 3.5 18 C 1 15, 1 10, 3.5 5 Z" fill="#FFFFFF" />
                  </g>
                ) : (
                  <path d="M 3.5 18 Q 8 8, 2 2" stroke="#A1A1AA" strokeWidth="1.5" fill="none" className="animate-smoke" />
                )}
              </g>

              {/* Candle 3 (Right) */}
              <g transform="translate(308, 80)">
                <rect x="0" y="24" width="6" height="40" rx="2" fill="#FFF1F4" stroke="#FDA4AF" strokeWidth="0.8" />
                <line x1="1" y1="34" x2="5" y2="30" stroke="#FB7185" strokeWidth="1.2" />
                <line x1="1" y1="46" x2="5" y2="42" stroke="#FB7185" strokeWidth="1.2" />
                <line x1="3" y1="20" x2="3" y2="24" stroke="#52525B" strokeWidth="1.5" />

                {candlesLit ? (
                  <g className="animate-flame" style={{ transformOrigin: '3px 20px', animationDelay: '0.4s' }}>
                    <ellipse cx="3" cy="12" rx="9" ry="14" fill="#FDE68A" opacity="0.35" filter="url(#cakeGlow)" />
                    <path d="M 3 2 C 7 8, 8 16, 3 19 C -2 16, -1 8, 3 2 Z" fill="#F59E0B" />
                    <path d="M 3 6 C 5 10, 5 15, 3 18 C 1 15, 1 10, 3 6 Z" fill="#FFFFFF" />
                  </g>
                ) : (
                  <path d="M 3 18 Q 1 10, 7 4" stroke="#A1A1AA" strokeWidth="1.5" fill="none" className="animate-smoke" />
                )}
              </g>
            </g>

            {/* ================= REALISTIC ROSE-GOLD CAKE KNIFE ================= */}
            {isCutting && (
              <g
                id="golden-knife"
                className="transition-all duration-700 ease-in-out"
                style={{
                  transform: 'translate(285px, 130px) rotate(-15deg)',
                  transformOrigin: 'top right',
                }}
              >
                <path d="M 0 0 L 15 90 L 8 92 L -4 0 Z" fill="url(#roseGoldRim)" filter="url(#cakeGlow)" />
                <rect x="-6" y="-45" width="12" height="45" rx="4" fill="#FFFDF9" stroke="#FDA4AF" strokeWidth="1" />
                <circle cx="0" cy="-40" r="3" fill="#E11D48" />
                <circle cx="8" cy="45" r="4" fill="#FFFFFF" opacity="0.8" />
              </g>
            )}

            {/* ================= SEPARATED SLICE ON FINE PORCELAIN PLATE ================= */}
            {isCut && (
              <g
                id="served-slice-plate"
                className="transition-all duration-1000 ease-out"
                style={{ transform: 'translate(390px, 260px)' }}
              >
                <ellipse cx="35" cy="85" rx="58" ry="14" fill="#F3D3DC" opacity="0.45" />
                <ellipse cx="35" cy="80" rx="55" ry="12" fill="#FFFFFF" stroke="#F9CBD5" strokeWidth="1" />
                <ellipse cx="35" cy="79" rx="50" ry="10" fill="#FFF7F9" />
                <ellipse cx="35" cy="79" rx="48" ry="9.5" fill="none" stroke="url(#roseGoldRim)" strokeWidth="1" />

                {/* The Wedge Slice */}
                <g transform="translate(10, 25)">
                  <path d="M 0 0 L 35 15 L 35 48 L 0 35 Z" fill="url(#spongeCake)" stroke="#F59E0B" strokeWidth="0.8" />
                  <path d="M 0 12 L 35 24" stroke="url(#creamFilling)" strokeWidth="3.5" />
                  <path d="M 0 24 L 35 36" stroke="url(#creamFilling)" strokeWidth="3.5" />
                  <path d="M 35 15 L 50 5 L 50 38 L 35 48 Z" fill="url(#topFrosting)" stroke="#FDA4AF" strokeWidth="0.8" />
                  <path d="M 0 0 L 35 15 L 50 5 L 15 -10 Z" fill="url(#topTop)" stroke="#FFF0F3" strokeWidth="0.8" />
                  <circle cx="25" cy="3" r="4.5" fill="#FFFFFF" />
                  <circle cx="25" cy="3" r="2" fill="#FDA4AF" />
                </g>

                {/* Dessert Fork with Rose-Gold Tines */}
                <path d="M -15 65 L 10 90" stroke="url(#roseGoldRim)" strokeWidth="2" strokeLinecap="round" />
                <path d="M -16 64 L -12 60" stroke="url(#roseGoldRim)" strokeWidth="1.5" />
                <path d="M -14 66 L -10 62" stroke="url(#roseGoldRim)" strokeWidth="1.5" />
              </g>
            )}
          </svg>
        </div>

        {/* ================= CAKE CUTTING CONTROLS (Mobile Touch Optimized) ================= */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center w-full max-w-xs mx-auto">
          {/* Step 1: Make a Wish button */}
          {phase === 'initial' && (
            <button
              onClick={handleMakeWish}
              className="w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3.5 bg-gradient-to-r from-rose-500 via-rose-600 to-rose-500 hover:from-rose-600 hover:to-rose-700 active:scale-98 text-white font-medium text-sm rounded-full shadow-md hover:shadow-rose-300 transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-rose-200 shrink-0" />
              <span>Make a Wish</span>
            </button>
          )}

          {/* Step 2: Candle Blowing */}
          {phase === 'wishing' && (
            <div className="space-y-3 w-full">
              <button
                onClick={handleBlowCandles}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 bg-gradient-to-r from-rose-500 via-rose-600 to-rose-500 hover:from-rose-600 hover:to-rose-700 active:scale-98 text-white font-medium text-sm rounded-full shadow-md hover:shadow-rose-300 transition-all duration-200 cursor-pointer"
              >
                <Wind className="w-4 h-4 text-rose-200 animate-pulse shrink-0" />
                <span>Blow Out The Candles</span>
              </button>
            </div>
          )}

          {/* Step 3: Cut the Cake button */}
          {phase === 'blown' && (
            <div className="space-y-3 w-full">
              <div className="p-3.5 bg-white/95 border border-rose-200 rounded-xl shadow-xs text-center">
                <p className="font-serif-magic text-lg sm:text-xl text-rose-950 italic font-medium">
                  &ldquo;May your wishes come true, Yeana.&rdquo;
                </p>
              </div>

              <button
                onClick={handleCutCake}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-9 py-3.5 bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 hover:from-rose-700 hover:to-rose-600 active:scale-98 text-white font-medium text-sm rounded-full shadow-lg hover:shadow-rose-300 transition-all duration-200 cursor-pointer"
              >
                <Utensils className="w-4 h-4 text-rose-200 shrink-0" />
                <span className="font-semibold tracking-wide">Cut the Cake</span>
              </button>
            </div>
          )}

          {/* Step 4: Finished with message “A Sweet Birthday Moment for Yeana” */}
          {phase === 'sliced' && (
            <div className="space-y-4 w-full animate-fade-in">
              <div className="p-5 sm:p-6 bg-white/95 rounded-2xl sm:rounded-3xl border border-rose-200 shadow-md text-center">
                <div className="w-9 h-9 mx-auto mb-2 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-rose-200 text-rose-500" />
                </div>
                <h3 className="font-serif-magic text-xl sm:text-2xl text-rose-950 font-medium mb-1">
                  A Sweet Birthday Moment for Yeana
                </h3>
                <p className="font-handwriting text-xl sm:text-2xl text-rose-700 mb-1.5">
                  First slice served with love by Anjum Zinat ♡
                </p>
                <p className="text-rose-900/70 text-xs sm:text-sm font-sans-magic leading-relaxed">
                  May your year ahead be as delightful, heartwarming, and sweet as this celebration.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-6 py-2 bg-white hover:bg-rose-50 active:bg-rose-100 border border-rose-200 rounded-full text-xs font-medium text-rose-700 shadow-xs hover:border-rose-300 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span>Celebrate & Reset Cake</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
