import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { rashiLetter, myLetter } from '../data/scrapbookData.ts';
import { soundFx } from '../utils/audio.ts';

interface LettersSectionProps {
  onScrollToGoodbye: () => void;
}

export const LettersSection: React.FC<LettersSectionProps> = ({ onScrollToGoodbye }) => {
  const [selectedLetter, setSelectedLetter] = useState<'rashi' | 'me' | null>(null);
  const [rashiText, setRashiText] = useState<string>(rashiLetter);
  const [myText, setMyText] = useState<string>(myLetter);
  const [isEditingInUI, setIsEditingInUI] = useState<boolean>(false);

  const handleOpenLetter = (who: 'rashi' | 'me') => {
    soundFx.playOpenLetter();
    setSelectedLetter(who);
    setIsEditingInUI(false);
  };

  const handleBack = () => {
    soundFx.playOpenLetter();
    setSelectedLetter(null);
    setIsEditingInUI(false);
  };

  const activeLetterText = selectedLetter === 'rashi' ? rashiText : myText;
  const activeLetterTitle = selectedLetter === 'rashi' ? 'A LETTER FROM RASHI ♡' : 'A LETTER FROM ME ♡';

  return (
    <section id="letters-section" className="relative min-h-screen w-full py-20 px-4 overflow-hidden">
      {/* Dark Burgundy textured background */}
      <div className="absolute inset-0 burgundy-texture-bg opacity-95" />
      <div className="absolute inset-0 bg-[#2B0509]/60 pointer-events-none" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Floating stars & ribbon bows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-10 text-2xl select-none opacity-60">🎀</div>
        <div className="absolute top-24 right-12 text-2xl select-none opacity-60">✨</div>
        <div className="absolute bottom-20 left-16 text-xl select-none opacity-50">★</div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#E9DFC9]/40" />
            <span className="font-pixel text-[10px] text-[#A83C47] tracking-widest uppercase bg-[#E9DFC9] px-2 py-0.5 rounded-sm">
              HANDWRITTEN ARCHIVE
            </span>
            <span className="w-8 h-[1px] bg-[#E9DFC9]/40" />
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#F4EFE2] font-bold tracking-tight mb-3">
            The Letters
          </h2>
          <p className="font-handwriting text-xl sm:text-2xl text-[#E9DFC9]/85 max-w-md mx-auto">
            words sealed in wax, written with all the love in our hearts
          </p>
        </div>

        {/* View Switch: Choices vs Opened Letter */}
        <AnimatePresence mode="wait">
          {selectedLetter === null ? (
            /* The Two Clickable Letter Cards */
            <motion.div
              key="letter-selection"
              className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl px-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
            >
              {/* CARD ONE: Rashi's Letter */}
              <motion.div
                className="group relative cursor-pointer select-none"
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOpenLetter('rashi')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenLetter('rashi');
                  }
                }}
              >
                {/* Background card with cream paper & burgundy wax seal */}
                <div className="relative bg-[#F4EFE2] text-[#2B0509] p-6 sm:p-8 rounded-sm shadow-[0_12px_32px_rgba(10,1,3,0.7)] border-2 border-[#D8CABE] flex flex-col items-center text-center transition-all group-hover:border-[#A83C47]">
                  {/* Wax Seal at Top */}
                  <div className="w-14 h-14 -mt-3 mb-4 rounded-full bg-[#73131F] border-2 border-[#962534] shadow-[0_4px_10px_rgba(0,0,0,0.4)] flex items-center justify-center text-white text-xl">
                    ❤️
                  </div>

                  <span className="font-pixel text-[9px] text-[#A83C47] tracking-widest uppercase mb-1">
                    LETTER 01
                  </span>

                  <h3 className="font-serif-display text-2xl font-bold text-[#2B0509] mb-3">
                    A LETTER FROM RASHI ♡
                  </h3>

                  <p className="font-handwriting text-lg text-[#5D4438] mb-6">
                    "heylooii prettyyy... keep me forever, my rasmalai❤️"
                  </p>

                  <div className="font-pixel text-[10px] text-[#F4EFE2] bg-[#A83C47] group-hover:bg-[#8e2e38] px-4 py-2 rounded-sm shadow-sm transition-colors tracking-wider">
                    BREAK SEAL & READ ♡
                  </div>
                </div>
              </motion.div>

              {/* CARD TWO: My Letter */}
              <motion.div
                className="group relative cursor-pointer select-none"
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOpenLetter('me')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenLetter('me');
                  }
                }}
              >
                <div className="relative bg-[#F4EFE2] text-[#2B0509] p-6 sm:p-8 rounded-sm shadow-[0_12px_32px_rgba(10,1,3,0.7)] border-2 border-[#D8CABE] flex flex-col items-center text-center transition-all group-hover:border-[#A83C47]">
                  {/* Wax Seal at Top */}
                  <div className="w-14 h-14 -mt-3 mb-4 rounded-full bg-[#73131F] border-2 border-[#962534] shadow-[0_4px_10px_rgba(0,0,0,0.4)] flex items-center justify-center text-white text-xl">
                    💌
                  </div>

                  <span className="font-pixel text-[9px] text-[#A83C47] tracking-widest uppercase mb-1">
                    LETTER 02
                  </span>

                  <h3 className="font-serif-display text-2xl font-bold text-[#2B0509] mb-3">
                    A LETTER FROM ME ♡
                  </h3>

                  <p className="font-handwriting text-lg text-[#5D4438] mb-6">
                    "dear babu, its been 3 years since we met, almost hehe..."
                  </p>

                  <div className="font-pixel text-[10px] text-[#F4EFE2] bg-[#A83C47] group-hover:bg-[#8e2e38] px-4 py-2 rounded-sm shadow-sm transition-colors tracking-wider">
                    BREAK SEAL & READ ♡
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            /* The Opened Letter on Cream Torn-Paper Template (Reference: 26a9f06b) */
            <motion.div
              key="opened-letter-view"
              className="relative w-full max-w-2xl px-2 sm:px-4"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              {/* Back button */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={handleBack}
                  className="font-pixel text-[10px] text-[#E9DFC9] bg-[#2B0509]/80 hover:bg-[#A83C47] border border-[#E9DFC9]/40 px-3 py-1.5 rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <span>← BACK TO LETTERS</span>
                </button>

                <button
                  onClick={() => setIsEditingInUI(!isEditingInUI)}
                  className="font-pixel text-[9px] text-[#E9DFC9]/80 hover:text-white underline cursor-pointer"
                >
                  {isEditingInUI ? 'VIEW LETTER' : '✎ EDIT THIS LETTER'}
                </button>
              </div>

              {/* The Torn Paper Letter Container */}
              <div className="relative bg-[#F7F2E4] text-[#2B0509] p-6 sm:p-10 md:p-12 rounded-sm shadow-[0_16px_40px_rgba(10,1,3,0.85)] border border-[#DACBB5]">
                {/* Visual torn edges aesthetic */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-20 bg-repeat"
                  style={{
                    backgroundImage: `radial-gradient(#3a151b 0.75px, transparent 0.75px)`,
                    backgroundSize: '8px 8px',
                  }}
                />

                {/* Burgundy Heart Wax Seal at the top (exact match to reference) */}
                <div className="relative flex justify-center -mt-10 sm:-mt-14 mb-6">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                    {/* Dark burgundy wax seal */}
                    <div
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#65101A] border-3 border-[#871A27] shadow-[0_6px_14px_rgba(0,0,0,0.5)] flex items-center justify-center text-white"
                      style={{
                        clipPath: 'polygon(50% 0%, 80% 10%, 100% 35%, 85% 70%, 50% 100%, 15% 70%, 0% 35%, 20% 10%)',
                      }}
                    >
                      <span className="text-xl sm:text-2xl drop-shadow-sm">❤️</span>
                    </div>
                  </div>
                </div>

                {/* Letter Header */}
                <div className="text-center pb-4 mb-6 border-b border-[#DACBB5]/80">
                  <span className="font-pixel text-[9px] text-[#A83C47] tracking-widest uppercase">
                    CONFIDENTIAL & HEARTFELT
                  </span>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#2B0509] mt-1">
                    {activeLetterTitle}
                  </h3>
                </div>

                {/* Letter Content Area: Supports long text without breaking or clipping */}
                {isEditingInUI ? (
                  <div className="space-y-3">
                    <label className="block font-typewriter text-xs text-[#5D4438] font-bold">
                      Edit text in preview (also editable in `src/data/scrapbookData.ts`):
                    </label>
                    <textarea
                      rows={12}
                      value={selectedLetter === 'rashi' ? rashiText : myText}
                      onChange={(e) => {
                        if (selectedLetter === 'rashi') {
                          setRashiText(e.target.value);
                        } else {
                          setMyText(e.target.value);
                        }
                      }}
                      className="w-full p-4 bg-[#FFFDF9] border border-[#C5B79C] rounded-sm font-typewriter text-xs sm:text-sm text-[#2B0509] leading-relaxed focus:outline-[#A83C47]"
                    />
                    <div className="flex justify-end">
                      <button
                        onClick={() => setIsEditingInUI(false)}
                        className="font-pixel text-[10px] bg-[#A83C47] text-white px-4 py-2 rounded-sm cursor-pointer shadow-sm"
                      >
                        DONE EDITING
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                    <div className="font-handwriting text-xl sm:text-2xl text-[#2B0E14] leading-relaxed whitespace-pre-line tracking-wide">
                      {activeLetterText}
                    </div>
                  </div>
                )}

                {/* Letter Footer */}
                <div className="mt-8 pt-4 border-t border-[#DACBB5]/80 flex items-center justify-between text-xs">
                  <span className="font-handwriting text-lg text-[#852C37]">
                    forever wrapped in warmth ♡
                  </span>
                  <span className="font-pixel text-[8px] text-[#7A4527]">
                    SCRAPBOOK ARCHIVE
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll to Goodbye */}
        <div className="relative z-10 pt-16 text-center">
          <button
            onClick={onScrollToGoodbye}
            className="group inline-flex items-center gap-2 font-pixel text-[11px] sm:text-xs text-[#E9DFC9] bg-[#2B0509]/80 hover:bg-[#A83C47] border border-[#E9DFC9]/40 hover:border-[#E9DFC9] px-4 py-2.5 rounded-sm transition-all duration-200 shadow-md cursor-pointer tracking-wider"
          >
            <span>A FINAL LITTLE NOTE ♡</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ↓
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
};
