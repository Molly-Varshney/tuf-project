import React, { useState } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay,
  isBefore,
  isAfter,
  isToday,
  differenceInDays,
  eachDayOfInterval,
  isWeekend
} from 'date-fns';

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface CalendarGridProps {
  currentMonth: Date;
  range: DateRange;
  setRange: React.Dispatch<React.SetStateAction<DateRange>>;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({ currentMonth, range, setRange }) => {
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [focusedDate, setFocusedDate] = useState<Date>(currentMonth);
  const [theme, setTheme] = useState<'work'|'vacation'|'personal'>('work');

  // Keyboard Navigation accessibility hook
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling on arrow keys inside this component context
      const isGridAction = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Enter'].includes(e.key);
      if (!isGridAction) return;

      e.preventDefault();
      
      let nextFocus = new Date(focusedDate);
      if (e.key === 'ArrowRight') nextFocus = addDays(nextFocus, 1);
      else if (e.key === 'ArrowLeft') nextFocus = addDays(nextFocus, -1);
      else if (e.key === 'ArrowUp') nextFocus = addDays(nextFocus, -7);
      else if (e.key === 'ArrowDown') nextFocus = addDays(nextFocus, 7);
      else if (e.key === 'Enter') handleDateClick(focusedDate);
      
      setFocusedDate(nextFocus);
      setHoveredDate(nextFocus); // sync hover ring
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedDate, currentMonth]);

  // Static event dictionary for contextual rendering overlay
  const specialEvents: Record<string, { type: 'holiday' | 'personal', name: string }> = {
    '04-03': { type: 'holiday', name: 'Good Friday' },
    '04-09': { type: 'personal', name: "Mom's Birthday" },
    '04-22': { type: 'personal', name: 'Earth Day' },
    '04-30': { type: 'holiday', name: 'Spring Festival' }
  };

  // Logic: Generate an array of days to render in the grid
  const getCalendarDays = (): Date[] => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);

    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const days: Date[] = [];
    let day = startDate;

    while (day <= endDate) {
      days.push(day);
      day = addDays(day, 1);
    }

    return days;
  };

  const handleDateClick = (clickedDate: Date) => {
    if (range.start && range.end) {
      // Both start and end exist
      if (isSameDay(clickedDate, range.start) || isSameDay(clickedDate, range.end)) {
        // Clicked start or end again -> clear selection
        setRange({ start: null, end: null });
      } else {
        // Clicked elsewhere -> start new selection
        setRange({ start: clickedDate, end: null });
      }
    } else if (range.start && !range.end) {
      // Second click
      if (isSameDay(clickedDate, range.start)) {
        // Clicked same date as start -> clear selection
        setRange({ start: null, end: null });
      } else if (isBefore(clickedDate, range.start)) {
        // Automatically swap if end is earlier than start
        setRange({ start: clickedDate, end: range.start });
      } else {
        setRange({ start: range.start, end: clickedDate });
      }
    } else {
      // First click -> set start date
      setRange({ start: clickedDate, end: null });
    }
  };

  const calendarDays = getCalendarDays();
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const getThemeGradient = () => {
    switch(theme) {
      case 'vacation': return 'from-emerald-400 to-emerald-500';
      case 'personal': return 'from-purple-300 to-purple-400';
      default: return 'from-blue-300 to-blue-400';
    }
  };

  const renderSmartMetadata = () => {
    if (!range.start || !range.end) return null;
    const daysCount = Math.abs(differenceInDays(range.start, range.end)) + 1;
    
    const trueStart = isBefore(range.start, range.end) ? range.start : range.end;
    const trueEnd = isBefore(range.start, range.end) ? range.end : range.start;
    
    const intervalDays = eachDayOfInterval({ start: trueStart, end: trueEnd });
    const weekendCount = intervalDays.filter(day => isWeekend(day)).length;

    return (
      <div className="flex flex-wrap items-center gap-4 mb-5 z-20 animate-in fade-in slide-in-from-bottom-2 duration-300 print:hidden">
        {/* Metric Pill */}
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-gray-100 text-sm font-normal text-slate-600">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_5px_rgba(74,222,128,0.5)]" />
          Selected: <span className="font-bold">{daysCount} Days</span> {weekendCount > 0 && <span className="text-gray-400">({weekendCount} Weekend{weekendCount>1?'s':''})</span>}
        </div>

        {/* Dynamic Categorization Controls */}
        <div className="flex items-center bg-white p-1 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-gray-100">
          <button onClick={() => setTheme('work')} className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${theme === 'work' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>Work</button>
          <button onClick={() => setTheme('vacation')} className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${theme === 'vacation' ? 'bg-green-50 text-green-600 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>Vacation</button>
          <button onClick={() => setTheme('personal')} className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${theme === 'personal' ? 'bg-purple-50 text-purple-600 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>Personal</button>
        </div>
      </div>
    );
  };

  return (
    <div
      className="relative flex-1 flex flex-col bg-white rounded-xl shadow-[0_2px_15px_rgba(0,0,0,0.02)] border border-gray-100 p-4 sm:p-5"
      onMouseLeave={() => setHoveredDate(null)}
    >
      {renderSmartMetadata()}

      {/* Top row: days of week */}
      <div className="grid grid-cols-7 gap-1.5 md:gap-2 mb-2 border-b border-black/5 pb-1">
        {weekDays.map((dayName) => (
          <div
            key={dayName}
            className="text-center text-xs font-semibold text-slate-600 uppercase tracking-widest py-3"
          >
            {dayName}
          </div>
        ))}
      </div>

      {/* Grid: 7 columns */}
      <div className="grid grid-cols-7 gap-y-1.5 md:gap-y-2 flex-1 auto-rows-fr">
        {calendarDays.map((day) => {
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isStart = range.start && isSameDay(day, range.start);
          const isEnd = range.end && isSameDay(day, range.end);
          const isBetween = range.start && range.end && isAfter(day, range.start) && isBefore(day, range.end);
          const isTodayDate = isToday(day);

          let isHoverPreview = false;
          if (range.start && !range.end && hoveredDate && !isSameDay(day, range.start)) {
            if (isAfter(hoveredDate, range.start)) {
              isHoverPreview = (isAfter(day, range.start) && isBefore(day, hoveredDate)) || isSameDay(day, hoveredDate);
            } else if (isBefore(hoveredDate, range.start)) {
              isHoverPreview = (isBefore(day, range.start) && isAfter(day, hoveredDate)) || isSameDay(day, hoveredDate);
            }
          }

          // Determine cell styling based on selection state and month
          let cellStyles = "text-slate-800 font-medium hover:bg-gray-100/70 hover:rounded-full";
          if (!isCurrentMonth) {
            cellStyles = "text-gray-400 font-medium hover:text-gray-500 hover:bg-gray-50 hover:rounded-full";
          }
          if (isTodayDate && !isStart && !isEnd && !isBetween) {
            // High contrast soft pastel blue solid circle for Current Day
            cellStyles = "bg-[#8da3be] text-white font-medium rounded-full shadow-[0_4px_10px_rgba(141,163,190,0.5)]";
          }

          if (isStart && isEnd) {
            cellStyles = "bg-slate-800 text-white font-bold rounded-full shadow-md";
          } else if (isStart) {
             // Start cap of range wrapper
            cellStyles = (range.end || isHoverPreview) 
                ? "bg-slate-800 text-white font-bold rounded-l-full shadow-md"
                : "bg-slate-800 text-white font-bold rounded-full shadow-md";
          } else if (isEnd) {
            cellStyles = "bg-slate-800 text-white font-bold rounded-r-full shadow-md";
          } else if (isBetween) {
            // Subtle marker/highlighter gradient spread texture routing to dynamic theme hooks
            cellStyles = `bg-gradient-to-r ${getThemeGradient()} text-[#FFFFFF] font-bold rounded-none`;
          } else if (isHoverPreview) {
            // Soft ghost marker texture ahead of cursor
            cellStyles = "bg-gray-50/80 text-gray-600 font-medium rounded-none border-y border-dashed border-gray-200";
          }

          const monthDayKey = format(day, 'MM-dd');
          const event = specialEvents[monthDayKey];
          const isFocusedByKeyboard = focusedDate && isSameDay(day, focusedDate);

          return (
            <div
              key={day.toISOString()}
              onClick={() => handleDateClick(day)}
              onMouseEnter={() => setHoveredDate(day)}
              className={`
                relative flex items-center justify-center 
                h-full w-full max-h-[80px]
                transition-all duration-200 ease-in-out cursor-pointer
                active:scale-[0.97] touch-manipulation
                ${isFocusedByKeyboard && !isStart && !isEnd && !isBetween ? 'ring-2 ring-gray-300 z-10 rounded-md' : ''}
                ${cellStyles}
              `}
            >
              {/* Event Tooltip Hover Portal */}
              {event && hoveredDate && isSameDay(day, hoveredDate) && (
                <div className="absolute -top-8 bg-gray-800 text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded shadow-lg whitespace-nowrap z-50 pointer-events-none animate-in fade-in zoom-in-95 duration-100 print:hidden">
                  {event.name}
                </div>
              )}

              <span className="text-sm md:text-base relative z-10">{format(day, 'd')}</span>
              
              {/* Contextual Event Dot Indicators */}
              {event && (
                <div className={`absolute bottom-2 md:bottom-2.5 w-1 h-1 md:w-1.5 md:h-1.5 rounded-full shadow-sm z-10 ${event.type === 'holiday' ? 'bg-yellow-400' : 'bg-purple-400'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
