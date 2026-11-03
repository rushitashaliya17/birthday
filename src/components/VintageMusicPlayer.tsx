import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { soundFx } from '../utils/audio.ts';

export const VintageMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(soundFx.isBgMusicPlaying);
  const [isMuted, setIsMuted] = useState<boolean>(soundFx.isMuted);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  useEffect(() => {
    // Subscribe to player state changes
    const unsubscribe = soundFx.subscribe((playing) => {
      setIsPlaying(playing);
    });

    // Attempt to start playing on first user click anywhere if not yet started
    const handleFirstGesture = () => {
      if (!soundFx.isBgMusicPlaying) {
        soundFx.startBgMusic();
      }
    };

    window.addEventListener('click', handleFirstGesture, { once: true });
    window.addEventListener('touchstart', handleFirstGesture, { once: true });

    return () => {
      unsubscribe();
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
    };
  }, []);

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundFx.toggleBgMusic();
    setIsPlaying(!isPlaying);
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 select-none">
      <motion.div
        className="flex items-center gap-2 bg-[#1C0407]/90 hover:bg-[#2B0509] border border-[#E9DFC9]/40 p-2 sm:px-3 sm:py-2 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {/* Spinning Vinyl Record */}
        <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#111] border border-amber-900/60 flex items-center justify-center shadow-inner shrink-0 overflow-hidden">
          {/* Vinyl grooves */}
          <motion.div
            className="w-full h-full rounded-full flex items-center justify-center"
            style={{
              backgroundImage: 'radial-gradient(circle, #222 30%, #0d0d0d 31%, #1a1a1a 45%, #0a0a0a 46%, #1a1a1a 60%, #0d0d0d 61%)',
            }}
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={
              isPlaying
                ? { repeat: Infinity, duration: 3.5, ease: 'linear' }
                : { duration: 0.3 }
            }
          >
            {/* Vinyl Center Label (Burgundy with star) */}
            <div className="w-3.5 h-3.5 rounded-full bg-[#7A1D28] border border-amber-200/50 flex items-center justify-center text-[7px] text-white">
              ★
            </div>
          </motion.div>
        </div>

        {/* Track Info & Controls */}
        <div className="flex flex-col text-left pr-1 max-w-[140px] sm:max-w-[190px]">
          <div className="flex items-center gap-1.5">
            <span className="font-pixel text-[8px] text-[#A83C47] uppercase tracking-wider">
              {isPlaying ? '♪ NOW PLAYING' : '❚❚ PAUSED'}
            </span>
          </div>
          <span className="font-typewriter text-[11px] sm:text-xs text-[#F4EFE2] font-semibold truncate leading-tight">
            Bertha Tillman - Oh My Angel
          </span>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={handleTogglePlay}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#A83C47] hover:bg-[#bd3846] text-white flex items-center justify-center font-pixel text-[9px] shadow-sm transition-colors cursor-pointer shrink-0"
          title={isPlaying ? 'Pause song' : 'Play song'}
          aria-label={isPlaying ? 'Pause song' : 'Play song'}
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>

        {/* Mute button */}
        <button
          onClick={handleToggleMute}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 hover:bg-black/70 text-[#E9DFC9] flex items-center justify-center font-pixel text-[9px] transition-colors cursor-pointer shrink-0"
          title={isMuted ? 'Unmute' : 'Mute'}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </motion.div>
    </div>
  );
};
