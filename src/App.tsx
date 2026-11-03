/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PixelEnvelope } from './components/PixelEnvelope.tsx';
import { BirthdayReveal } from './components/BirthdayReveal.tsx';
import { FriendshipTimeline } from './components/FriendshipTimeline.tsx';
import { PhotoboothGallery } from './components/PhotoboothGallery.tsx';
import { LettersSection } from './components/LettersSection.tsx';
import { FinalGoodbye } from './components/FinalGoodbye.tsx';
import { ScrapbookNav } from './components/ScrapbookNav.tsx';
import { VintageMusicPlayer } from './components/VintageMusicPlayer.tsx';

export default function App() {
  const [stage, setStage] = useState<'envelope' | 'main'>('envelope');

  const handleEnvelopeOpen = () => {
    setStage('main');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setStage('envelope');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#2B0509] text-[#F4EFE2] relative selection:bg-[#A83C47] selection:text-white">
      {/* Global Scrapbook & Audio Controller */}
      <ScrapbookNav
        currentStage={stage}
        onNavigate={scrollToSection}
        onReturnToEnvelope={handleRestart}
      />

      {/* Floating Vintage Music Player: Bertha Tillman - Oh My Angel */}
      <VintageMusicPlayer />

      {stage === 'envelope' ? (
        /* PAGE ONE: THE PIXEL ENVELOPE (Full-Screen Experience) */
        <PixelEnvelope onOpen={handleEnvelopeOpen} />
      ) : (
        /* THE MAIN SCRAPBOOK JOURNEY */
        <div className="relative w-full">
          {/* PAGE TWO: THE BIRTHDAY REVEAL */}
          <div id="reveal-section">
            <BirthdayReveal
              onScrollToTimeline={() => scrollToSection('timeline-section')}
            />
          </div>

          {/* PAGE THREE: OUR FRIENDSHIP TIMELINE */}
          <FriendshipTimeline
            onScrollToPhotobooth={() => scrollToSection('photobooth-section')}
          />

          {/* PAGE FOUR: THE PHOTOBOOTH (EXACTLY 20 PHOTOS) */}
          <PhotoboothGallery
            onScrollToLetters={() => scrollToSection('letters-section')}
          />

          {/* PAGE FIVE: THE LETTERS (RASHI & ME) */}
          <LettersSection
            onScrollToGoodbye={() => scrollToSection('goodbye-section')}
          />

          {/* FINAL PAGE: A LITTLE GOODBYE */}
          <FinalGoodbye onRestart={handleRestart} />
        </div>
      )}
    </div>
  );
}
