import React, { useState } from 'react';
import { Sun, Compass, Sparkles, Heart, Feather, Star, Dices, X } from 'lucide-react';
import { WishCard } from '../types';
import { sounds } from '../utils/soundEffects';
import { triggerBirthdayConfetti } from '../utils/confetti';

interface WishesAndDreamsSectionProps {
  recipientName: string;
  wishes: WishCard[];
}

export const WishesAndDreamsSection: React.FC<WishesAndDreamsSectionProps> = ({
  recipientName,
  wishes,
}) => {
  const [spotlightWish, setSpotlightWish] = useState<WishCard | null>(null);

  const getIcon = (iconName: WishCard['icon']) => {
    switch (iconName) {
      case 'sun':
        return <Sun className="w-5 h-5 text-rose-500 shrink-0" />;
      case 'compass':
        return <Compass className="w-5 h-5 text-rose-600 shrink-0" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-pink-500 shrink-0" />;
      case 'heart':
        return <Heart className="w-5 h-5 text-rose-500 shrink-0" />;
      case 'feather':
        return <Feather className="w-5 h-5 text-rose-400 shrink-0" />;
      case 'star':
        return <Star className="w-5 h-5 text-rose-500 shrink-0" />;
      default:
        return <Sparkles className="w-5 h-5 text-rose-500 shrink-0" />;
    }
  };

  const handleDrawRandomWish = () => {
    sounds.playWishDraw();
    const randomIndex = Math.floor(Math.random() * wishes.length);
    const chosen = wishes[randomIndex];
    setSpotlightWish(chosen);
    triggerBirthdayConfetti(0.45);
  };

  return (
    <section id="wishes" className="py-14 sm:py-24 bg-[#FFF7F9] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-rose-500 font-sans-magic font-medium mb-2 tracking-wide uppercase">
            <span>Aspirations & Blessings</span>
            <span aria-hidden="true">&middot;</span>
            <span>Year Ahead</span>
          </div>

          <h2 className="font-serif-magic text-2xl sm:text-4xl md:text-5xl font-normal text-rose-950 mb-2 text-balance px-2">
            A New Chapter for Yeana
          </h2>

          <p className="text-rose-900/70 text-xs sm:text-base font-sans-magic leading-relaxed px-3">
            Quiet blessings for happiness, triumphant steps, peaceful rest, and sweet everyday miracles.
          </p>

          <div className="mt-5 sm:mt-6 w-full max-w-xs mx-auto">
            <button
              onClick={handleDrawRandomWish}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-medium text-xs sm:text-sm rounded-full shadow-md hover:shadow-rose-300 transition-all duration-200 active:scale-98 cursor-pointer"
            >
              <Dices className="w-4 h-4 text-rose-200 shrink-0" />
              <span>Draw A Wish for Today</span>
            </button>
          </div>
        </div>

        {/* Wishes Cards Grid (1 col on mobile, 2 col on tablet, 3 col on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="group relative bg-white/95 p-5 sm:p-6 rounded-2xl border border-rose-200/70 shadow-xs hover:shadow-md hover:border-rose-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0">
                    {getIcon(wish.icon)}
                  </div>
                  <span className="text-[10px] sm:text-[11px] text-rose-700/80 font-sans-magic font-medium uppercase tracking-wider">
                    {wish.tag}
                  </span>
                </div>

                <h3 className="font-serif-magic text-xl sm:text-2xl font-semibold text-rose-950 mb-1.5 sm:mb-2">
                  {wish.title}
                </h3>

                <p className="text-rose-900/70 text-xs sm:text-sm font-sans-magic leading-relaxed">
                  {wish.blessing}
                </p>
              </div>

              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-rose-100/70 flex items-center justify-between text-xs text-rose-500 font-sans-magic">
                <span>With Love</span>
                <Sparkles className="w-3.5 h-3.5 text-rose-400 group-hover:rotate-45 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spotlight Modal for Drawn Wish (Mobile optimized) */}
      {spotlightWish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/40 backdrop-blur-xs p-4 animate-fade-in"
          onClick={() => setSpotlightWish(null)}
        >
          <div
            className="relative max-w-sm sm:max-w-md w-full bg-[#FFFDFB] rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-rose-200 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSpotlightWish(null)}
              className="absolute top-3.5 right-3.5 w-9 h-9 flex items-center justify-center text-rose-400 hover:text-rose-700 rounded-full hover:bg-rose-50 active:bg-rose-100 transition-colors cursor-pointer"
              aria-label="Close wish reveal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-11 h-11 mx-auto mb-2.5 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500">
              {getIcon(spotlightWish.icon)}
            </div>

            <div className="text-[11px] uppercase tracking-widest text-rose-500 font-sans-magic font-medium mb-1">
              Today&apos;s Special Blessing for {recipientName}
            </div>

            <h3 className="font-serif-magic text-2xl font-semibold text-rose-950 mb-2 sm:mb-3">
              {spotlightWish.title}
            </h3>

            <p className="font-serif-magic text-lg sm:text-xl text-rose-900/80 italic leading-relaxed mb-5 sm:mb-6">
              &ldquo;{spotlightWish.blessing}&rdquo;
            </p>

            <button
              onClick={handleDrawRandomWish}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-5 py-2.5 bg-rose-50 text-rose-700 rounded-full text-xs font-medium hover:bg-rose-100 active:bg-rose-200 transition-colors cursor-pointer"
            >
              <Dices className="w-3.5 h-3.5" />
              <span>Draw Another Wish</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
