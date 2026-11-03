import React from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { RansomLetter } from './RansomLetter.tsx';
import { soundFx } from '../utils/audio.ts';

interface FinalGoodbyeProps {
  onRestart: () => void;
}

export const FinalGoodbye: React.FC<FinalGoodbyeProps> = ({ onRestart }) => {
  const handleRestartClick = () => {
    soundFx.playCelebrationChime();
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#A83C47', '#E9DFC9', '#C93B6D'],
      });
    } catch {
      // ignore
    }
    onRestart();
  };

  return (
    <footer id="goodbye-section" className="relative min-h-[85vh] w-full flex flex-col items-center justify-center py-20 px-4 overflow-hidden text-center select-none">
      {/* Dark Burgundy textured background */}
      <div className="absolute inset-0 burgundy-texture-bg opacity-95" />
      <div className="absolute inset-0 bg-[#2B0509]/75 pointer-events-none" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Floating subtle glitter & tiny hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { top: '20%', left: '20%', delay: 0 },
          { top: '35%', right: '22%', delay: 1.2 },
          { top: '65%', left: '18%', delay: 0.6 },
          { top: '75%', right: '25%', delay: 1.8 },
        ].map((pt, i) => (
          <motion.div
            key={i}
            className="absolute text-sm select-none"
            style={{ top: pt.top, left: pt.left, right: pt.right }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [0.9, 1.2, 0.9],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: pt.delay,
              ease: 'easeInOut',
            }}
          >
            {i % 2 === 0 ? '✨' : '♡'}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative z-10 max-w-xl mx-auto flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Small cake / pixel heart centerpiece */}
        <div className="relative mb-6">
          <motion.div
            className="w-16 h-16 sm:w-20 sm:h-20 bg-[#420A12] border-2 border-[#E9DFC9] rounded-full flex items-center justify-center shadow-lg text-2xl sm:text-3xl"
            animate={{ scale: [1, 1.08, 1], rotate: [-2, 2, -2] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            🎂
          </motion.div>
          {/* Sparkles around icon */}
          <div className="absolute -top-1 -right-1 text-xs">✨</div>
          <div className="absolute -bottom-1 -left-1 text-xs">💖</div>
        </div>

        {/* Message 1 */}
        <p className="font-handwriting text-2xl sm:text-3xl md:text-4xl text-[#E9DFC9] leading-relaxed mb-6 font-semibold px-4">
          "and that's just a tiny piece of how much you mean to me..."
        </p>

        {/* Message 2: Cutout style birthday wish */}
        <div className="my-4 flex flex-col items-center justify-center gap-2">
          <p className="font-typewriter text-xs text-[#E9DFC9]/70 tracking-widest uppercase mb-1">
            ALWAYS & FOREVER
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1">
            <RansomLetter char="h" customStyle={{ bg: 'bg-[#98342C]', color: 'text-[#F5EEDC]', fontClass: 'font-cutout-fat', rotation: -2 }} />
            <RansomLetter char="a" customStyle={{ bg: 'bg-[#F2E8D5]', color: 'text-[#205565]', fontClass: 'font-serif-display', rotation: 2 }} />
            <RansomLetter char="p" customStyle={{ bg: 'bg-[#D34E36]', color: 'text-[#FBF7EE]', fontClass: 'font-cutout-fat', rotation: -3 }} />
            <RansomLetter char="p" customStyle={{ bg: 'bg-[#F4D9D0]', color: 'text-[#1E4D58]', fontClass: 'font-cutout-bold', rotation: 2 }} />
            <RansomLetter char="y" customStyle={{ bg: 'bg-[#E6B847]', color: 'text-[#C93B6D]', fontClass: 'font-cutout-fat', rotation: 3 }} />
            <span className="w-2" />
            <RansomLetter char="b" customStyle={{ bg: 'bg-[#F0C5BA]', color: 'text-[#96374D]', fontClass: 'font-cutout-fat', rotation: -2 }} />
            <RansomLetter char="d" customStyle={{ bg: 'bg-[#2E5568]', color: 'text-[#EAB308]', fontClass: 'font-cutout-bold', rotation: 2 }} />
            <RansomLetter char="a" customStyle={{ bg: 'bg-[#528982]', color: 'text-[#1B3636]', fontClass: 'font-note', rotation: -3 }} />
            <RansomLetter char="y" customStyle={{ bg: 'bg-[#F3EADA]', color: 'text-[#4B5E28]', fontClass: 'font-serif-display', rotation: 3 }} />
          </div>

          <h3 className="font-handwriting text-3xl sm:text-4xl text-[#E6B847] mt-3 font-bold tracking-wider">
            my jigar da tukda ♡
          </h3>
        </div>

        {/* Restart Button */}
        <div className="mt-10">
          <motion.button
            onClick={handleRestartClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="font-pixel text-xs sm:text-sm text-[#F4EFE2] bg-[#A83C47] hover:bg-[#bd3846] px-6 py-3 rounded-sm border-2 border-[#1A0305] shadow-[4px_4px_0px_#1A0305] transition-colors cursor-pointer tracking-wider"
          >
            START AGAIN ♡
          </motion.button>
        </div>

        {/* Small sweet footnote */}
        <p className="mt-8 font-mono text-[10px] text-[#E9DFC9]/40 tracking-wider">
          HANDMADE WITH LOVE · FOREVER YOUR FRIEND
        </p>
      </motion.div>
    </footer>
  );
};
