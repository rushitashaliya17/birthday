import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundFx } from '../utils/audio.ts';

interface PixelEnvelopeProps {
  onOpen: () => void;
}

export const PixelEnvelope: React.FC<PixelEnvelopeProps> = ({ onOpen }) => {
  const [openingState, setOpeningState] = useState<'idle' | 'shaking' | 'open' | 'transitioning'>('idle');
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleOpenClick = () => {
    if (openingState !== 'idle') return;

    soundFx.playOpenLetter();
    soundFx.startBgMusic();
    setOpeningState('shaking');

    // Spawn tiny pixel hearts
    const hearts = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      x: (i - 2.5) * 24,
      y: -20 - Math.random() * 30,
    }));
    setFloatingHearts(hearts);

    // After slight shake, open envelope
    setTimeout(() => {
      setOpeningState('open');
      soundFx.playCelebrationChime();
    }, 450);

    // After letter rises, transition to Birthday Reveal
    setTimeout(() => {
      setOpeningState('transitioning');
    }, 1700);

    setTimeout(() => {
      onOpen();
    }, 2200);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 py-8 select-none">
      {/* Background with dark burgundy paper texture and film grain */}
      <div className="absolute inset-0 burgundy-texture-bg opacity-95" />
      <div className="absolute inset-0 bg-[#2B0509]/70" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Floating retro pixel stars and ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { top: '12%', left: '15%', size: 'w-2 h-2', delay: 0 },
          { top: '22%', right: '18%', size: 'w-1.5 h-1.5', delay: 1.2 },
          { top: '68%', left: '10%', size: 'w-2 h-2', delay: 0.8 },
          { top: '78%', right: '14%', size: 'w-1.5 h-1.5', delay: 2.0 },
          { top: '40%', left: '8%', size: 'w-1 h-1', delay: 1.5 },
          { top: '85%', left: '45%', size: 'w-2 h-2', delay: 0.5 },
          { top: '15%', right: '35%', size: 'w-1 h-1', delay: 1.8 },
        ].map((star, idx) => (
          <motion.div
            key={idx}
            className={`absolute ${star.size} bg-[#E9DFC9] opacity-70`}
            style={{
              top: star.top,
              left: star.left,
              right: star.right,
              clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
            }}
            animate={{
              opacity: [0.3, 0.9, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: star.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center max-w-lg w-full text-center"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Mysterious intro text */}
        <motion.p
          className="font-pixel text-[11px] sm:text-xs text-[#E9DFC9] tracking-wider mb-8 uppercase text-shadow-sm px-4"
          animate={{ opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          you have a little something waiting for you...
        </motion.p>

        {/* Centerpiece: Pixel-Art Envelope */}
        <div
          className="relative cursor-pointer group focus:outline-none"
          onClick={handleOpenClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenClick();
            }
          }}
          aria-label="Open birthday letter"
        >
          {/* Subtle warm glow around envelope on hover */}
          <div className="absolute -inset-4 bg-[#A83C47]/20 rounded-2xl blur-xl group-hover:bg-[#A83C47]/35 transition-all duration-300" />

          {/* Shaking & Interactive Envelope Container */}
          <motion.div
            className="relative w-64 sm:w-80 md:w-96 aspect-[4/3] flex items-center justify-center"
            animate={
              openingState === 'shaking'
                ? {
                    x: [-4, 4, -4, 4, -2, 2, 0],
                    rotate: [-1.5, 1.5, -1.5, 1.5, 0],
                  }
                : openingState === 'idle'
                ? {
                    y: [0, -6, 0],
                  }
                : {}
            }
            transition={
              openingState === 'shaking'
                ? { duration: 0.45, ease: 'easeInOut' }
                : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {/* The Envelope Graphic */}
            <AnimatePresence mode="wait">
              {openingState === 'idle' || openingState === 'shaking' ? (
                <motion.div
                  key="closed-envelope"
                  className="relative w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                >
                  <img
                    src="/assets/aistudio/___2__76d3d87b.jpeg"
                    alt="Vintage pixel art envelope sealed"
                    className="w-full h-full object-contain filter contrast-105 pixelated"
                    style={{ imageRendering: 'pixelated' }}
                  />
                  {/* Subtle pixel heart seal pulsing on envelope flap */}
                  <div className="absolute inset-0 flex items-center justify-center pt-2 pointer-events-none">
                    <motion.div
                      className="w-4 h-4 bg-[#A83C47] shadow-sm"
                      style={{
                        clipPath: 'polygon(50% 15%, 80% 0%, 100% 25%, 100% 60%, 50% 100%, 0% 60%, 0% 25%, 20% 0%)',
                      }}
                      animate={{ scale: [1, 1.25, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="open-envelope"
                  className="relative w-full h-full drop-shadow-[0_16px_32px_rgba(0,0,0,0.7)]"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1.02 }}
                  transition={{ duration: 0.35 }}
                >
                  <img
                    src="/assets/aistudio/___4__e918fc50.jpeg"
                    alt="Vintage pixel art envelope opened with birthday note emerging"
                    className="w-full h-full object-contain filter contrast-105 pixelated"
                    style={{ imageRendering: 'pixelated' }}
                  />

                  {/* Rising glowing letter animation */}
                  <motion.div
                    className="absolute -top-6 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center"
                    initial={{ y: 25, opacity: 0, scale: 0.7 }}
                    animate={{ y: -20, opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                  >
                    <div className="bg-[#FFF8EE] text-[#A83C47] font-pixel text-[9px] px-2 py-1 border border-black shadow-lg">
                      HAPPY BIRTHDAY ♡
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Emerging Floating Pixel Hearts */}
            {floatingHearts.map((heart) => (
              <motion.div
                key={heart.id}
                className="absolute w-4 h-4 bg-[#C93B6D] z-30 pointer-events-none"
                style={{
                  clipPath: 'polygon(50% 15%, 80% 0%, 100% 25%, 100% 60%, 50% 100%, 0% 60%, 0% 25%, 20% 0%)',
                }}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                animate={{
                  opacity: 0,
                  x: heart.x,
                  y: heart.y - 70,
                  scale: 1.3,
                }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            ))}
          </motion.div>

          {/* OPEN ME button text */}
          <motion.div
            className="mt-6 inline-block"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="font-pixel text-xs sm:text-sm text-[#F4EFE2] bg-[#A83C47] hover:bg-[#bd3846] px-5 py-2.5 rounded-sm border-2 border-[#1A0305] shadow-[4px_4px_0px_#1A0305] transition-colors cursor-pointer tracking-wider">
              {openingState === 'idle'
                ? 'OPEN ME ♡'
                : openingState === 'shaking'
                ? 'OPENING...'
                : 'HERE IT COMES! ♡'}
            </div>
          </motion.div>
        </div>

        {/* Nostalgic vintage footnote */}
        <p className="mt-8 font-handwriting text-lg text-[#E9DFC9]/70 italic tracking-wide">
          tap the envelope to peek inside your birthday letter
        </p>
      </motion.div>

      {/* Screen transition overlay */}
      <AnimatePresence>
        {openingState === 'transitioning' && (
          <motion.div
            className="fixed inset-0 bg-[#2B0509] z-50 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
