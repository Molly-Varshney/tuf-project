import React from 'react';
import { motion } from 'framer-motion';

interface CalendarBindingProps {
  currentMonth: Date;
}

const CalendarBinding: React.FC<CalendarBindingProps> = ({ currentMonth }) => {
  return (
    <div className="absolute top-0 left-0 w-full z-20 pointer-events-none">
      {/* Optional Paper Edge Highlight (Simulating light hitting paper top edge) */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/40 z-10" />

      {/* Fold / Hinge Line */}
      <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-b from-black/20 to-transparent z-0" />

      {/* Central Hanger Hole + Nail */}
      <motion.div 
        key={`hole-${currentMonth.toISOString()}`}
        initial={{ scale: 0.9, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-black/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] z-10 flex justify-center items-start"
      >
        {/* Nail head */}
        <div className="relative w-2 h-2 sm:w-2.5 sm:h-2.5 mt-[1px] sm:mt-[2px] rounded-full bg-gradient-to-br from-slate-200 to-slate-500 shadow-[1px_2px_3px_rgba(0,0,0,0.5)]">
          {/* Highlight dot for 3D metallic volume */}
          <div className="absolute top-[1px] left-[1px] sm:top-[2px] sm:left-[2px] w-[2px] h-[2px] bg-white rounded-full opacity-90" />
        </div>
      </motion.div>
    </div>
  );
};

export default CalendarBinding;
