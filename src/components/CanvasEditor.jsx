import React, { useEffect, useRef, useState } from 'react';
import { renderPfpFrame, renderBuilderIdCard } from '../utils/canvasRenderer';
import { Move, Loader2, RotateCcw } from 'lucide-react';

export default function CanvasEditor({
  canvasRef,
  activeMode,
  imgObj,
  params,
  setParams,
  isLoading
}) {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Render canvas whenever inputs update
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    async function draw() {
      if (activeMode === 'PFP') {
        await renderPfpFrame(canvas, imgObj, params);
      } else {
        await renderBuilderIdCard(canvas, imgObj, params);
      }
    }

    draw();
  }, [activeMode, imgObj, params]);

  // Touch & Mouse Drag Handling
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - params.panX, y: e.clientY - params.panY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const newPanX = Math.round(e.clientX - dragStart.x);
    const newPanY = Math.round(e.clientY - dragStart.y);
    setParams(prev => ({
      ...prev,
      panX: Math.max(-400, Math.min(400, newPanX)),
      panY: Math.max(-400, Math.min(400, newPanY))
    }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      const touch = e.touches[0];
      setDragStart({ x: touch.clientX - params.panX, y: touch.clientY - params.panY });
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const newPanX = Math.round(touch.clientX - dragStart.x);
    const newPanY = Math.round(touch.clientY - dragStart.y);
    setParams(prev => ({
      ...prev,
      panX: Math.max(-400, Math.min(400, newPanX)),
      panY: Math.max(-400, Math.min(400, newPanY))
    }));
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const zoomDelta = e.deltaY < 0 ? 0.05 : -0.05;
    setParams(prev => ({
      ...prev,
      zoom: Math.max(0.5, Math.min(3, parseFloat((prev.zoom + zoomDelta).toFixed(2))))
    }));
  };

  const handleResetAlignment = () => {
    setParams(prev => ({
      ...prev,
      zoom: 1,
      panX: 0,
      panY: 0,
      rotation: 0,
      flipH: false
    }));
  };

  return (
    <div className="w-full flex flex-col items-center justify-center space-y-4">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between w-full px-1">
        <h2 className="font-header text-xs font-bold text-[#0C613A] tracking-wider uppercase">
          LIVE {activeMode === 'PFP' ? 'PFP OVERLAY' : 'BUILDER BADGE'} PREVIEW
        </h2>

        <button
          onClick={handleResetAlignment}
          className="font-mono text-[10px] font-bold text-[#111111] bg-[#FFDE00] hover:bg-yellow-400 px-2.5 py-1 rounded-[8px] border-[1.5px] border-[#111111] flex items-center gap-1 shadow-[2px_2px_0_#111111] apple-interactive"
          title="Reset position and scale"
        >
          <RotateCcw className="w-3 h-3" /> RESET POS
        </button>
      </div>

      {/* Prominent Hero Canvas Wrapper with Sticky Positioning */}
      <div className="p-6 bg-[#063B23] rounded-[16px] border-[1.5px] border-[#111111] shadow-[6px_6px_0_#111111] flex items-center justify-center w-full relative">
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
          onWheel={handleWheel}
          className={`canvas-wrapper relative cursor-grab active:cursor-grabbing max-w-full transition-all duration-300 ${
            activeMode === 'PFP' ? 'w-[320px] h-[320px] sm:w-[380px] sm:h-[380px]' : 'w-[290px] h-[406px] sm:w-[350px] sm:h-[490px]'
          }`}
        >
          {isLoading && (
            <div className="absolute inset-0 bg-black/60 z-20 flex items-center justify-center text-[#FFDE00] font-mono font-bold text-sm">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          )}

          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain shadow-2xl transition-opacity duration-150"
          />

          {/* Drag Hint Overlay */}
          <div className="absolute bottom-2.5 left-2.5 bg-[#111111]/85 text-white font-mono text-[10px] px-2 py-0.5 rounded-[6px] flex items-center gap-1 backdrop-blur-sm pointer-events-none border border-white/20">
            <Move className="w-3 h-3 text-[#FFDE00]" /> Drag photo to align
          </div>
        </div>
      </div>
    </div>
  );
}
