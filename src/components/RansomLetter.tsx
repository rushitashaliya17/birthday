import React from 'react';

export interface RansomLetterConfig {
  char: string;
  bg: string;
  color: string;
  fontClass: string;
  rotation?: number;
  padding?: string;
  border?: string;
  shadow?: string;
  sizeClass?: string;
}

// Letter presets mapped specifically for the visual aesthetic of the uploaded references
const PRESET_MAP: Record<string, RansomLetterConfig[]> = {
  // "HAPPY"
  'H': [
    { char: 'H', bg: 'bg-[#98342C]', color: 'text-[#48C6B3]', fontClass: 'font-cutout-fat', rotation: -3, sizeClass: 'text-2xl sm:text-3xl' },
    { char: 'H', bg: 'bg-[#1C3B43]', color: 'text-[#F5EEDC]', fontClass: 'font-cutout-bold', rotation: 2, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  'A': [
    { char: 'A', bg: 'bg-[#F2E8D5]', color: 'text-[#205565]', fontClass: 'font-serif-display', rotation: 2, sizeClass: 'text-2xl sm:text-3xl' },
    { char: 'A', bg: 'bg-[#528982]', color: 'text-[#1B3636]', fontClass: 'font-note', rotation: -2, sizeClass: 'text-2xl sm:text-3xl' },
    { char: 'A', bg: 'bg-[#E3963E]', color: 'text-[#1D1D1D]', fontClass: 'font-cutout-bold', rotation: 3, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  'P': [
    { char: 'P', bg: 'bg-[#D34E36]', color: 'text-[#FBF7EE]', fontClass: 'font-cutout-fat', rotation: -4, sizeClass: 'text-2xl sm:text-3xl' },
    { char: 'P', bg: 'bg-[#F4D9D0]', color: 'text-[#1E4D58]', fontClass: 'font-cutout-bold', rotation: 3, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  'Y': [
    { char: 'Y', bg: 'bg-[#E6B847]', color: 'text-[#C93B6D]', fontClass: 'font-cutout-fat', rotation: 4, sizeClass: 'text-2xl sm:text-3xl' },
    { char: 'Y', bg: 'bg-[#F3EADA]', color: 'text-[#4B5E28]', fontClass: 'font-serif-display', rotation: -3, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  // "BIRTHDAY"
  'B': [
    { char: 'B', bg: 'bg-[#F0C5BA]', color: 'text-[#96374D]', fontClass: 'font-cutout-fat', rotation: -3, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  'I': [
    { char: 'i', bg: 'bg-[#F6EFE2]', color: 'text-[#C72C61]', fontClass: 'font-cutout-bold', rotation: 2, sizeClass: 'text-2xl sm:text-3xl' },
    { char: 'I', bg: 'bg-[#2B2B2B]', color: 'text-[#F6EFE2]', fontClass: 'font-serif-display', rotation: -2, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  'R': [
    { char: 'R', bg: 'bg-[#297B7A]', color: 'text-[#B84E34]', fontClass: 'font-cutout-fat', rotation: 3, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  'T': [
    { char: 'T', bg: 'bg-[#EFE8D6]', color: 'text-[#8C2337]', fontClass: 'font-cutout-fat', rotation: -2, sizeClass: 'text-2xl sm:text-3xl' },
    { char: 'T', bg: 'bg-[#E2CD9A]', color: 'text-[#E15372]', fontClass: 'font-cutout-bold', rotation: -3, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  // "MY"
  'm': [
    { char: 'm', bg: 'bg-[#ECE5D3]', color: 'text-[#3E1B1E]', fontClass: 'font-typewriter', rotation: -2, sizeClass: 'text-xl sm:text-2xl' },
  ],
  'y': [
    { char: 'y', bg: 'bg-[#C62828]', color: 'text-[#FFFFFF]', fontClass: 'font-cutout-bold', rotation: 3, sizeClass: 'text-xl sm:text-2xl' },
  ],
  // "JIGAR"
  'J': [
    { char: 'J', bg: 'bg-[#F7EFE1]', color: 'text-[#E64A38]', fontClass: 'font-cutout-fat', rotation: -4, sizeClass: 'text-3xl sm:text-4xl' },
  ],
  'G': [
    { char: 'G', bg: 'bg-[#FAF3E0]', color: 'text-[#E23B86]', fontClass: 'font-cutout-bold', rotation: -2, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  // "DA" / "KA"
  'D': [
    { char: 'D', bg: 'bg-[#2E5568]', color: 'text-[#EAB308]', fontClass: 'font-cutout-bold', rotation: -2, sizeClass: 'text-2xl sm:text-3xl' },
    { char: 'D', bg: 'bg-[#C2C9D1]', color: 'text-[#1A1A1A]', fontClass: 'font-serif-display', rotation: 2, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  'd': [
    { char: 'd', bg: 'bg-[#D3D0C6]', color: 'text-[#1C1C1C]', fontClass: 'font-typewriter', rotation: -2, sizeClass: 'text-xl sm:text-2xl' },
  ],
  'k': [
    { char: 'k', bg: 'bg-[#D3D0C6]', color: 'text-[#1C1C1C]', fontClass: 'font-typewriter', rotation: -2, sizeClass: 'text-xl sm:text-2xl' },
  ],
  'a': [
    { char: 'a', bg: 'bg-[#A8282B]', color: 'text-[#FFF8EE]', fontClass: 'font-typewriter', rotation: 2, sizeClass: 'text-xl sm:text-2xl' },
  ],
  // "TUKDA"
  'U': [
    { char: 'U', bg: 'bg-[#ECDDC5]', color: 'text-[#B22222]', fontClass: 'font-serif-display', rotation: 3, sizeClass: 'text-2xl sm:text-3xl' },
  ],
  'K': [
    { char: 'K', bg: 'bg-[#B91C1C]', color: 'text-[#FFF8F0]', fontClass: 'font-cutout-bold', rotation: -3, sizeClass: 'text-2xl sm:text-3xl' },
  ],
};

// Fallback pools for any other character
const FALLBACK_BGS = ['bg-[#F5EEDC]', 'bg-[#B91C1C]', 'bg-[#1C3B43]', 'bg-[#D97706]', 'bg-[#E7D6C4]', 'bg-[#297B7A]', 'bg-[#831843]'];
const FALLBACK_COLORS = ['text-[#1A1A1A]', 'text-[#FDFBF7]', 'text-[#E11D48]', 'text-[#047857]', 'text-[#F59E0B]'];
const FALLBACK_FONTS = ['font-cutout-fat', 'font-cutout-bold', 'font-typewriter', 'font-serif-display', 'font-pixel', 'font-handwriting'];

interface RansomLetterProps {
  char: string;
  index?: number;
  word?: string;
  className?: string;
  customStyle?: Partial<RansomLetterConfig>;
}

export const RansomLetter: React.FC<RansomLetterProps> = ({
  char,
  index = 0,
  className = '',
  customStyle,
}) => {
  if (char === ' ') {
    return <span className="inline-block w-3 sm:w-4" />;
  }

  // Lookup in preset map
  const presets = PRESET_MAP[char] || PRESET_MAP[char.toUpperCase()];
  let config: RansomLetterConfig;

  if (presets && presets.length > 0) {
    config = presets[index % presets.length];
  } else {
    // Generate deterministic styling based on char code & index
    const seed = (char.charCodeAt(0) * 17 + index * 23) % 100;
    const bg = FALLBACK_BGS[seed % FALLBACK_BGS.length];
    const color = bg.includes('1C1C') || bg.includes('1C3B') || bg.includes('8318') ? 'text-[#FFF8EE]' : 'text-[#211516]';
    const fontClass = FALLBACK_FONTS[seed % FALLBACK_FONTS.length];
    const rotation = ((seed % 11) - 5) * 0.9;
    config = {
      char,
      bg,
      color,
      fontClass,
      rotation,
      sizeClass: 'text-2xl sm:text-3xl',
    };
  }

  const finalRotation = customStyle?.rotation !== undefined ? customStyle.rotation : (config.rotation ?? 0);
  const finalBg = customStyle?.bg ?? config.bg;
  const finalColor = customStyle?.color ?? config.color;
  const finalFont = customStyle?.fontClass ?? config.fontClass;
  const finalSize = customStyle?.sizeClass ?? config.sizeClass ?? 'text-2xl sm:text-3xl';

  return (
    <span
      className={`inline-flex items-center justify-center select-none transition-transform duration-200 hover:scale-110 hover:z-20 cursor-default px-2 py-1 sm:px-2.5 sm:py-1.5 shadow-[2px_3px_6px_rgba(0,0,0,0.45)] border border-black/15 mx-0.5 my-1 ${finalBg} ${finalColor} ${finalFont} ${finalSize} ${className}`}
      style={{
        transform: `rotate(${finalRotation}deg)`,
        clipPath: 'polygon(2% 4%, 98% 1%, 97% 96%, 3% 98%)',
      }}
    >
      <span className="relative z-10 leading-none drop-shadow-sm font-bold">
        {config.char}
      </span>
    </span>
  );
};

export const RansomWord: React.FC<{
  word: string;
  className?: string;
  wordIndex?: number;
}> = ({ word, className = '', wordIndex = 0 }) => {
  return (
    <span className={`inline-flex items-center flex-wrap justify-center ${className}`}>
      {word.split('').map((c, i) => (
        <RansomLetter key={`${c}-${i}`} char={c} index={i + wordIndex * 5} />
      ))}
    </span>
  );
};
