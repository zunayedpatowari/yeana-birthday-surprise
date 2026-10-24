import React, { useState } from 'react';
import { Mail, MailOpen, Copy, Check, Sparkles } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface EnvelopeLetterProps {
  letter: {
    greeting: string;
    body: string[];
    closing: string;
    signOff: string;
  };
}

export const EnvelopeLetterSection: React.FC<EnvelopeLetterProps> = ({ letter }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      sounds.playLetterUnfold();
      setIsOpen(true);
    }
  };

  const handleCopyLetter = () => {
    const fullText = `${letter.greeting}\n\n${letter.body.join('\n\n')}\n\n${letter.closing}\n${letter.signOff}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="letter" className="py-14 sm:py-24 bg-[#FFF7F9] relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-rose-500 font-sans-magic font-medium mb-2 tracking-wide uppercase">
            <span>A Personal Letter</span>
            <span aria-hidden="true">&middot;</span>
            <span>From Anjum Zinat</span>
          </div>

          <h2 className="font-serif-magic text-2xl sm:text-4xl md:text-5xl font-normal text-rose-950 mb-2 text-balance px-2">
            A Letter for Yeana
          </h2>

          <p className="text-rose-900/70 text-xs sm:text-base font-sans-magic leading-relaxed px-3">
            Sealed with love and quiet gratitude. Tap the wax seal to unfold.
          </p>
        </div>

        {/* Envelope Container */}
        <div className="max-w-xl mx-auto flex flex-col items-center relative">
          {!isOpen ? (
            /* Closed Blush Pink Envelope Card (Mobile Touch Sized) */
            <div
              onClick={handleOpenEnvelope}
              onTouchStart={handleOpenEnvelope}
              className="group relative w-full aspect-[1.5/1] sm:aspect-[1.55/1] bg-[#FFF0F4] rounded-2xl shadow-lg border border-rose-200/90 flex flex-col justify-between p-5 sm:p-8 text-center cursor-pointer transform hover:-translate-y-1 active:scale-98 transition-all duration-300 touch-manipulation select-none"
            >
              {/* Envelope Flap Lines */}
              <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full border-t-[100px] sm:border-t-[130px] border-t-rose-100/90 border-r-[200px] sm:border-r-[260px] border-r-transparent border-l-[200px] sm:border-l-[260px] border-l-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-full border-b-[90px] sm:border-b-[120px] border-b-rose-200/40 border-r-[200px] sm:border-r-[260px] border-r-transparent border-l-[200px] sm:border-l-[260px] border-l-transparent" />
              </div>

              {/* Envelope Address */}
              <div className="relative z-10 pt-1 sm:pt-2">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-rose-800/60 font-sans-magic font-medium">
                  Birthday Keepsake
                </span>
                <p className="font-serif-magic text-xl sm:text-3xl text-rose-950 italic mt-1 sm:mt-2 font-medium">
                  To: Tasnim Hasan Yeana 🎀
                </p>
              </div>

              {/* Wax Seal (Large 48-56px touch target) */}
              <div className="relative z-20 flex flex-col items-center my-auto">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-rose-700 via-rose-600 to-pink-500 shadow-md flex items-center justify-center text-white border-2 border-rose-200 transform group-hover:scale-105 active:scale-95 transition-transform duration-200">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-rose-100" />
                </div>
                <span className="mt-2 text-xs font-sans-magic font-medium text-rose-700 group-hover:underline">
                  Tap to Unfold
                </span>
              </div>

              <div className="relative z-10 text-[11px] sm:text-xs text-rose-800/70 font-sans-magic pb-1">
                From: Anjum Zinat ♡
              </div>
            </div>
          ) : (
            /* Opened Letter Presentation (Responsive Mobile View) */
            <div className="w-full bg-[#FFFDFB] rounded-2xl shadow-xl border border-rose-200/80 p-5 sm:p-10 relative animate-fade-in transition-all">
              {/* Top Header */}
              <div className="flex items-center justify-between border-b border-rose-100 pb-3 sm:pb-4 mb-5 sm:mb-6">
                <div className="flex items-center gap-1.5 text-xs text-rose-800/70 font-sans-magic">
                  <MailOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-500" />
                  <span>A Birthday Letter for Yeana</span>
                </div>

                <button
                  onClick={handleCopyLetter}
                  className="min-h-[36px] px-2.5 py-1 text-xs text-rose-700 hover:text-rose-900 active:bg-rose-100 rounded-md hover:bg-rose-50 transition-colors flex items-center gap-1 font-sans-magic cursor-pointer"
                  title="Copy letter text"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Letter</span>
                    </>
                  )}
                </button>
              </div>

              {/* Exact Letter Content */}
              <div className="space-y-4 sm:space-y-6">
                {/* Salutation */}
                <div className="font-serif-magic text-2xl sm:text-3xl text-rose-950 italic font-semibold">
                  {letter.greeting}
                </div>

                {/* Paragraphs with Caveat Handwriting Touch & Mobile-Friendly Font Scale */}
                <div className="space-y-3 sm:space-y-4">
                  {letter.body.map((paragraph, index) => (
                    <p
                      key={index}
                      className="font-handwriting text-xl sm:text-2xl leading-[1.65] text-rose-950"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Sign-off */}
                <div className="pt-4 sm:pt-6 border-t border-rose-100">
                  <p className="font-handwriting text-xl sm:text-2xl text-rose-800/80">
                    {letter.closing}
                  </p>
                  <p className="font-handwriting text-2xl sm:text-3xl font-semibold text-rose-700 mt-1">
                    {letter.signOff}
                  </p>
                </div>
              </div>

              {/* Close Action */}
              <div className="mt-6 sm:mt-8 pt-3 sm:pt-4 border-t border-rose-100 flex justify-center">
                <button
                  onClick={() => setIsOpen(false)}
                  className="min-h-[40px] px-4 py-1.5 text-xs text-rose-800/70 hover:text-rose-950 font-sans-magic flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Fold back into envelope</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
