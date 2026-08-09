import React from 'react';
import { SAMPLE_AVATARS } from '../utils/imageHelpers';
import { Sparkles } from 'lucide-react';

export default function PresetsGallery({ onSelectPreset }) {
  return (
    <div className="w-full">
      <div className="flex items-center gap-1.5 mb-2">
        <Sparkles className="w-3.5 h-3.5 text-[#FFDE00]" />
        <span className="font-mono text-[11px] font-bold text-[#FAF8E7] uppercase tracking-wider">
          Sample Avatars (1-Click Preview):
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {SAMPLE_AVATARS.map((avatar) => (
          <button
            key={avatar.id}
            onClick={() => onSelectPreset(avatar)}
            className="apple-card p-2 bg-white hover:bg-[#FFDE00]/30 transition-all flex flex-col items-center text-center gap-1.5 group apple-interactive"
          >
            <img
              src={avatar.url}
              alt={avatar.label}
              className="w-10 h-10 md:w-12 md:h-12 rounded-[10px] object-cover border-[1.5px] border-[#111111] group-hover:scale-105 transition-transform bg-[#063B23]/10"
              crossOrigin="anonymous"
            />
            <span className="font-mono text-[10px] font-bold text-[#111111] truncate w-full">
              {avatar.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
