import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface HeaderProps {
  onReplayOpening: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReplayOpening }) => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const toggleMusic = () => {
    const newState = sounds.toggleMusicBox((playing) => {
      setIsAudioPlaying(playing);
    });
    setIsAudioPlaying(newState);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#FFF7F9]/90 border-b border-rose-200/60 transition-all">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Brand Wordmark (Responsive sizing for narrow mobile) */}
        <a
          href="#top"
          className="font-serif-magic text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-rose-950 hover:text-rose-700 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
        >
          <span className="hidden xs:inline">A Little Birthday Surprise 🎀</span>
          <span className="xs:hidden">Yeana&apos;s Surprise 🎀</span>
          <span className="text-xs font-sans-magic text-rose-500 font-normal hidden lg:inline">
            for Yeana &middot; by Anjum Zinat
          </span>
        </a>

        {/* Zone 2: Navigation Links (Desktop only, never clutters mobile) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-rose-900/70 font-sans-magic">
          <a
            href="#celebration"
            className="hover:text-rose-800 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Celebration
          </a>
          <a
            href="#cake"
            className="hover:text-rose-800 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            The Cake
          </a>
          <a
            href="#letter"
            className="hover:text-rose-800 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Anjum&apos;s Letter
          </a>
          <a
            href="#wishes"
            className="hover:text-rose-800 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Wishes
          </a>
        </nav>

        {/* Zone 3: Mobile-Optimized Touch Controls (>= 44px touch targets) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={toggleMusic}
            aria-label={isAudioPlaying ? 'Mute melody' : 'Play melody'}
            className="w-10 h-10 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full text-rose-700 hover:bg-rose-100/70 active:bg-rose-200/70 transition-colors border border-rose-200/80 flex items-center justify-center gap-1.5 text-xs font-medium cursor-pointer"
            title={isAudioPlaying ? 'Pause Melody' : 'Play Ambient Music Box'}
          >
            {isAudioPlaying ? (
              <>
                <Volume2 className="w-4 h-4 text-rose-500 animate-pulse" />
                <span className="hidden sm:inline text-xs text-rose-600">Music On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-rose-400" />
                <span className="hidden sm:inline text-xs text-rose-500">Music</span>
              </>
            )}
          </button>

          <button
            onClick={onReplayOpening}
            className="min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 active:bg-rose-200 border border-rose-200 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span className="hidden sm:inline">Open Gift Again</span>
            <span className="sm:hidden">Gift</span>
          </button>
        </div>
      </div>
    </header>
  );
};
