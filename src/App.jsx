import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import ModeSelector from './components/ModeSelector';
import PhotoUploader from './components/PhotoUploader';
import PresetsGallery from './components/PresetsGallery';
import CanvasEditor from './components/CanvasEditor';
import ControlsPanel from './components/ControlsPanel';
import ExportAction from './components/ExportAction';
import { loadImageFromFileOrUrl, SAMPLE_AVATARS } from './utils/imageHelpers';
import { getRandomTitle, generateSerialNo } from './utils/titleGenerator';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function App() {
  const canvasRef = useRef(null);
  const [activeMode, setActiveMode] = useState('PFP'); // 'PFP' | 'ID_CARD'
  const [imgObj, setImgObj] = useState(null);
  const [photoName, setPhotoName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Form & Canvas Parameters
  const [params, setParams] = useState({
    name: 'Aarav Sharma',
    handle: '@aarav_builder',
    role: 'Fullstack Dev',
    builderTitle: getRandomTitle(),
    serialNo: generateSerialNo(),
    zoom: 1,
    panX: 0,
    panY: 0,
    rotation: 0,
    flipH: false,
    filter: 'none',
    frameStyle: 'tropical',
    customBadge: 'BUILDER'
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  useEffect(() => {
    const defaultAvatar = SAMPLE_AVATARS[0];
    setIsLoading(true);
    loadImageFromFileOrUrl(defaultAvatar.url)
      .then((loadedImg) => {
        setImgObj(loadedImg);
        setPhotoName(defaultAvatar.label);
      })

      .catch((err) => console.error("Initial avatar load failed:", err))
      .finally(() => setIsLoading(false));
  }, []);

  const handlePhotoSelected = async (fileOrUrl) => {
    setIsLoading(true);
    try {
      const loadedImg = await loadImageFromFileOrUrl(fileOrUrl, (progressMsg) => {
        showToast(progressMsg);
      });
      setImgObj(loadedImg);
      if (typeof fileOrUrl !== 'string') {
        setPhotoName(fileOrUrl.name);
      }
      showToast("✨ Photo loaded!");
    } catch (err) {
      console.error("Photo processing error:", err);
      showToast("❌ Could not read photo format.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPreset = (preset) => {
    handlePhotoSelected(preset.url);
    setPhotoName(preset.name);
    setParams(prev => ({
      ...prev,
      name: preset.name,
      handle: preset.handle,
      role: preset.role
    }));
  };

  return (
    <div className="min-h-screen bg-[#0C613A] text-[#111111] flex flex-col font-sans selection:bg-[#FF007A] selection:text-white">
      {/* HEADER */}
      <Header />

      {/* MAIN 2-COLUMN ASYMMETRIC GRID LAYOUT */}
      <main className="max-w-7xl mx-auto px-4 py-6 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: STICKY HERO LIVE BADGE PREVIEW */}
          <div className="lg:col-span-5 lg:sticky lg:top-6 z-10 space-y-4">
            <CanvasEditor
              canvasRef={canvasRef}
              activeMode={activeMode}
              imgObj={imgObj}
              params={params}
              setParams={setParams}
              isLoading={isLoading}
            />
          </div>

          {/* RIGHT COLUMN: FLUID CONTROLS & SETTINGS */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Apple-Style Segmented Track Mode Toggle (Format A vs B) */}
            <ModeSelector activeMode={activeMode} setActiveMode={setActiveMode} />

            {/* Photo Uploader */}
            <PhotoUploader
              onPhotoSelected={handlePhotoSelected}
              isConverting={isLoading}
              photoName={photoName}
            />

            {/* Presets Gallery for 1-Click sample selection */}
            <PresetsGallery onSelectPreset={handleSelectPreset} />

            {/* Controls Panel (Segmented tabs for Builder Details & Adjustments) */}
            <ControlsPanel
              activeMode={activeMode}
              params={params}
              setParams={setParams}
            />

            {/* Export & Share Panel */}
            <ExportAction
              canvasRef={canvasRef}
              activeMode={activeMode}
              params={params}
              showToast={showToast}
            />
          </div>

        </div>

        {/* FOOTER BAR */}
        <footer className="mt-12 pt-6 border-t border-[#FAF8E7]/20 text-center text-xs font-mono text-[#FAF8E7] space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#FFDE00]" /> 100% Client-Side Processing</span>
            <span>•</span>
            <span className="text-[#FFDE00] font-bold">Hashtag: #FrameInGoa</span>
            <span>•</span>
            <span>Hacker House Goa 2026</span>
          </div>
        </footer>
      </main>

      {/* FLOATING TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="neo-toast">
          <Sparkles className="w-4 h-4 text-[#FF007A]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
