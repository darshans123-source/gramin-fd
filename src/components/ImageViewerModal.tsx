import React, { useState } from 'react';
import { X, ZoomIn, ZoomOut, Download, RotateCw, MapPin, Calendar, Image as ImageIcon } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface ImageViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl?: string;
  title?: string;
  locationInfo?: string;
  date?: string;
}

export default function ImageViewerModal({
  isOpen,
  onClose,
  imageUrl,
  title = 'Grievance Photo Proof',
  locationInfo,
  date
}: ImageViewerModalProps) {
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);

  if (!isOpen || !imageUrl) return null;

  const handleZoomIn = () => {
    soundFx.playClick();
    setScale(prev => Math.min(prev + 0.3, 3));
  };

  const handleZoomOut = () => {
    soundFx.playClick();
    setScale(prev => Math.max(prev - 0.3, 0.7));
  };

  const handleRotate = () => {
    soundFx.playClick();
    setRotation(prev => (prev + 90) % 360);
  };

  const handleDownload = () => {
    soundFx.playClick();
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `Gramin-Evidence-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-slate-950/90 backdrop-blur-lg flex flex-col justify-between p-4 sm:p-6 select-none animate-in fade-in duration-200">
      
      {/* Header controls */}
      <header className="flex items-center justify-between z-10 text-white pb-3 border-b border-white/10">
        <div>
          <h3 className="font-extrabold text-sm sm:text-base flex items-center gap-2">
            <ImageIcon size={18} className="text-[#4CAF50]" />
            <span>{title}</span>
          </h3>
          {locationInfo && (
            <p className="text-xs text-emerald-300 font-semibold flex items-center gap-1 mt-0.5">
              <MapPin size={12} /> {locationInfo} {date && `• ${date}`}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handleZoomIn} 
            className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
            title="Zoom In"
          >
            <ZoomIn size={18} />
          </button>
          <button 
            onClick={handleZoomOut} 
            className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
            title="Zoom Out"
          >
            <ZoomOut size={18} />
          </button>
          <button 
            onClick={handleRotate} 
            className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
            title="Rotate"
          >
            <RotateCw size={18} />
          </button>
          <button 
            onClick={handleDownload} 
            className="p-2 bg-[#0B5D3B] hover:bg-[#08482E] rounded-xl transition-all text-white font-extrabold text-xs flex items-center gap-1.5 px-3"
            title="Download Evidence Image"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Download</span>
          </button>
          <button 
            onClick={() => {
              soundFx.playClick();
              onClose();
            }} 
            className="p-2 bg-red-600/80 hover:bg-red-600 rounded-xl transition-all text-white ml-2"
            title="Close"
          >
            <X size={20} />
          </button>
        </div>
      </header>

      {/* Main Image Container */}
      <div className="flex-1 flex items-center justify-center overflow-hidden my-4 relative">
        <img
          src={imageUrl}
          alt={title}
          style={{
            transform: `scale(${scale}) rotate(${rotation}deg)`,
            transition: 'transform 0.2s ease-out'
          }}
          className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
        />

        {/* Watermark Overlay */}
        <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md border border-white/20 px-3.5 py-2 rounded-xl text-white text-[11px] font-bold pointer-events-none">
          <p className="text-[#4CAF50] font-black uppercase text-[9px] tracking-wider">Verified Official Evidence</p>
          <p>Govt. of Karnataka Gramin Portal</p>
        </div>
      </div>

      {/* Footer Instructions */}
      <footer className="text-center text-xs text-slate-400 font-semibold z-10">
        Use controls above to zoom, rotate, or download high-resolution photo evidence.
      </footer>
    </div>
  );
}
