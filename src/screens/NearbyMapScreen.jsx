import React from 'react';
import { Search, SlidersHorizontal, MapPin, ChevronLeft } from 'lucide-react';

export default function NearbyMapScreen({ onNavigate }) {
  return (
    <div className="flex flex-col h-full bg-[#E2E8F0] relative overflow-hidden">
      
      {/* Background Map Image Mock */}
      <img 
        src="/ust_map.png" 
        alt="Map background" 
        className="absolute inset-0 w-full h-full object-cover opacity-90"
        onError={(e) => {
           e.target.onerror = null; 
           e.target.src = "https://placehold.co/400x800/E2E8F0/A0AEC0?text=Map+View";
        }}
      />

      {/* Header Overlay */}
      <div className="absolute top-0 left-0 right-0 p-4 z-10 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('home')}
            className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center active:scale-95"
          >
            <ChevronLeft className="text-gray-700" size={24} />
          </button>
          <div className="flex-1 h-12 bg-white rounded-2xl shadow-md flex items-center px-4 gap-2">
            <Search className="text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for places, food..." 
              className="flex-1 bg-transparent border-none outline-none text-sm font-medium"
            />
          </div>
          <button className="w-12 h-12 bg-[#FF8A00] rounded-2xl shadow-md flex items-center justify-center text-white active:scale-95">
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Mock Map Pins */}
      <div className="absolute top-[40%] left-[30%] -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer">
        <MapPinMarker active />
      </div>
      <div className="absolute top-[60%] left-[60%] -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer">
        <MapPinMarker />
      </div>
      <div className="absolute top-[30%] left-[70%] -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer">
        <MapPinMarker />
      </div>

      {/* Bottom Restaurant Card */}
      <div className="absolute bottom-24 left-4 right-4 z-10">
        <div 
          onClick={() => onNavigate('restaurantDetail')}
          className="bg-white rounded-3xl p-4 shadow-xl border border-gray-100 flex items-center gap-4 cursor-pointer active:scale-95 transition-transform"
        >
          <div className="w-20 h-20 rounded-2xl bg-gray-200 overflow-hidden shrink-0">
            <img 
              src="/dimsum.png" 
              alt="Dimsum Treats" 
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = "https://placehold.co/150x150/FFD/FFA?text=Food" }}
            />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-gray-800 leading-tight">Dimsum Treats</h3>
            <p className="text-[10px] text-gray-500 font-medium leading-relaxed mt-0.5 max-w-[200px] truncate">
              Dapitan St, Sampaloc, Manila, 1008...
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-bold text-amber-500">4.4 ★</span>
              <span className="text-[10px] text-gray-400 font-medium font-mono">(320)</span>
            </div>
            <div className="bg-green-100 text-green-700 px-2 py-0.5 rounded-md text-[10px] font-bold mt-2 inline-block">
              Open now
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

function MapPinMarker({ active }) {
  return (
    <div className="relative group">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg ${active ? 'bg-[#FF8A00] scale-110' : 'bg-white text-gray-500 border border-gray-200'}`}>
        <MapPin size={18} className={active ? '' : 'text-gray-400'} />
      </div>
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-2 h-2 bg-black/20 rounded-full blur-[2px]"></div>
    </div>
  );
}
