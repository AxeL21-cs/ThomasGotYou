import React from 'react';

export default function PhoneFrame({ children, isTutorial }) {
  return (
    <div className="w-full h-screen bg-[#E2E8F0] flex items-center justify-center p-4">
      {/* Phone container - Enforcing strict aspect ratio and fixed size so screens never warp */}
      <div className="relative h-[95vh] max-h-[852px] aspect-[393/852] shrink-0 bg-[var(--color-background)] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border-[6px] border-white ring-1 ring-gray-200">
        
        {/* Dynamic Island / Top Notch mock */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-black rounded-b-3xl z-50 flex items-center justify-center">
          <div className="w-16 h-2 bg-[#1f1f1f] rounded-full"></div>
        </div>

        {/* Status bar mock */}
        <div className={`absolute top-2 right-6 z-50 flex gap-2 ${isTutorial ? 'text-black' : ''}`}>
          <div className="w-4 h-4 rounded-full bg-black/20"></div>
          <div className="w-4 h-4 rounded-full bg-black/20"></div>
        </div>
        <div className="absolute top-2 left-6 z-50 text-xs font-semibold text-black">
          9:41
        </div>

        {/* Scrollable content area */}
        <div className={`flex-1 overflow-y-auto no-scrollbar h-full relative ${isTutorial ? '' : 'pt-12 pb-24'}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
