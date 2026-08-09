import React, { useRef, useState } from 'react';
import { UploadCloud, Loader2, CheckCircle2 } from 'lucide-react';

export default function PhotoUploader({ onPhotoSelected, isConverting, photoName }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      onPhotoSelected(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onPhotoSelected(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp, image/heic, image/heif"
        className="hidden"
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`apple-card p-5 text-center cursor-pointer apple-interactive ${
          isDragging
            ? 'bg-[#FFDE00] border-[#FF007A] scale-[1.01]'
            : 'bg-white hover:bg-[#FAF8E7]'
        }`}
      >
        {isConverting ? (
          <div className="flex flex-col items-center justify-center py-2 gap-2 text-[#FF007A]">
            <Loader2 className="w-8 h-8 animate-spin" />
            <p className="font-mono font-bold text-xs">Converting image format...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="w-11 h-11 rounded-[12px] bg-[#FFDE00] border-[1.5px] border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111]">
              <UploadCloud className="w-5 h-5 text-[#FF007A]" />
            </div>

            <div>
              <h3 className="font-header font-bold text-sm text-[#111111]">
                {photoName ? (
                  <span className="flex items-center justify-center gap-1.5 text-[#0C613A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0C613A]" /> {photoName}
                  </span>
                ) : (
                  "DROP PHOTO HERE OR CLICK TO UPLOAD"
                )}
              </h3>
              <p className="font-mono text-[11px] text-gray-600 mt-0.5">
                Supports JPG, PNG, WEBP & iPhone HEIC • Instant 1-pass processing
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
