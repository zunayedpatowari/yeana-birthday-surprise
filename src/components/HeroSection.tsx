import React from 'react';
import { Sparkles, Heart, Cake } from 'lucide-react';
import { triggerBirthdayConfetti } from '../utils/confetti';
import { sounds } from '../utils/soundEffects';
import { DelicatePinkKitten } from './CartoonCharacters';

export const HeroSection: React.FC = () => {
  const handleConfettiClick = () => {
    sounds.playChime(659.25, 0.8, 0.12, 'sine');
    triggerBirthdayConfetti(0.4);
  };

  return (
    <section id="celebration" className="relative pt-10 pb-16 sm:pt-20 sm:pb-24 overflow-hidden bg-gradient-to-b from-[#FFF7F9] via-[#FFF2F6] to-[#FFF8FA]">
      {/* Soft pink ambient lighting */}
      <div className="absolute inset-0 pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-10 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-rose-200/25 rounded-full blur-3xl" />
        <div className="absolute bottom-6 right-1/4 w-64 sm:w-80 h-64 sm:h-80 bg-pink-200/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center relative">
        {/* Elegant top kicker */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-rose-600/90 font-sans-magic font-medium mb-3 sm:mb-4 tracking-wide uppercase">
          <span>Dedicated to Tasnim Hasan Yeana</span>
          <span aria-hidden="true">&middot;</span>
          <span>From Anjum Zinat ♡</span>
        </div>

        {/* Headline with subtle kitten companion */}
        <div className="relative inline-block my-1 sm:my-2 max-w-full">
          <div className="absolute -top-6 -right-6 sm:-top-7 sm:-right-8 z-10">
            <DelicatePinkKitten />
          </div>

          <h1 className="font-serif-magic text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-rose-950 leading-[1.15] tracking-tight text-balance">
            Happy Birthday, Yeana!
          </h1>
        </div>

        {/* Short, sincere birthday message from Anjum Zinat */}
        <p className="mt-4 sm:mt-6 max-w-xl mx-auto font-sans-magic text-rose-900/80 text-sm sm:text-base md:text-lg leading-relaxed text-balance px-2">
          Wishing you a year filled with gentle happiness, boundless success, and everything that makes your heart smile. Thank you for being such a wonderful part of my life.
        </p>

        {/* Clean, refined mobile-friendly action controls (>= 46px touch target) */}
        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none mx-auto">
          <button
            onClick={handleConfettiClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-white/95 hover:bg-white active:bg-rose-50 text-rose-800 font-medium text-xs sm:text-sm rounded-full border border-rose-200 shadow-xs hover:shadow-md transition-all duration-200 active:scale-98 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-rose-500 shrink-0" />
            <span>Sprinkle Petals & Confetti</span>
          </button>

          <a
            href="#cake"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-medium text-xs sm:text-sm rounded-full shadow-md hover:shadow-rose-300 transition-all duration-200 active:scale-98 cursor-pointer"
          >
            <Cake className="w-4 h-4 text-rose-200 shrink-0" />
            <span>Cut Yeana&apos;s Cake</span>
          </a>
        </div>

        {/* Poetic quote ribbon */}
        <div className="mt-10 sm:mt-12 pt-5 sm:pt-6 border-t border-rose-200/50 max-w-lg mx-auto flex items-center justify-center gap-2 text-xs font-handwriting text-xl sm:text-2xl text-rose-800/70 px-4">
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-300 shrink-0" />
          <span>&ldquo;A wonderful friend makes the whole world feel brighter.&rdquo;</span>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-300 shrink-0" />
        </div>
      </div>
    </section>
  );
};
