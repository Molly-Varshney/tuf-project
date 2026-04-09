import React, { useState, useEffect } from 'react';
import type { DateRange } from './CalendarGrid';
import { format } from 'date-fns';

interface NotesPanelProps {
  range: DateRange;
}

const NotesPanel: React.FC<NotesPanelProps> = ({ range }) => {
  const [notes, setNotes] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const getStorageKey = (r: DateRange) => {
    if (!r.start) return null;
    const end = r.end || r.start;
    const startStr = format(r.start, 'yyyy-MM-dd');
    const endStr = format(end, 'yyyy-MM-dd');
    return `notes_${startStr}_${endStr}`;
  };

  const formattedDateRange = () => {
    if (!range.start) return '';
    const end = range.end || range.start;
    const startStr = range.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endStr = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return startStr === endStr ? startStr : `${startStr} - ${endStr}`;
  };

  const storageKey = getStorageKey(range);

  // Safely load the existing note from localStorage whenever the range selection is updated
  useEffect(() => {
    setIsSaved(false);
    
    if (!storageKey) {
      setNotes('');
      return;
    }
    
    const savedNote = localStorage.getItem(storageKey);
    setNotes(savedNote || '');
  }, [storageKey]);

  const handleSave = () => {
    if (!storageKey) return;
    
    localStorage.setItem(storageKey, notes);
    setIsSaved(true);
    
    // Dispatch synthetic event to immediately hydrate sidebar
    window.dispatchEvent(new Event('calendar-notes-updated'));
    
    // Clear saved status message after 2 seconds
    setTimeout(() => {
      setIsSaved(false);
    }, 2000);
  };


  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.04)] border border-black/5 p-4 sm:p-5 transition-colors">
      {/* Header section with Dynamic Title / Saved visual feedback */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-gray-700">
          Notes <span className="font-normal text-gray-400 ml-2">{formattedDateRange()}</span>
        </h3>
        <span 
          className={`text-xs text-green-600 font-medium transition-all duration-300 ease-out transform pointer-events-none
            ${isSaved ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-1'}`}
        >
          Saved successfully
        </span>
      </div>

      {/* Body Section for the interactive textarea state */}
      {range.start ? (
        <textarea
          className="flex-1 w-full bg-gray-50/80 border border-gray-200 rounded-lg p-5 md:p-6 text-base md:text-sm text-gray-700 
            shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 resize-none transition-all placeholder-gray-400"
          placeholder="Add your notes here..."
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            setIsSaved(false); // Clear saved indicator on edit
          }}
        />
      ) : (
        <div className="flex-1 w-full flex flex-col items-center justify-center bg-gray-50/50 border border-gray-200 border-dashed rounded-lg text-center p-6 transition-all hover:bg-gray-50/80 group">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300 mb-3 group-hover:text-blue-300 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <span className="text-gray-500 font-medium text-sm mb-1">Plan your month.</span>
          <span className="text-gray-400 text-xs">Select dates to jot down a memory or a task.</span>
        </div>
      )}

      {/* Save Button */}
      <div className="flex flex-col sm:flex-row sm:justify-end mt-4">
        <button
          onClick={handleSave}
          disabled={!range.start}
          className={`
            w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-lg text-base sm:text-sm font-medium transition-all duration-200 ease-in-out touch-manipulation
            ${!range.start 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:shadow-lg active:scale-95 hover:-translate-y-0.5 active:translate-y-0'}
          `}
        >
          {isSaved ? 'Saved' : 'Save Note'}
        </button>
      </div>
    </div>
  );
};

export default NotesPanel;
