import React, { useState } from 'react';
import { soundFx } from '../utils/audio.ts';

interface ScrapbookNavProps {
  currentStage: 'envelope' | 'main';
  onNavigate: (sectionId: string) => void;
  onReturnToEnvelope: () => void;
}

export const ScrapbookNav: React.FC<ScrapbookNavProps> = ({
  currentStage,
  onNavigate,
  onReturnToEnvelope,
}) => {
  const [isMuted, setIsMuted] = useState(soundFx.isMuted);

  const toggleMute = () => {
    soundFx.isMuted = !soundFx.isMuted;
    setIsMuted(soundFx.isMuted);
    if (!soundFx.isMuted) {
      soundFx.playCameraClick();
    }
  };

  if (currentStage === 'envelope') {
    return (
      <div className="fixed top-4 right-4 z-40">
        <button
          onClick={toggleMute}
          className="font-pixel text-[9px] text-[#E9DFC9] bg-[#2B0509]/80 hover:bg-[#A83C47] border border-[#E9DFC9]/30 px-3 py-1.5 rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
          title="Toggle vintage sound effects"
        >
          <span>{isMuted ? '🔇 SOUND OFF' : '🔊 SOUND ON'}</span>
        </button>
      </div>
    );
  }

  return (
    <header className="fixed top-3 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[92%] sm:w-auto">
      <div className="bg-[#2B0509]/90 backdrop-blur-md border border-[#E9DFC9]/30 px-3 py-1.5 sm:px-4 sm:py-2 rounded-sm shadow-[0_4px_16px_rgba(0,0,0,0.6)] flex items-center justify-between sm:gap-4">
        {/* Brand / Title mark */}
        <button
          onClick={onReturnToEnvelope}
          className="font-handwriting text-lg sm:text-xl text-[#F4EFE2] hover:text-[#E6B847] transition-colors cursor-pointer whitespace-nowrap"
        >
          my jigar da tukda ♡
        </button>

        {/* Section Jump Links */}
        <nav className="flex items-center gap-2 sm:gap-3 text-[9px] font-pixel text-[#E9DFC9]/75">
          <button
            onClick={() => onNavigate('reveal-section')}
            className="hover:text-white transition-colors cursor-pointer hidden sm:inline"
          >
            CAKE
          </button>
          <span className="hidden sm:inline text-white/20">·</span>
          <button
            onClick={() => onNavigate('timeline-section')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            STORY (30)
          </button>
          <span className="text-white/20">·</span>
          <button
            onClick={() => onNavigate('photobooth-section')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            PHOTOS (20)
          </button>
          <span className="text-white/20">·</span>
          <button
            onClick={() => onNavigate('letters-section')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            LETTERS
          </button>
        </nav>

        {/* Sound toggle */}
        <button
          onClick={toggleMute}
          className="ml-2 font-pixel text-[8px] sm:text-[9px] text-[#E9DFC9] hover:text-white bg-[#A83C47]/60 hover:bg-[#A83C47] px-2 py-1 rounded-xs transition-colors cursor-pointer shrink-0"
          title="Toggle audio"
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>
    </header>
  );
};
