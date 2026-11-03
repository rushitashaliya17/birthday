import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PhotoboothPhoto } from './PhotoboothPhoto.tsx';
import { PhotoboothItem } from '../types/scrapbook.ts';
import { photoboothItems as initialItems } from '../data/scrapbookData.ts';
import { soundFx } from '../utils/audio.ts';

interface PhotoboothGalleryProps {
  onScrollToLetters: () => void;
}

export const PhotoboothGallery: React.FC<PhotoboothGalleryProps> = ({ onScrollToLetters }) => {
  const [items, setItems] = useState<PhotoboothItem[]>(initialItems);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'strips' | 'collage'>('strips');
  const [editingPhotoId, setEditingPhotoId] = useState<number | null>(null);
  const [tempImageUrl, setTempImageUrl] = useState<string>('');
  const [tempCaption, setTempCaption] = useState<string>('');

  const currentPhoto = activePhotoIndex !== null ? items[activePhotoIndex] : null;

  const handleNext = useCallback(() => {
    if (activePhotoIndex === null) return;
    soundFx.playCameraClick();
    setActivePhotoIndex((prev) => (prev! + 1) % items.length);
  }, [activePhotoIndex, items.length]);

  const handlePrev = useCallback(() => {
    if (activePhotoIndex === null) return;
    soundFx.playCameraClick();
    setActivePhotoIndex((prev) => (prev! - 1 + items.length) % items.length);
  }, [activePhotoIndex, items.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setActivePhotoIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, handleNext, handlePrev]);

  // Handle uploading/setting custom image for a slot
  const handleSavePhotoSlot = () => {
    if (editingPhotoId === null) return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === editingPhotoId
          ? {
              ...item,
              imagePath: tempImageUrl.trim() || item.imagePath,
              caption: tempCaption.trim() || item.caption,
            }
          : item
      )
    );
    setEditingPhotoId(null);
    setTempImageUrl('');
    setTempCaption('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setTempImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Group items into 4 Photobooth strips (5 photos each)
  const strips: PhotoboothItem[][] = [
    items.slice(0, 5),
    items.slice(5, 10),
    items.slice(10, 15),
    items.slice(15, 20),
  ];

  return (
    <section id="photobooth-section" className="relative min-h-screen w-full py-20 px-4 overflow-hidden">
      {/* Dark Burgundy textured background */}
      <div className="absolute inset-0 burgundy-texture-bg opacity-95" />
      <div className="absolute inset-0 bg-[#2B0509]/60 pointer-events-none" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Retro Digital Camera / Kodak Theme Header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-3 bg-[#1C0407] border border-[#E9DFC9]/30 px-3 py-1.5 rounded-sm shadow-md mb-3">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
          <span className="font-pixel text-[9px] text-[#E9DFC9] tracking-widest">
            KODAK FILM / 20 EXPOSURES
          </span>
          <span className="text-[#E9DFC9]/40 font-mono text-[10px]">● ISO 400</span>
        </div>

        <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#F4EFE2] font-bold tracking-tight mb-3">
          20 LITTLE PIECES OF US
        </h2>
        <p className="font-handwriting text-xl sm:text-2xl text-[#E9DFC9]/85 max-w-lg mx-auto">
          "if i could keep any moments forever, it would be these."
        </p>

        {/* View switcher and Customizer toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <div className="p-1 bg-[#1A0306] border border-[#E9DFC9]/30 rounded-sm flex items-center">
            <button
              onClick={() => setViewMode('strips')}
              className={`px-3 py-1 font-pixel text-[9px] transition-colors rounded-xs cursor-pointer ${
                viewMode === 'strips'
                  ? 'bg-[#E9DFC9] text-[#2B0509] font-bold shadow-xs'
                  : 'text-[#E9DFC9]/70 hover:text-white'
              }`}
            >
              PHOTOBOOTH STRIPS
            </button>
            <button
              onClick={() => setViewMode('collage')}
              className={`px-3 py-1 font-pixel text-[9px] transition-colors rounded-xs cursor-pointer ${
                viewMode === 'collage'
                  ? 'bg-[#E9DFC9] text-[#2B0509] font-bold shadow-xs'
                  : 'text-[#E9DFC9]/70 hover:text-white'
              }`}
            >
              SCRAPBOOK GRID
            </button>
          </div>

          <button
            onClick={() => {
              setEditingPhotoId(1);
              setTempImageUrl(items[0]?.imagePath || '');
              setTempCaption(items[0]?.caption || '');
            }}
            className="px-3 py-1.5 font-pixel text-[9px] text-[#F4EFE2] bg-[#A83C47] hover:bg-[#8f2f39] border border-[#E9DFC9]/40 rounded-sm cursor-pointer shadow-sm flex items-center gap-1.5"
          >
            <span>CUSTOMIZE / UPLOAD PHOTOS</span>
          </button>
        </div>
      </div>

      {/* Main 20 Photo Gallery Display */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {viewMode === 'strips' ? (
          /* Photobooth Strips Layout: 4 long vertical film strips */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
            {strips.map((strip, stripIdx) => (
              <motion.div
                key={`strip-${stripIdx}`}
                className="relative bg-[#1A0508] p-3 pb-5 rounded-xs border-x-4 border-dashed border-[#F4EFE2]/20 shadow-[0_12px_32px_rgba(10,1,3,0.7)]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: stripIdx * 0.1 }}
              >
                {/* Film roll sprocket holes header */}
                <div className="flex items-center justify-between pb-3 border-b border-[#E9DFC9]/20 mb-3 px-1">
                  <span className="font-pixel text-[8px] text-[#A83C47]">
                    ROLL 0{stripIdx + 1}
                  </span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((h) => (
                      <span key={h} className="w-1.5 h-2.5 bg-[#E9DFC9]/20 rounded-xs" />
                    ))}
                  </div>
                  <span className="font-mono text-[8px] text-[#E9DFC9]/60">35MM</span>
                </div>

                {/* 5 Photos inside this strip */}
                <div className="space-y-4">
                  {strip.map((photo) => {
                    const globalIndex = items.findIndex((p) => p.id === photo.id);
                    return (
                      <PhotoboothPhoto
                        key={photo.id}
                        id={photo.id}
                        imagePath={photo.imagePath}
                        caption={photo.caption}
                        date={photo.date}
                        rotation={photo.rotation || 0}
                        onClick={() => setActivePhotoIndex(globalIndex)}
                      />
                    );
                  })}
                </div>

                {/* Strip bottom label */}
                <div className="mt-4 pt-2 border-t border-[#E9DFC9]/20 text-center font-pixel text-[8px] text-[#E9DFC9]/50">
                  MEMORIES #{stripIdx * 5 + 1} - #{stripIdx * 5 + 5}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Scrapbook Grid / Collage Layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {items.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 8) * 0.05 }}
              >
                <PhotoboothPhoto
                  id={photo.id}
                  imagePath={photo.imagePath}
                  caption={photo.caption}
                  date={photo.date}
                  rotation={photo.rotation || 0}
                  onClick={() => setActivePhotoIndex(idx)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal with Full Navigation */}
      <AnimatePresence>
        {activePhotoIndex !== null && currentPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md">
            {/* Close button */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-4 right-4 z-50 font-pixel text-xs text-[#F4EFE2] bg-[#A83C47] hover:bg-[#bd3846] px-3 py-2 rounded-sm border border-white/20 shadow-lg cursor-pointer"
              aria-label="Close lightbox"
            >
              ✕ CLOSE
            </button>

            {/* Previous Photo Button */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 font-pixel text-sm sm:text-base text-[#F4EFE2] bg-[#2B0509]/80 hover:bg-[#A83C47] border border-[#E9DFC9]/40 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full shadow-xl cursor-pointer transition-all"
              aria-label="Previous photo"
            >
              ‹
            </button>

            {/* Next Photo Button */}
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 font-pixel text-sm sm:text-base text-[#F4EFE2] bg-[#2B0509]/80 hover:bg-[#A83C47] border border-[#E9DFC9]/40 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full shadow-xl cursor-pointer transition-all"
              aria-label="Next photo"
            >
              ›
            </button>

            {/* Lightbox Card */}
            <motion.div
              key={currentPhoto.id}
              className="relative max-w-lg w-full bg-[#F5EEDC] text-[#2B0509] p-4 sm:p-6 rounded-xs shadow-2xl border-2 border-[#D8CABE]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Header inside lightbox: Counter & camera HUD */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D8CABE] font-pixel text-[10px] text-[#A83C47]">
                <span>PHOTO {String(currentPhoto.id).padStart(2, '0')} OF 20</span>
                <span className="font-mono text-[#2B0509]/70">{currentPhoto.date || "'23 10 14"}</span>
              </div>

              {/* Large Viewport */}
              <div className="relative w-full h-[340px] sm:h-[460px] bg-[#1a0508] rounded-xs overflow-hidden border border-black/30 flex items-center justify-center">
                {currentPhoto.imagePath ? (
                  <img
                    src={currentPhoto.imagePath}
                    alt={currentPhoto.caption}
                    className="max-w-full max-h-full object-contain drop-shadow-md"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#380E14] to-[#1E0508] text-[#E9DFC9]">
                    <span className="font-pixel text-xs text-[#A83C47] mb-2">
                      PHOTO SLOT #{currentPhoto.id}
                    </span>
                    <p className="font-typewriter text-sm italic max-w-xs text-[#E9DFC9]/90">
                      "{currentPhoto.caption}"
                    </p>
                    <div className="mt-4 font-handwriting text-base text-[#E9DFC9]/60">
                      [Your personal photo will shine here]
                    </div>
                  </div>
                )}

                {/* Orange timestamp */}
                <div className="absolute bottom-2 right-3 font-mono text-xs text-[#FF8A00] font-bold drop-shadow-md">
                  {currentPhoto.date}
                </div>
              </div>

              {/* Caption and quick customize action */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-handwriting text-2xl text-[#2B0509]">
                    {currentPhoto.caption}
                  </h3>
                  <p className="font-typewriter text-xs text-[#5D4438]">
                    A piece of our golden memories
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingPhotoId(currentPhoto.id);
                    setTempImageUrl(currentPhoto.imagePath || '');
                    setTempCaption(currentPhoto.caption || '');
                    setActivePhotoIndex(null);
                  }}
                  className="font-pixel text-[9px] text-[#A83C47] hover:underline self-start sm:self-center cursor-pointer"
                >
                  ✎ EDIT THIS PHOTO
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Customize / Upload Photos Modal */}
      <AnimatePresence>
        {editingPhotoId !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
            <motion.div
              className="relative max-w-md w-full bg-[#F4EFE2] text-[#2B0509] p-6 rounded-sm shadow-2xl border-2 border-[#C5B79C]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="flex items-center justify-between pb-2 mb-4 border-b border-[#D8CABE]">
                <h3 className="font-serif-display text-xl font-bold text-[#2B0509]">
                  Customize Photo #{editingPhotoId} of 20
                </h3>
                <span className="font-pixel text-[9px] bg-[#A83C47] text-white px-2 py-0.5 rounded-xs">
                  SLOT {editingPhotoId}
                </span>
              </div>

              <div className="space-y-4 font-typewriter text-xs">
                {/* Select which slot to edit */}
                <div>
                  <label className="block text-[#4A3B32] font-bold mb-1">
                    Select Photo Slot (1 to 20):
                  </label>
                  <select
                    value={editingPhotoId}
                    onChange={(e) => {
                      const id = Number(e.target.value);
                      setEditingPhotoId(id);
                      const target = items.find((p) => p.id === id);
                      if (target) {
                        setTempImageUrl(target.imagePath || '');
                        setTempCaption(target.caption || '');
                      }
                    }}
                    className="w-full p-2 bg-white border border-[#C5B79C] rounded-sm text-[#2B0509]"
                  >
                    {items.map((p) => (
                      <option key={p.id} value={p.id}>
                        Photo #{p.id} - {p.caption.slice(0, 28)}...
                      </option>
                    ))}
                  </select>
                </div>

                {/* Upload local image */}
                <div>
                  <label className="block text-[#4A3B32] font-bold mb-1">
                    Upload image from device:
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="w-full p-1.5 bg-white border border-[#C5B79C] rounded-sm text-[#2B0509] file:mr-2 file:py-1 file:px-2 file:border-0 file:text-[10px] file:font-pixel file:bg-[#A83C47] file:text-white"
                  />
                </div>

                {/* Or enter Image URL */}
                <div>
                  <label className="block text-[#4A3B32] font-bold mb-1">
                    Or paste image URL / asset path:
                  </label>
                  <input
                    type="text"
                    value={tempImageUrl}
                    onChange={(e) => setTempImageUrl(e.target.value)}
                    placeholder="https://... or /assets/..."
                    className="w-full p-2 bg-white border border-[#C5B79C] rounded-sm text-[#2B0509]"
                  />
                </div>

                {/* Caption */}
                <div>
                  <label className="block text-[#4A3B32] font-bold mb-1">
                    Photo caption:
                  </label>
                  <input
                    type="text"
                    value={tempCaption}
                    onChange={(e) => setTempCaption(e.target.value)}
                    placeholder="Enter short caption..."
                    className="w-full p-2 bg-white border border-[#C5B79C] rounded-sm text-[#2B0509]"
                  />
                </div>

                {/* Live Preview of custom image */}
                {tempImageUrl && (
                  <div className="mt-2">
                    <span className="block text-[10px] text-[#4A3B32] font-bold mb-1">
                      Preview:
                    </span>
                    <div className="w-full h-32 bg-black rounded-xs overflow-hidden flex items-center justify-center">
                      <img
                        src={tempImageUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end gap-2 font-pixel text-[10px]">
                <button
                  onClick={() => setEditingPhotoId(null)}
                  className="px-3 py-1.5 border border-black/20 text-[#2B0509] hover:bg-black/5 rounded-sm cursor-pointer"
                >
                  CLOSE
                </button>
                <button
                  onClick={handleSavePhotoSlot}
                  className="px-4 py-1.5 bg-[#A83C47] text-white hover:bg-[#8e2e38] rounded-sm cursor-pointer shadow-sm"
                >
                  SAVE PHOTO
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Button to proceed to letters */}
      <div className="relative z-10 pt-16 text-center">
        <button
          onClick={onScrollToLetters}
          className="group inline-flex items-center gap-2 font-pixel text-[11px] sm:text-xs text-[#E9DFC9] bg-[#2B0509]/80 hover:bg-[#A83C47] border border-[#E9DFC9]/40 hover:border-[#E9DFC9] px-4 py-2.5 rounded-sm transition-all duration-200 shadow-md cursor-pointer tracking-wider"
        >
          <span>READ OUR LETTERS ♡</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ↓
          </motion.span>
        </button>
      </div>
    </section>
  );
};
