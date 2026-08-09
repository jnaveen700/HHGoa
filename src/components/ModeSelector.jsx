import React from 'react';
import { UserCheck, IdCard } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ModeSelector({ activeMode, setActiveMode }) {
  return (
    <div className="w-full my-4">
      {/* Apple-style recessed track container */}
      <div className="bg-[#063B23] p-1.5 rounded-[16px] border-[1.5px] border-[#111111] shadow-[3px_3px_0_#111111] flex gap-1.5 relative">
        
        {/* Format A Option */}
        <button
          type="button"
          onClick={() => setActiveMode('PFP')}
          className="flex-1 py-2.5 px-3 rounded-[12px] font-mono font-bold text-xs md:text-sm relative z-10 transition-colors duration-200 flex items-center justify-center gap-2 select-none"
        >
          {activeMode === 'PFP' && (
            <motion.div
              layoutId="mode-pill-highlight"
              className="absolute inset-0 bg-[#FF007A] rounded-[12px] border-[1.5px] border-[#111111] shadow-[2px_2px_0_#111111] z-[-1]"
              transition={{ type: "spring", stiffness: 450, damping: 32 }}
            />
          )}
          <UserCheck className={`w-4 h-4 ${activeMode === 'PFP' ? 'text-white' : 'text-[#FAF8E7]'}`} />
          <span className={activeMode === 'PFP' ? 'text-white' : 'text-[#FAF8E7]'}>
            FORMAT A: PFP OVERLAY
          </span>
        </button>

        {/* Format B Option */}
        <button
          type="button"
          onClick={() => setActiveMode('ID_CARD')}
          className="flex-1 py-2.5 px-3 rounded-[12px] font-mono font-bold text-xs md:text-sm relative z-10 transition-colors duration-200 flex items-center justify-center gap-2 select-none"
        >
          {activeMode === 'ID_CARD' && (
            <motion.div
              layoutId="mode-pill-highlight"
              className="absolute inset-0 bg-[#FF007A] rounded-[12px] border-[1.5px] border-[#111111] shadow-[2px_2px_0_#111111] z-[-1]"
              transition={{ type: "spring", stiffness: 450, damping: 32 }}
            />
          )}
          <IdCard className={`w-4 h-4 ${activeMode === 'ID_CARD' ? 'text-white' : 'text-[#FAF8E7]'}`} />
          <span className={activeMode === 'ID_CARD' ? 'text-white' : 'text-[#FAF8E7]'}>
            FORMAT B: BUILDER ID CARD
          </span>
        </button>
      </div>
    </div>
  );
}
