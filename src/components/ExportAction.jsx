import React, { useState } from 'react';
import { Download, Share2, Copy, Check, Info, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

const TwitterIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function ExportAction({ canvasRef, activeMode, params, showToast }) {
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF007A', '#FFDE00', '#0C613A', '#FAF8E7']
    });
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const dataUrl = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    const filename = activeMode === 'PFP' 
      ? `HHGoa_2026_PFP_Frame_${Date.now()}.png` 
      : `HHGoa_2026_Builder_Card_${Date.now()}.png`;

    link.download = filename;
    link.href = dataUrl;
    link.click();

    triggerConfetti();
    showToast(`✅ Saved ${filename} to Downloads!`);
  };

  const handleCopyClipboard = async () => {
    if (!canvasRef.current) return false;
    try {
      const canvas = canvasRef.current;
      return new Promise((resolve) => {
        canvas.toBlob(async (blob) => {
          if (!blob) return resolve(false);
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob })
            ]);
            setCopied(true);
            showToast("📋 Graphic copied to clipboard!");
            setTimeout(() => setCopied(false), 2500);
            resolve(true);
          } catch (e) {
            resolve(false);
          }
        }, 'image/png');
      });
    } catch (err) {
      return false;
    }
  };

  const handleShareToX = async () => {
    // 1. Download image locally
    handleDownload();

    // 2. Try copying to clipboard
    await handleCopyClipboard();

    // 3. Prepare tweet text
    const modeText = activeMode === 'PFP' ? 'PFP Frame' : 'Builder ID Card';
    const builderTitle = params.builderTitle ? `"${params.builderTitle}"` : 'Builder';
    const nameStr = params.name ? ` - ${params.name}` : '';

    const tweetText = `Just generated my official Hacker House Goa 2026 ${modeText}${nameStr}! 🌴🔥 Ready to hack in paradise! 🚀\n\nTitle: ${builderTitle}\n\nJoin the sangam in Goa 2026! 🌊\n\n#FrameInGoa @HackerHouseGoa`;

    const shareUrl = `https://x.com/intent/post?text=${encodeURIComponent(tweetText)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
    setShowShareModal(true);
  };

  return (
    <div className="apple-card p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-gray-300 pb-2.5">
        <h2 className="font-header text-[#111111] text-xs font-bold tracking-wider flex items-center gap-1.5 uppercase">
          <Share2 className="w-4 h-4 text-[#FF007A]" /> EXPORT & SHARE
        </h2>
        <span className="font-mono text-[11px] font-bold text-[#FF007A] bg-[#FFDE00]/40 px-2.5 py-0.5 rounded-[6px] border border-[#111111]/20">
          #FrameInGoa
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {/* DOWNLOAD BUTTON */}
        <button
          onClick={handleDownload}
          className="neo-button neo-button-magenta py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-2 apple-interactive"
        >
          <Download className="w-4 h-4" /> DOWNLOAD PNG
        </button>

        {/* COPY TO CLIPBOARD */}
        <button
          onClick={handleCopyClipboard}
          className="neo-button neo-button-green py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-2 apple-interactive"
        >
          {copied ? <Check className="w-4 h-4 text-[#FFDE00]" /> : <Copy className="w-4 h-4" />}
          {copied ? "COPIED!" : "COPY IMAGE"}
        </button>

        {/* SHARE TO X BUTTON */}
        <button
          onClick={handleShareToX}
          className="neo-button bg-[#111111] text-[#FFDE00] hover:bg-black py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-2 border-[1.5px] border-[#111111] apple-interactive"
        >
          <TwitterIcon className="w-4 h-4 text-[#FF007A]" /> SHARE TO X
        </button>
      </div>

      {/* Sleek integrated tip line & Source Asset link */}
      <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-gray-700">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#FF007A] shrink-0" />
          <span>Ensure your X post includes <strong>#FrameInGoa</strong></span>
        </div>
        <a 
          href="/builder-id-bg.png" 
          download="HackerHouse_Goa_ID_Card_Background_Source.png"
          target="_blank"
          rel="noreferrer"
          className="text-[#0C613A] hover:text-[#FF007A] font-bold underline flex items-center gap-1 shrink-0"
        >
          Download Artwork Template <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* SHARE INSTRUCTIONS MODAL */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="apple-card max-w-md w-full p-6 space-y-4 shadow-[8px_8px_0_#111111] animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#111111] pb-2.5">
              <h3 className="font-header text-[#111111] text-sm font-bold flex items-center gap-2">
                <TwitterIcon className="w-5 h-5 text-[#FF007A]" /> ATTACH GRAPHIC TO X POST
              </h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="w-7 h-7 rounded-[8px] bg-[#FFDE00] border-[1.5px] border-[#111111] font-mono font-bold flex items-center justify-center apple-interactive"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-3 bg-white border-[1.5px] border-[#111111] rounded-[10px] space-y-1">
                <p className="font-bold text-[#0C613A]">1. Graphic Saved & Copied!</p>
                <p className="text-[11px] text-gray-600">Your PNG graphic has been downloaded AND copied to your clipboard.</p>
              </div>

              <div className="p-3 bg-[#FFDE00] border-[1.5px] border-[#111111] rounded-[10px] space-y-1">
                <p className="font-bold text-[#111111]">2. Press Ctrl+V (or Cmd+V) on X</p>
                <p className="text-[11px] text-[#111111]">Browser security requires attaching the image manually. Simply press <strong>Ctrl+V / Cmd+V</strong> in the open X window, or click the photo icon and select the downloaded file!</p>
              </div>

              <div className="p-2.5 bg-[#FF007A] text-white border-[1.5px] border-[#111111] rounded-[10px] font-bold text-center text-[11px]">
                Hashtag #FrameInGoa is pre-filled in your post!
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={handleShareToX}
                className="neo-button neo-button-magenta flex-1 py-2 text-xs apple-interactive"
              >
                <ExternalLink className="w-3.5 h-3.5" /> RE-OPEN TWEET WINDOW
              </button>

              <button
                onClick={() => setShowShareModal(false)}
                className="neo-button neo-button-outline py-2 text-xs px-3 apple-interactive"
              >
                DONE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
