import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { RansomLetter } from './RansomLetter.tsx';

interface BirthdayRevealProps {
  onScrollToTimeline: () => void;
}

export const BirthdayReveal: React.FC<BirthdayRevealProps> = ({ onScrollToTimeline }) => {
  useEffect(() => {
    // Trigger festive vintage confetti burst
    const timer = setTimeout(() => {
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#A83C47', '#E9DFC9', '#C93B6D', '#E6B847', '#F4EFE2'],
          shapes: ['circle', 'square'],
          ticks: 200,
          gravity: 0.8,
          scalar: 0.9,
        });
      } catch {
        // ignore
      }
    }, 1100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-between py-12 px-4 overflow-hidden">
      {/* Dark Burgundy textured background */}
      <div className="absolute inset-0 burgundy-texture-bg opacity-95" />
      <div className="absolute inset-0 bg-radial from-[#43070D]/40 via-transparent to-[#2B0509]/80 pointer-events-none" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Floating decorative scrapbook stars & bows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating red bow top left */}
        <motion.div
          className="absolute top-10 left-6 sm:left-16 text-2xl opacity-75 select-none"
          animate={{ y: [0, -8, 0], rotate: [-4, 2, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          🎀
        </motion.div>
        {/* Floating disco ball top right (matching reference 5edd8054) */}
        <motion.div
          className="absolute top-12 right-6 sm:right-20 flex flex-col items-center"
          animate={{ y: [0, -6, 0], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-slate-400 via-slate-100 to-slate-300 shadow-[0_8px_16px_rgba(0,0,0,0.5)] border border-slate-300 relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:4px_4px]" />
            <span className="font-pixel text-[8px] text-slate-800 tracking-tighter">✨</span>
          </div>
          <span className="text-[10px] text-[#E9DFC9]/60 font-typewriter mt-1">disco star</span>
        </motion.div>

        {/* Vintage chrome star sticker */}
        <motion.div
          className="absolute bottom-28 left-6 sm:left-14 select-none opacity-80"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 via-slate-400 to-slate-600 flex items-center justify-center shadow-lg text-white text-xs">
            ★
          </div>
        </motion.div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-2xl w-full flex flex-col items-center text-center my-auto">
        {/* Cutout Heading 1: "HAPPY BIRTHDAY" */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="flex items-center gap-0.5 sm:gap-1">
            <RansomLetter char="H" customStyle={{ bg: 'bg-[#98342C]', color: 'text-[#48C6B3]', fontClass: 'font-cutout-fat', rotation: -3 }} />
            <RansomLetter char="A" customStyle={{ bg: 'bg-[#F2E8D5]', color: 'text-[#205565]', fontClass: 'font-serif-display', rotation: 2 }} />
            <RansomLetter char="P" customStyle={{ bg: 'bg-[#D34E36]', color: 'text-[#FBF7EE]', fontClass: 'font-cutout-fat', rotation: -4 }} />
            <RansomLetter char="P" customStyle={{ bg: 'bg-[#F4D9D0]', color: 'text-[#1E4D58]', fontClass: 'font-cutout-bold', rotation: 3 }} />
            <RansomLetter char="Y" customStyle={{ bg: 'bg-[#E6B847]', color: 'text-[#C93B6D]', fontClass: 'font-cutout-fat', rotation: 4 }} />
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1 ml-2 sm:ml-4">
            <RansomLetter char="B" customStyle={{ bg: 'bg-[#F0C5BA]', color: 'text-[#96374D]', fontClass: 'font-cutout-fat', rotation: -2 }} />
            <RansomLetter char="I" customStyle={{ bg: 'bg-[#F6EFE2]', color: 'text-[#C72C61]', fontClass: 'font-cutout-bold', rotation: 2 }} />
            <RansomLetter char="R" customStyle={{ bg: 'bg-[#297B7A]', color: 'text-[#B84E34]', fontClass: 'font-cutout-fat', rotation: -3 }} />
            <RansomLetter char="T" customStyle={{ bg: 'bg-[#EFE8D6]', color: 'text-[#8C2337]', fontClass: 'font-cutout-fat', rotation: 3 }} />
            <RansomLetter char="H" customStyle={{ bg: 'bg-[#1C3B43]', color: 'text-[#F5EEDC]', fontClass: 'font-cutout-bold', rotation: -2 }} />
            <RansomLetter char="D" customStyle={{ bg: 'bg-[#2E5568]', color: 'text-[#EAB308]', fontClass: 'font-cutout-bold', rotation: 2 }} />
            <RansomLetter char="A" customStyle={{ bg: 'bg-[#528982]', color: 'text-[#1B3636]', fontClass: 'font-note', rotation: -3 }} />
            <RansomLetter char="Y" customStyle={{ bg: 'bg-[#F3EADA]', color: 'text-[#4B5E28]', fontClass: 'font-serif-display', rotation: 3 }} />
          </div>
        </motion.div>

        {/* Centerpiece: Hand-Drawn Birthday Cake with Party Bows & Friend with Lantern */}
        <motion.div
          className="relative my-4 w-full max-w-sm sm:max-w-md mx-auto"
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          {/* Polaroid / Scrapbook Frame with Torn Paper Edge */}
          <div className="relative bg-[#F4EFE2] p-3 sm:p-4 rounded-sm shadow-[0_12px_36px_rgba(10,1,2,0.7)] border border-[#C5B79C] rotate-[-0.8deg] transition-transform duration-300 hover:rotate-0">
            {/* Washi tape at top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 washi-tape border border-black/10 rotate-1 shadow-sm" />

            {/* The Reference Composition Image */}
            <div className="relative overflow-hidden bg-[#FAF6EE] border border-[#DDD0BC] rounded-sm">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-11-03_at_12.02.58_PM_fe5e4dd7.jpeg"
                alt="Vintage birthday celebration cake with candles, ribbons and party decorations"
                className="w-full h-auto max-h-[340px] sm:max-h-[380px] object-contain mx-auto"
              />

              {/* Gentle animated candle flame glow effect */}
              <div className="absolute inset-0 pointer-events-none">
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-8 w-24 h-24 bg-amber-400/15 rounded-full blur-xl"
                  animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.95, 1.1, 0.95] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </div>

            {/* Handwritten Polaroid Caption */}
            <div className="pt-2 text-center">
              <p className="font-handwriting text-lg sm:text-xl text-[#3A141A] tracking-wider font-semibold">
                to the sweetest soul on her special day ♡
              </p>
            </div>
          </div>
        </motion.div>

        {/* Cutout Heading 2: "MY JIGAR DA TUKDA" */}
        {/* Exact same visual style as uploaded reference "my jigar ka tukda" */}
        <motion.div
          className="mt-6 flex flex-col items-center justify-center gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          {/* Row 1: "my" */}
          <div className="flex items-center gap-1">
            <RansomLetter char="m" customStyle={{ bg: 'bg-[#ECE5D3]', color: 'text-[#3E1B1E]', fontClass: 'font-typewriter', rotation: -2, sizeClass: 'text-xl sm:text-2xl' }} />
            <RansomLetter char="y" customStyle={{ bg: 'bg-[#C62828]', color: 'text-[#FFFFFF]', fontClass: 'font-cutout-bold', rotation: 3, sizeClass: 'text-xl sm:text-2xl' }} />
          </div>

          {/* Row 2: "J I G A R" */}
          <div className="flex items-center gap-1 sm:gap-2">
            <RansomLetter char="J" customStyle={{ bg: 'bg-[#F7EFE1]', color: 'text-[#E64A38]', fontClass: 'font-cutout-fat', rotation: -4, sizeClass: 'text-3xl sm:text-4xl' }} />
            <RansomLetter char="I" customStyle={{ bg: 'bg-[#C2C9D1]', color: 'text-[#1A1A1A]', fontClass: 'font-typewriter', rotation: 3, sizeClass: 'text-2xl sm:text-3xl' }} />
            <RansomLetter char="G" customStyle={{ bg: 'bg-[#FAF3E0]', color: 'text-[#E23B86]', fontClass: 'font-cutout-bold', rotation: -2, sizeClass: 'text-2xl sm:text-3xl' }} />
            <RansomLetter char="A" customStyle={{ bg: 'bg-[#FDFBEA]', color: 'text-[#0F0F0F]', fontClass: 'font-serif-display', rotation: 3, sizeClass: 'text-2xl sm:text-3xl' }} />
            <RansomLetter char="R" customStyle={{ bg: 'bg-[#8A9BA8]', color: 'text-[#202930]', fontClass: 'font-cutout-bold', rotation: -3, sizeClass: 'text-2xl sm:text-3xl' }} />
          </div>

          {/* Row 3: "da" (matching newspaper paper cutout) */}
          <div className="flex items-center gap-1">
            <RansomLetter char="d" customStyle={{ bg: 'bg-[#D3D0C6]', color: 'text-[#1C1C1C]', fontClass: 'font-typewriter', rotation: -2, sizeClass: 'text-xl sm:text-2xl' }} />
            <RansomLetter char="a" customStyle={{ bg: 'bg-[#A8282B]', color: 'text-[#FFF8EE]', fontClass: 'font-cutout-fat', rotation: 3, sizeClass: 'text-xl sm:text-2xl' }} />
          </div>

          {/* Row 4: "T U K D A" */}
          <div className="flex items-center gap-1 sm:gap-2">
            <RansomLetter char="T" customStyle={{ bg: 'bg-[#E2CD9A]', color: 'text-[#E15372]', fontClass: 'font-cutout-bold', rotation: -3, sizeClass: 'text-2xl sm:text-3xl' }} />
            <RansomLetter char="U" customStyle={{ bg: 'bg-[#ECDDC5]', color: 'text-[#B22222]', fontClass: 'font-serif-display', rotation: 3, sizeClass: 'text-2xl sm:text-3xl' }} />
            <RansomLetter char="K" customStyle={{ bg: 'bg-[#B91C1C]', color: 'text-[#FFF8F0]', fontClass: 'font-cutout-bold', rotation: -3, sizeClass: 'text-2xl sm:text-3xl' }} />
            <RansomLetter char="D" customStyle={{ bg: 'bg-[#C2C9D1]', color: 'text-[#1A1A1A]', fontClass: 'font-serif-display', rotation: 2, sizeClass: 'text-2xl sm:text-3xl' }} />
            <RansomLetter char="A" customStyle={{ bg: 'bg-[#E3963E]', color: 'text-[#1D1D1D]', fontClass: 'font-cutout-bold', rotation: 3, sizeClass: 'text-2xl sm:text-3xl' }} />
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Button */}
      <motion.div
        className="relative z-10 pt-8 pb-4 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <button
          onClick={onScrollToTimeline}
          className="group inline-flex items-center gap-2 font-pixel text-[11px] sm:text-xs text-[#E9DFC9] bg-[#2B0509]/80 hover:bg-[#A83C47] border border-[#E9DFC9]/40 hover:border-[#E9DFC9] px-4 py-2.5 rounded-sm transition-all duration-200 shadow-md cursor-pointer tracking-wider"
        >
          <span>SCROLL FOR OUR LITTLE STORY</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ↓
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
};
