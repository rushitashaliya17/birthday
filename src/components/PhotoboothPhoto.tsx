import React from 'react';
import { motion } from 'motion/react';
import { soundFx } from '../utils/audio.ts';

export interface PhotoboothPhotoProps {
  id: number;
  imagePath?: string;
  caption: string;
  date?: string;
  rotation?: number;
  filterStyle?: 'sepia' | 'vintage' | 'warm' | 'polaroid';
  onClick?: () => void;
  onReplaceImage?: (newUrl: string) => void;
  className?: string;
}

export const PhotoboothPhoto: React.FC<PhotoboothPhotoProps> = ({
  id,
  imagePath,
  caption,
  date = "'23 09 18",
  rotation = 0,
  onClick,
  className = '',
}) => {
  const handleClick = () => {
    soundFx.playCameraClick();
    if (onClick) onClick();
  };

  return (
    <motion.div
      className={`relative group cursor-pointer select-none ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
      whileHover={{ scale: 1.04, rotate: 0, zIndex: 30 }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={`View photo ${id}: ${caption}`}
    >
      {/* Vintage Polaroid / Photobooth Frame with Cream Border */}
      <div className="relative bg-[#F9F6EE] text-[#2B0509] p-3 pb-4 rounded-xs shadow-[0_8px_20px_rgba(10,1,3,0.55)] border border-[#D5C7B0] transition-shadow group-hover:shadow-[0_12px_28px_rgba(10,1,3,0.7)]">
        {/* Subtle top washi tape on some photos */}
        {id % 3 === 0 && (
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 washi-tape border border-black/10 rotate-1 z-20 pointer-events-none" />
        )}

        {/* The Photo Container / Placeholder */}
        <div className="relative w-full aspect-[4/3] bg-[#2A1519] overflow-hidden rounded-xs border border-black/20 flex flex-col items-center justify-center">
          {imagePath ? (
            <img
              src={imagePath}
              alt={caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter contrast-105"
            />
          ) : (
            // Domain-native stylized retro digital camera / photobooth placeholder
            <div className="w-full h-full relative flex flex-col items-center justify-center p-3 text-center bg-gradient-to-br from-[#3B151C] via-[#2A0E13] to-[#1E070B]">
              {/* Retro digital camera viewfinder grid */}
              <div className="absolute inset-2 border border-white/10 pointer-events-none">
                <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-[#E9DFC9]/40" />
                <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-[#E9DFC9]/40" />
                <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-[#E9DFC9]/40" />
                <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-[#E9DFC9]/40" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border border-dashed border-[#E9DFC9]/20 rounded-full" />
              </div>

              {/* Memory slot number */}
              <span className="font-pixel text-[9px] text-[#A83C47] tracking-widest uppercase mb-1">
                PHOTO {String(id).padStart(2, '0')} / 20
              </span>

              <span className="font-typewriter text-xs text-[#E9DFC9]/80 italic line-clamp-1 px-1">
                "{caption}"
              </span>

              {/* Digital Camera HUD indicator */}
              <div className="mt-2 flex items-center gap-2 text-[8px] font-pixel text-[#E9DFC9]/50">
                <span className="text-[#A83C47] animate-pulse">● REC</span>
                <span>ISO 400</span>
              </div>
            </div>
          )}

          {/* Retro orange digital date stamp in corner (e.g. '23 09 18) */}
          <div className="absolute bottom-1.5 right-2 font-mono text-[9px] sm:text-[10px] text-[#FF8A00] tracking-wider drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] font-bold pointer-events-none select-none">
            {date}
          </div>
        </div>

        {/* Handwritten caption below photo */}
        <div className="mt-2.5 px-1 flex items-center justify-between">
          <p className="font-handwriting text-base sm:text-lg text-[#321217] truncate leading-tight">
            {caption}
          </p>
          <span className="font-pixel text-[8px] text-[#7A4527]/70 shrink-0 ml-1">
            #{id}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
