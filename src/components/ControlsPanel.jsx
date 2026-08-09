import React, { useState } from 'react';
import { 
  Dices, RotateCw, FlipHorizontal, ZoomIn, 
  Palette, User, AtSign, Briefcase, Award, Frame, Sliders
} from 'lucide-react';
import { motion } from 'framer-motion';
import { STACK_ROLES, getRandomTitle } from '../utils/titleGenerator';

export default function ControlsPanel({ 
  activeMode, 
  params, 
  setParams 
}) {
  const [activeTab, setActiveTab] = useState('DETAILS'); // 'DETAILS' | 'ADJUST'

  const handleChange = (key, value) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  const handleRandomizeTitle = () => {
    handleChange('builderTitle', getRandomTitle());
  };

  return (
    <div className="apple-card p-6 space-y-5">
      
      {/* APPLE-STYLE SEGMENTED TOGGLE TRACK */}
      <div className="bg-[#063B23] p-1 rounded-[14px] border-[1.5px] border-[#111111] shadow-[2px_2px_0_#111111] flex gap-1 relative">
        
        {/* Tab 1 */}
        <button
          type="button"
          onClick={() => setActiveTab('DETAILS')}
          className="flex-1 py-2 px-3 rounded-[10px] font-mono font-bold text-xs md:text-sm relative z-10 transition-colors duration-200 flex items-center justify-center gap-1.5 select-none"
        >
          {activeTab === 'DETAILS' && (
            <motion.div
              layoutId="control-tab-highlight"
              className="absolute inset-0 bg-[#FF007A] rounded-[10px] border-[1.5px] border-[#111111] shadow-[2px_2px_0_#111111] z-[-1]"
              transition={{ type: "spring", stiffness: 450, damping: 32 }}
            />
          )}
          {activeMode === 'ID_CARD' ? <User className="w-4 h-4 text-white" /> : <Frame className="w-4 h-4 text-white" />}
          <span className={activeTab === 'DETAILS' ? 'text-white' : 'text-[#FAF8E7]'}>
            {activeMode === 'ID_CARD' ? '1. BUILDER DETAILS' : '1. FRAME STYLE'}
          </span>
        </button>

        {/* Tab 2 */}
        <button
          type="button"
          onClick={() => setActiveTab('ADJUST')}
          className="flex-1 py-2 px-3 rounded-[10px] font-mono font-bold text-xs md:text-sm relative z-10 transition-colors duration-200 flex items-center justify-center gap-1.5 select-none"
        >
          {activeTab === 'ADJUST' && (
            <motion.div
              layoutId="control-tab-highlight"
              className="absolute inset-0 bg-[#FF007A] rounded-[10px] border-[1.5px] border-[#111111] shadow-[2px_2px_0_#111111] z-[-1]"
              transition={{ type: "spring", stiffness: 450, damping: 32 }}
            />
          )}
          <Sliders className={`w-4 h-4 ${activeTab === 'ADJUST' ? 'text-white' : 'text-[#FAF8E7]'}`} />
          <span className={activeTab === 'ADJUST' ? 'text-white' : 'text-[#FAF8E7]'}>
            2. PHOTO ADJUSTMENTS
          </span>
        </button>
      </div>

      {/* TAB 1: BUILDER DETAILS OR FRAME STYLE */}
      {activeTab === 'DETAILS' && (
        <div className="space-y-4 pt-1">
          {/* FORMAT B DETAILS */}
          {activeMode === 'ID_CARD' && (
            <div className="space-y-3.5">
              {/* Full Name */}
              <div>
                <label className="block font-mono text-xs font-bold text-[#111111] mb-1">
                  BUILDER NAME
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={params.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="e.g. Satoshi Nakamoto"
                    className="apple-input pl-10"
                  />
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* X / Twitter Handle */}
              <div>
                <label className="block font-mono text-xs font-bold text-[#111111] mb-1">
                  X / TWITTER HANDLE
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={params.handle}
                    onChange={(e) => handleChange('handle', e.target.value)}
                    placeholder="e.g. @satoshi"
                    className="apple-input pl-10"
                  />
                  <AtSign className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Primary Stack / Role */}
              <div>
                <label className="block font-mono text-xs font-bold text-[#111111] mb-1">
                  PRIMARY STACK / ROLE
                </label>
                <div className="relative">
                  <select
                    value={params.role}
                    onChange={(e) => handleChange('role', e.target.value)}
                    className="apple-select pl-10"
                  >
                    {STACK_ROLES.map((role, i) => (
                      <option key={i} value={role}>{role}</option>
                    ))}
                  </select>
                  <Briefcase className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Builder Title & Randomizer Button */}
              <div>
                <label className="block font-mono text-xs font-bold text-[#111111] mb-1 flex items-center justify-between">
                  <span>GENERATED BUILDER TITLE</span>
                  <span className="text-[10px] text-[#FF007A] font-normal">Click 🎲 to reroll</span>
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={params.builderTitle}
                      onChange={(e) => handleChange('builderTitle', e.target.value)}
                      placeholder="e.g. Protocol Alchemist"
                      className="apple-input pl-10 font-bold text-[#0C613A]"
                    />
                    <Award className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  </div>
                  <button
                    type="button"
                    onClick={handleRandomizeTitle}
                    className="neo-button neo-button-magenta p-2 shrink-0 apple-interactive"
                    title="Generate Random Builder Title"
                  >
                    <Dices className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* FORMAT A FRAME STYLES */}
          {activeMode === 'PFP' && (
            <div className="space-y-3.5">
              <label className="block font-mono text-xs font-bold text-[#0C613A] uppercase tracking-wider">
                SELECT FRAME OVERLAY
              </label>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'tropical', name: '🌴 Tropical Neo', label: 'Forest Green' },
                  { id: 'neon', name: '⚡ Neon Devanagari', label: 'Hot Pink' },
                  { id: 'pirate', name: '🏴‍☠️ DeFi Pirate', label: 'Beach Vibe' },
                  { id: 'matrix', name: '💻 Code Matrix', label: 'Mono Tech' }
                ].map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => handleChange('frameStyle', style.id)}
                    className={`p-2.5 rounded-[10px] border-[1.5px] border-[#111111] text-left transition-all apple-interactive ${
                      params.frameStyle === style.id
                        ? 'bg-[#FF007A] text-white shadow-[2px_2px_0_#111111] font-bold'
                        : 'bg-white text-[#111111] hover:bg-[#FFDE00]'
                    }`}
                  >
                    <div className="font-mono text-xs">{style.name}</div>
                    <div className="text-[9px] opacity-80 mt-0.5">{style.label}</div>
                  </button>
                ))}
              </div>

              {/* Custom Badge Text */}
              <div className="pt-2">
                <label className="block font-mono text-xs font-bold text-[#111111] mb-1">
                  CUSTOM OVERLAY BADGE
                </label>
                <input
                  type="text"
                  value={params.customBadge}
                  onChange={(e) => handleChange('customBadge', e.target.value)}
                  placeholder="e.g. BUILDER, CORE DEV, DEGEN"
                  className="apple-input uppercase"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PHOTO ADJUSTMENTS */}
      {activeTab === 'ADJUST' && (
        <div className="space-y-4 pt-1">
          
          {/* Zoom Slider */}
          <div>
            <div className="flex justify-between font-mono text-xs font-bold mb-1">
              <span>ZOOM SCALE</span>
              <span className="text-[#FF007A] font-bold">{Math.round(params.zoom * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.05"
              value={params.zoom}
              onChange={(e) => handleChange('zoom', parseFloat(e.target.value))}
              className="w-full h-1.5 rounded-lg cursor-pointer"
            />
          </div>

          {/* Pan X and Pan Y */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between font-mono text-xs font-bold mb-1">
                <span>PAN HORIZ</span>
                <span className="text-gray-600">{params.panX}px</span>
              </div>
              <input
                type="range"
                min="-400"
                max="400"
                step="5"
                value={params.panX}
                onChange={(e) => handleChange('panX', parseInt(e.target.value))}
                className="w-full h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-xs font-bold mb-1">
                <span>PAN VERT</span>
                <span className="text-gray-600">{params.panY}px</span>
              </div>
              <input
                type="range"
                min="-400"
                max="400"
                step="5"
                value={params.panY}
                onChange={(e) => handleChange('panY', parseInt(e.target.value))}
                className="w-full h-1.5 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Compact Rotate & Flip Controls */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleChange('rotation', (params.rotation + 90) % 360)}
              className="neo-button neo-button-outline text-xs py-2 px-3 flex-1 apple-interactive"
            >
              <RotateCw className="w-3.5 h-3.5" /> Rotate 90°
            </button>

            <button
              type="button"
              onClick={() => handleChange('flipH', !params.flipH)}
              className={`neo-button text-xs py-2 px-3 flex-1 apple-interactive ${
                params.flipH ? 'neo-button-magenta' : 'neo-button-outline'
              }`}
            >
              <FlipHorizontal className="w-3.5 h-3.5" /> Flip Image
            </button>
          </div>

          {/* Color Filter Pills */}
          <div className="pt-2 border-t border-gray-300">
            <label className="block font-mono text-xs font-bold text-[#0C613A] uppercase mb-2">
              PHOTO FILTER
            </label>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'none', label: 'NORMAL' },
                { id: 'vivid', label: 'VIVID' },
                { id: 'warm', label: 'SUNSET' },
                { id: 'cyber', label: 'CYBER PINK' },
                { id: 'bw', label: 'B&W' }
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleChange('filter', f.id)}
                  className={`px-3 py-1 rounded-[8px] border-[1.5px] border-[#111111] font-mono text-[10px] font-bold transition-all apple-interactive ${
                    params.filter === f.id
                      ? 'bg-[#FF007A] text-white shadow-[2px_2px_0_#111111]'
                      : 'bg-white text-[#111111] hover:bg-[#FFDE00]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
