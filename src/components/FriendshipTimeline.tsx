import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TimelineEvent } from '../types/scrapbook.ts';
import { initialTimelineEntries } from '../data/scrapbookData.ts';

interface FriendshipTimelineProps {
  onScrollToPhotobooth: () => void;
}

export const FriendshipTimeline: React.FC<FriendshipTimelineProps> = ({ onScrollToPhotobooth }) => {
  const [entries, setEntries] = useState<TimelineEvent[]>(initialTimelineEntries);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleSaveEdit = (id: string, updatedTitle: string, updatedDate: string, updatedDesc: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, title: updatedTitle, date: updatedDate, description: updatedDesc }
          : item
      )
    );
    setEditingId(null);
  };

  const handleAddEntry = () => {
    if (!newTitle.trim()) return;
    const newEntry: TimelineEvent = {
      id: `t-${Date.now()}`,
      title: newTitle.trim(),
      date: newDate.trim() || 'NEW MEMORY',
      description: newDesc.trim() || 'A cherished little memory together.',
      rotation: (Math.random() * 4 - 2),
      badge: 'CHAPTER',
      sticker: 'star',
    };
    setEntries((prev) => [...prev, newEntry]);
    setNewTitle('');
    setNewDate('');
    setNewDesc('');
    setShowAddModal(false);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) setEditingId(null);
  };

  return (
    <section id="timeline-section" className="relative min-h-screen w-full py-16 px-4 overflow-hidden">
      {/* Dark Burgundy textured background */}
      <div className="absolute inset-0 burgundy-texture-bg opacity-95" />
      <div className="absolute inset-0 bg-[#2B0509]/60 pointer-events-none" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Scrapbook Section Header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-8 h-[1px] bg-[#E9DFC9]/40" />
          <span className="font-pixel text-[10px] text-[#A83C47] tracking-widest uppercase bg-[#E9DFC9] px-2 py-0.5 rounded-sm">
            SCRAPBOOK CHAPTER · 30 MEMORIES
          </span>
          <span className="w-8 h-[1px] bg-[#E9DFC9]/40" />
        </div>

        <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#F4EFE2] font-bold tracking-tight mb-3">
          Our Friendship Timeline
        </h2>
        <p className="font-handwriting text-xl sm:text-2xl text-[#E9DFC9]/85 max-w-md mx-auto">
          30 little chapters of how our story grew, moment by moment
        </p>

        {/* Action button to add custom memory */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="font-pixel text-[10px] text-[#2B0509] bg-[#E9DFC9] hover:bg-white px-3 py-1.5 rounded-sm shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>+ ADD NEW MEMORY</span>
          </button>
        </div>
      </div>

      {/* Center timeline vertical guide line */}
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#A83C47]/20 via-[#E9DFC9]/40 to-[#A83C47]/20 pointer-events-none hidden sm:block" />

        {/* Timeline Cards List */}
        <div className="space-y-12 sm:space-y-16">
          {entries.map((entry, idx) => {
            const isEven = idx % 2 === 0;
            const isEditing = editingId === entry.id;

            return (
              <motion.div
                key={entry.id}
                className={`relative flex flex-col sm:flex-row items-center ${
                  isEven ? 'sm:flex-row-reverse' : ''
                } gap-6 sm:gap-10`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {/* Timeline node icon on center line */}
                <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#3D0A11] border-2 border-[#E9DFC9] items-center justify-center z-20 shadow-md">
                  <span className="font-pixel text-[9px] text-[#E9DFC9]">
                    {idx + 1}
                  </span>
                </div>

                {/* Scrapbook Memory Card (Inspired by reference 8: lace scalloped edges on burgundy) */}
                <div
                  className="w-full sm:w-[calc(50%-2rem)] relative"
                  style={{
                    transform: `rotate(${entry.rotation || 0}deg)`,
                  }}
                >
                  <div className="relative bg-[#F4EFE2] text-[#2B0509] p-5 sm:p-6 rounded-md shadow-[0_12px_28px_rgba(15,2,4,0.65)] border-2 border-[#E3D7BF] transition-transform duration-300 hover:rotate-0 hover:scale-[1.01]">
                    {/* Scalloped decorative lace corners */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#A83C47]/40" />
                    <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#A83C47]/40" />
                    <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#A83C47]/40" />
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#A83C47]/40" />

                    {/* Washi tape sticker */}
                    <div className="absolute -top-3 left-6 w-16 h-5 washi-tape border border-black/10 rotate-[-2deg] shadow-xs" />

                    {/* Sticker badge */}
                    <div className="flex items-center justify-between mb-3 pt-1 border-b border-[#D8CABE] pb-2">
                      <span className="font-typewriter text-xs font-bold tracking-wider text-[#A83C47]">
                        {entry.date}
                      </span>
                      <span className="font-pixel text-[8px] bg-[#2B0509] text-[#E9DFC9] px-2 py-0.5 rounded-xs">
                        {entry.badge || `ENTRY #${idx + 1}`}
                      </span>
                    </div>

                    {isEditing ? (
                      <EditMemoryForm
                        entry={entry}
                        onSave={(title, date, desc) => handleSaveEdit(entry.id, title, date, desc)}
                        onCancel={() => setEditingId(null)}
                        onDelete={() => handleDeleteEntry(entry.id)}
                      />
                    ) : (
                      <>
                        {/* Title */}
                        <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#200508] mb-2 leading-snug">
                          {entry.title}
                        </h3>

                        {/* Description */}
                        <p className="font-typewriter text-xs sm:text-sm text-[#4A3B32] leading-relaxed mb-4 whitespace-pre-line">
                          {entry.description}
                        </p>

                        {/* Card Footer with handwritten caption & sticker */}
                        <div className="flex items-center justify-between pt-2 border-t border-[#E5DAC6] text-xs">
                          <span className="font-handwriting text-base sm:text-lg text-[#852C37]">
                            {entry.caption || 'a cherished little moment ♡'}
                          </span>
                          <button
                            onClick={() => setEditingId(entry.id)}
                            className="text-[10px] text-[#A83C47] hover:text-[#2B0509] underline font-pixel cursor-pointer"
                          >
                            edit
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Decorative corner embellishments */}
                  {entry.sticker === 'lily' && (
                    <div className="absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-[#4A0A12] border border-[#E9DFC9] flex items-center justify-center text-sm shadow-md">
                      🌸
                    </div>
                  )}
                  {entry.sticker === 'star' && (
                    <div className="absolute -top-3 -right-2 text-base select-none">
                      ✨
                    </div>
                  )}
                  {entry.sticker === 'heart' && (
                    <div className="absolute -bottom-2 -left-2 text-base select-none">
                      ❤️
                    </div>
                  )}
                  {entry.sticker === 'bow' && (
                    <div className="absolute -top-2 -left-3 text-base select-none">
                      🎀
                    </div>
                  )}
                </div>

                {/* Empty side placeholder to balance desktop layout */}
                <div className="w-full sm:w-[calc(50%-2rem)] hidden sm:block" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Add Memory Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
            <motion.div
              className="relative w-full max-w-md bg-[#F4EFE2] text-[#2B0509] p-6 rounded-sm shadow-2xl border-2 border-[#C5B79C]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <h3 className="font-serif-display text-xl font-bold mb-4 text-[#2B0509]">
                Add a Friendship Memory
              </h3>
              <div className="space-y-3 font-typewriter text-xs">
                <div>
                  <label className="block text-[#4A3B32] mb-1 font-bold">Memory Title:</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. the night we stayed up until sunrise"
                    className="w-full p-2 bg-[#FFFDF9] border border-[#C5B79C] rounded-sm text-[#2B0509] focus:outline-[#A83C47]"
                  />
                </div>
                <div>
                  <label className="block text-[#4A3B32] mb-1 font-bold">Date / Year:</label>
                  <input
                    type="text"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    placeholder="e.g. October 2022"
                    className="w-full p-2 bg-[#FFFDF9] border border-[#C5B79C] rounded-sm text-[#2B0509] focus:outline-[#A83C47]"
                  />
                </div>
                <div>
                  <label className="block text-[#4A3B32] mb-1 font-bold">What happened?</label>
                  <textarea
                    rows={3}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Describe what made this day special..."
                    className="w-full p-2 bg-[#FFFDF9] border border-[#C5B79C] rounded-sm text-[#2B0509] focus:outline-[#A83C47]"
                  />
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2 font-pixel text-[10px]">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 border border-black/20 text-[#2B0509] hover:bg-black/5 rounded-sm cursor-pointer"
                >
                  CANCEL
                </button>
                <button
                  onClick={handleAddEntry}
                  className="px-4 py-1.5 bg-[#A83C47] text-white hover:bg-[#8e2e38] rounded-sm cursor-pointer shadow-sm"
                >
                  SAVE MEMORY
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Button to proceed to photobooth */}
      <div className="relative z-10 pt-16 text-center">
        <button
          onClick={onScrollToPhotobooth}
          className="group inline-flex items-center gap-2 font-pixel text-[11px] sm:text-xs text-[#E9DFC9] bg-[#2B0509]/80 hover:bg-[#A83C47] border border-[#E9DFC9]/40 hover:border-[#E9DFC9] px-4 py-2.5 rounded-sm transition-all duration-200 shadow-md cursor-pointer tracking-wider"
        >
          <span>OPEN THE PHOTOBOOTH (20 MOMENTS)</span>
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

// Sub-component for inline editing of a memory
const EditMemoryForm: React.FC<{
  entry: TimelineEvent;
  onSave: (title: string, date: string, desc: string) => void;
  onCancel: () => void;
  onDelete: () => void;
}> = ({ entry, onSave, onCancel, onDelete }) => {
  const [title, setTitle] = useState(entry.title);
  const [date, setDate] = useState(entry.date);
  const [desc, setDesc] = useState(entry.description);

  return (
    <div className="space-y-3 font-typewriter text-xs py-1">
      <div>
        <label className="block text-[#4A3B32] font-bold mb-1">Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-1.5 bg-[#FFFDF9] border border-[#C5B79C] rounded-sm text-[#2B0509]"
        />
      </div>
      <div>
        <label className="block text-[#4A3B32] font-bold mb-1">Date:</label>
        <input
          type="text"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-1.5 bg-[#FFFDF9] border border-[#C5B79C] rounded-sm text-[#2B0509]"
        />
      </div>
      <div>
        <label className="block text-[#4A3B32] font-bold mb-1">Description:</label>
        <textarea
          rows={3}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full p-1.5 bg-[#FFFDF9] border border-[#C5B79C] rounded-sm text-[#2B0509]"
        />
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-[#C5B79C]">
        <button
          onClick={onDelete}
          className="text-red-700 hover:underline font-pixel text-[9px] cursor-pointer"
        >
          DELETE
        </button>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="px-2 py-1 text-slate-700 font-pixel text-[9px] cursor-pointer"
          >
            CANCEL
          </button>
          <button
            onClick={() => onSave(title, date, desc)}
            className="px-3 py-1 bg-[#A83C47] text-white font-pixel text-[9px] rounded-sm cursor-pointer shadow-xs"
          >
            SAVE
          </button>
        </div>
      </div>
    </div>
  );
};
