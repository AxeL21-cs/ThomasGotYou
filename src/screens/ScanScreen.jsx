import React, { useState } from 'react';
import { Camera, Image as ImageIcon, Zap, Upload, X } from 'lucide-react';

export default function ScanScreen({ onNavigate }) {
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      onNavigate('scanResult'); // mock transition to scan result
    }, 2000);
  };

  return (
    <div className="relative flex flex-col h-full bg-black">
      
      {/* Background Camera Preview Mock */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/chicken breast.png" 
          alt="Camera Preview" 
          className="w-full h-full object-cover opacity-80"
          onError={(e) => {
             e.target.onerror = null; 
             e.target.src = "https://placehold.co/400x800/111/FFF?text=Camera+View";
          }}
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60"></div>
      </div>

      {/* Header Area */}
      <div className="relative z-10 flex flex-col items-center pt-8">
        <h1 className="text-white text-xl font-bold tracking-widest flex items-center gap-2">
          <SparklesIcon /> THOMAS SCAN <SparklesIcon />
        </h1>
        <p className="text-white/80 text-sm mt-1">Point at your food</p>
      </div>

      {/* Camera Frame Guide */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full aspect-square border-2 border-white/30 relative flex items-center justify-center rounded-3xl">
          {/* Framer corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-3xl"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-3xl"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-3xl"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-3xl"></div>
          
          {scanning && (
            <div className="bg-[#FF8A00] text-white px-4 py-1.5 rounded-full text-xs font-bold animate-pulse shadow-lg">
              Scanning in progress...
            </div>
          )}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 pb-20 px-6 flex items-center justify-between">
        
        {/* Upload / Gallery */}
        <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 active:scale-90 transition-transform">
          <ImageIcon size={20} />
        </button>

        {/* Shutter Button */}
        <button 
          onClick={handleScan}
          disabled={scanning}
          className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center p-2 border border-white/30"
        >
          <div className="w-full h-full bg-white rounded-full active:scale-90 transition-transform shadow-lg"></div>
        </button>

        {/* Flash Toggle */}
        <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 active:scale-90 transition-transform">
          <Zap size={20} />
        </button>
      </div>

      {/* Loading Modal / Toast */}
      {scanning && (
        <div className="absolute bottom-6 left-4 right-4 bg-white rounded-2xl p-4 shadow-2xl flex items-center gap-4 z-50 transform animate-bounce">
          <div className="w-10 h-10 rounded-full bg-[#FFF6EC] flex items-center justify-center text-2xl shrink-0 border border-[#FF8A00]/20">
            🐯
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">Hang tight!</p>
            <p className="text-xs text-gray-500">Thomas is analyzing the nutrition for you...</p>
          </div>
        </div>
      )}

      {/* Close button top left */}
      <button 
        onClick={() => onNavigate('home')}
        className="absolute top-6 left-4 w-10 h-10 bg-black/40 rounded-full backdrop-blur-md flex items-center justify-center text-white z-50">
        <X size={20} />
      </button>

    </div>
  );
}

function SparklesIcon() {
  return <span className="text-[#FF8A00]">✨</span>;
}
