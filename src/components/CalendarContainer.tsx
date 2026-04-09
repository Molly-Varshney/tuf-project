import React, { useState, useEffect } from 'react';
import { addMonths, subMonths } from 'date-fns';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import type { DateRange } from './CalendarGrid';
import NotesSidebar from './NotesSidebar';
import { motion, AnimatePresence } from 'framer-motion';

const monthSeeds: Record<number, string> = {
  0: "winter_mountains",
  1: "spring_wildflowers",
  2: "morning_landscape",
  3: "sunny_hills",
  4: "desert_sand",
  5: "dry_valley",
  6: "rain_forest",
  7: "lush_green_trees",
  8: "dark_clouds",
  9: "diwali_lights_sparkle",
  10: "festival_night",
  11: "snowy_winter"
};

const getImageUrl = (monthIndex: number): string => {
  return `https://picsum.photos/seed/${monthSeeds[monthIndex]}/1600/900`;
};

const HeroImage = ({ monthIndex }: { monthIndex: number }) => {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const targetSrc = getImageUrl(monthIndex);

  return (
    <>
      <style>{`
        @keyframes subtle-pan {
          from { transform: scale(1) translateX(0); }
          to { transform: scale(1.08) translateX(-10px); }
        }
        .animate-subtle-pan {
          animation: subtle-pan 20s infinite alternate ease-in-out;
        }
      `}</style>
      
      <img src={targetSrc} style={{ display: 'none' }} onLoad={() => setLoadedSrc(targetSrc)} alt="preload" />

      <AnimatePresence>
        {loadedSrc && (
          <motion.img
            key={loadedSrc}
            src={loadedSrc}
            alt="calendar hero"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover animate-subtle-pan z-0"
          />
        )}
      </AnimatePresence>
    </>
  );
};

const CalendarContainer: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    setRange({ start: null, end: null });
  }, [currentMonth]);

  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  return (
    <div className="relative w-full h-auto md:h-full max-h-none md:max-h-[95vh] lg:max-h-[85vh] bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 flex flex-col overflow-visible md:overflow-hidden">
      
      <div className="flex flex-col flex-1 min-h-0 w-full h-full md:grid md:grid-cols-5">
        
        {/* Left Section: Hero Image (2 cols) */}
        <div className="relative z-0 w-full h-full min-h-[400px] md:min-h-[500px] md:col-span-2 overflow-hidden bg-gray-900 md:rounded-l-2xl">
          <HeroImage monthIndex={currentMonth.getMonth()} />

          <div 
            className="absolute inset-0 z-10 pointer-events-none" 
            style={{ background: 'linear-gradient(to top right, rgba(0,0,0,0.6) 0%, transparent 40%)' }}
          />
          
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20 pointer-events-none">
            <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {currentMonth.toLocaleString('en-US', { month: 'long' })}
            </h2>
            <p className="text-sm md:text-base tracking-[0.3em] text-white mt-2 font-medium uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              {currentMonth.getFullYear()}
            </p>
          </div>
        </div>

        {/* Right Section: Calendar + Notes (3 cols, overlapping glassmorphism card) */}
        <div 
          className="relative z-10 w-full md:col-span-3 md:-ml-10 md:my-6 xl:my-8 p-5 sm:p-6 md:p-8 flex flex-col flex-1 min-h-0 gap-4 bg-white/90 rounded-2xl shadow-xl md:shadow-2xl ring-1 ring-black/5" 
          style={{ perspective: 1200, backdropFilter: 'saturate(150%) blur(12px)', WebkitBackdropFilter: 'saturate(150%) blur(12px)' }}
        >
          <CalendarHeader 
            currentMonth={currentMonth} 
            onNextMonth={handleNextMonth}
            onPrevMonth={handlePrevMonth}
            hasSelection={!!range.start}
            onClearSelection={() => setRange({ start: null, end: null })}
            onToggleSidebar={() => setIsSidebarOpen(true)}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentMonth.toISOString()}
              initial={{ opacity: 0.2, rotateY: 90, scale: 0.95, boxShadow: "-10px 0 20px rgba(0,0,0,0.15)" }}
              animate={{ opacity: 1, rotateY: 0, scale: 1, boxShadow: "0px 0 0px rgba(0,0,0,0)" }}
              exit={{ opacity: 0.2, rotateY: -90, scale: 0.95, boxShadow: "10px 0 20px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="flex-1 min-h-0 flex flex-col gap-4 w-full h-full origin-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="flex-none flex flex-col">
                <CalendarGrid 
                  currentMonth={currentMonth} 
                  range={range}
                  setRange={setRange}
                />
              </div>

              <div className="flex-1 min-h-0 overflow-hidden rounded-xl">
                <NotesPanel range={range} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <NotesSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onSelectNote={setRange} 
        currentMonth={currentMonth}
      />
    </div>
  );
};

export default CalendarContainer;
