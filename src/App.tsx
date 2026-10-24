/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DEFAULT_BIRTHDAY_DATA } from './config/defaultBirthdayData';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';
import { HeroSection } from './components/HeroSection';
import { InteractiveCakeSection } from './components/InteractiveCakeSection';
import { EnvelopeLetterSection } from './components/EnvelopeLetterSection';
import { WishesAndDreamsSection } from './components/WishesAndDreamsSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { Footer } from './components/Footer';

export default function App() {
  const [hasOpenedWelcome, setHasOpenedWelcome] = useState(false);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setHasOpenedWelcome(false);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FFF7F9] text-rose-950 font-sans-magic flex flex-col selection:bg-rose-200 selection:text-rose-900">
      {/* 1. Magical Opening Screen Dedicated to Yeana */}
      {!hasOpenedWelcome && (
        <WelcomeScreen onOpenSurprise={() => setHasOpenedWelcome(true)} />
      )}

      {/* Top Bar Navigation */}
      <Header onReplayOpening={handleReplay} />

      <main className="flex-1">
        {/* 2. Main Birthday Celebration Hero */}
        <HeroSection />

        {/* 3. The Main Birthday Cake with 'Happy Birthday Yeana' and Cake-Cutting Ritual */}
        <InteractiveCakeSection />

        {/* 4. Anjum Zinat's Birthday Letter */}
        <EnvelopeLetterSection letter={DEFAULT_BIRTHDAY_DATA.letter} />

        {/* 5. Birthday Wishes and Dreams */}
        <WishesAndDreamsSection
          recipientName={DEFAULT_BIRTHDAY_DATA.recipientNickname}
          wishes={DEFAULT_BIRTHDAY_DATA.wishes}
        />

        {/* 6. Final Magical Surprise & Pink Fireworks */}
        <FinalSurpriseSection onReplay={handleReplay} />
      </main>

      {/* Footer with Anjum Zinat Signature */}
      <Footer />
    </div>
  );
}
