import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full bg-[#0C613A] border-b-[1.5px] border-[#111111] px-4 py-4 shadow-[0_4px_0_#111111] relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand Devanagari Title + English Subheader (Rests cleanly against the left edge) */}
        <div className="flex flex-col justify-center text-center sm:text-left">
          {/* Top Line: Devanagari Brand Title */}
          <div className="flex items-center justify-center sm:justify-start gap-2 leading-tight">
            <span className="hindi-hero text-xl md:text-2xl font-extrabold tracking-wide">
              हैकर हाउस गोवा
            </span>
            <span className="font-mono text-xs font-bold text-[#FFDE00] bg-[#063B23] px-2 py-0.5 rounded-[6px] border border-[#111111]/30">
              2026
            </span>
          </div>

          {/* Distinct Vertical Spacing & Clean Monospace Subheader */}
          <h1 className="font-mono text-[#FAF8E7] text-[11px] md:text-xs font-bold tracking-widest uppercase mt-1.5 opacity-90">
            BUILDER GRAPHIC GENERATOR
          </h1>
        </div>

        {/* Compact Event Date, Location & Form Link */}
        <div className="flex items-center gap-3">
          <div className="font-mono text-xs font-bold text-[#FAF8E7] bg-[#063B23] px-3 py-1.5 rounded-[10px] border-[1.5px] border-[#111111] flex items-center gap-2 shadow-[2px_2px_0_#111111]">
            <span>OCT 14-18, 2026</span>
            <span>•</span>
            <span className="text-[#FFDE00]">GOA, INDIA 🇮🇳</span>
          </div>
          
          <a 
            href="https://forms.gle/jM5hTaGvsrfEfixPA" 
            target="_blank" 
            rel="noreferrer"
            className="neo-button neo-button-magenta text-xs py-1.5 px-3 flex items-center gap-1 shrink-0 apple-interactive"
          >
            Submit Form <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </header>
  );
}
