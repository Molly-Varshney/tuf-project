import React from 'react';
import { format } from 'date-fns';

interface CalendarHeaderProps {
  currentMonth: Date;
  onNextMonth: () => void;
  onPrevMonth: () => void;
  hasSelection?: boolean;
  onClearSelection?: () => void;
  onToggleSidebar?: () => void;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({ currentMonth, onNextMonth, onPrevMonth, hasSelection, onClearSelection, onToggleSidebar }) => {
  return (
    <div className="flex items-center justify-between mb-4 md:mb-6">
      <div className="flex items-center gap-6 md:gap-10">
        <h2 className="text-2xl md:text-[28px] font-bold text-gray-800 tracking-tight">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={onPrevMonth}
            className="p-1.5 md:p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200 touch-manipulation"
            aria-label="Previous month"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={onNextMonth}
            className="p-1.5 md:p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200 touch-manipulation"
            aria-label="Next month"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 sm:gap-4">
        {hasSelection && (
          <button
            onClick={onClearSelection}
            className="text-sm font-medium text-slate-400 hover:text-slate-800 hover:bg-slate-50 rounded-lg px-4 py-2 transition-all duration-200 focus:outline-none touch-manipulation"
          >
            Clear Selection
          </button>
        )}
        
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="flex items-center gap-1.5 text-xs font-bold text-yellow-700 bg-yellow-50 hover:bg-yellow-100 border border-yellow-200 px-4 py-2 rounded-[10px] transition-all shadow-sm hover:shadow active:scale-95 print:hidden"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
              <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
            </svg>
            Stickers
          </button>
        )}
      </div>
    </div>
  );
};

export default CalendarHeader;
