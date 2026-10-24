import React from 'react';
import { Heart, Sparkles, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FFF5F8] border-t border-rose-200/60 py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <div className="font-serif-magic text-xl text-rose-950 font-semibold flex items-center justify-center sm:justify-start gap-2">
            <span>A Little Birthday Surprise for Yeana 🎀</span>
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <p className="text-xs text-rose-800/60 font-sans-magic mt-1">
            Made with love and a little bit of madness by Anjum Zinat ♡
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs font-sans-magic text-rose-800/70">
          <span className="flex items-center gap-1 text-center">
            Happy Birthday Tasnim Hasan Yeana
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-300 inline shrink-0" />
          </span>
          <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
          <button
            onClick={scrollToTop}
            className="min-h-[36px] px-3 py-1 text-rose-700 hover:text-rose-950 transition-colors inline-flex items-center gap-1 cursor-pointer rounded-full active:bg-rose-100/70"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
