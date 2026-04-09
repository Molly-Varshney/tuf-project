import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parse } from 'date-fns';
import type { DateRange } from './CalendarGrid';

interface SavedNote {
  key: string;
  startDate: Date;
  endDate: Date;
  content: string;
}

interface NotesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNote: (range: DateRange) => void;
  currentMonth: Date;
}

const NotesSidebar: React.FC<NotesSidebarProps> = ({ isOpen, onClose, onSelectNote, currentMonth }) => {
  const [savedNotes, setSavedNotes] = useState<SavedNote[]>([]);

  useEffect(() => {
    const loadNotes = () => {
      if (!isOpen) return;

      const notes: SavedNote[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('notes_')) {
          const parts = key.split('_');
          if (parts.length === 3) {
            const startStr = parts[1];
            const endStr = parts[2];
            try {
              const startDate = parse(startStr, 'yyyy-MM-dd', new Date());
              const endDate = parse(endStr, 'yyyy-MM-dd', new Date());
              const content = localStorage.getItem(key) || '';
              if (content.trim()) {
                notes.push({ key, startDate, endDate, content });
              }
            } catch (e) {
              console.error('Failed to parse note date', e);
            }
          }
        }
      }
      notes.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
      setSavedNotes(notes);
    };

    // Load whenever opened or changed
    loadNotes();

    window.addEventListener('calendar-notes-updated', loadNotes);
    return () => window.removeEventListener('calendar-notes-updated', loadNotes);
  }, [isOpen, currentMonth]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-900/10 backdrop-blur-[2px] z-40 rounded-3xl"
          />

          <motion.div 
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute top-0 right-0 h-full w-[320px] bg-white/95 backdrop-blur-xl shadow-[-10px_0_30px_rgba(0,0,0,0.05)] border-l border-gray-100 z-50 flex flex-col rounded-r-3xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-800">Your Stickers</h3>
              <button 
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-50 rounded-full transition-colors"
                aria-label="Close sidebar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {savedNotes.length === 0 ? (
                <div className="text-center text-gray-400 mt-10">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-3 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <p className="text-sm">No stickers saved yet.</p>
                </div>
              ) : (
                savedNotes.map((note) => {
                  const startFmt = format(note.startDate, 'MMM d');
                  const endFmt = format(note.endDate, 'MMM d');
                  const Title = startFmt === endFmt ? startFmt : `${startFmt} - ${endFmt}`;

                  return (
                    <div 
                      key={note.key}
                      onClick={() => {
                        onSelectNote({ start: note.startDate, end: note.endDate });
                        onClose();
                      }}
                      className="group relative p-4 bg-yellow-50/60 border border-yellow-100 hover:border-yellow-300 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer"
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          localStorage.removeItem(note.key);
                          window.dispatchEvent(new Event('calendar-notes-updated'));
                        }}
                        className="absolute top-3 right-3 p-1.5 text-yellow-600/50 hover:text-red-500 hover:bg-red-50 rounded-md opacity-0 group-hover:opacity-100 transition-all"
                        title="Delete note"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>

                      <div className="flex items-center gap-2 mb-2 pr-6">
                        <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                        <span className="text-xs font-semibold text-yellow-800 bg-yellow-100/50 px-2 py-0.5 rounded-full">{Title}</span>
                      </div>
                      <p className="text-sm text-gray-700 line-clamp-3 leading-relaxed">
                        {note.content}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotesSidebar;
