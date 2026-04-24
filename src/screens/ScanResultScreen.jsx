import React from 'react';
import { ChevronLeft, Info, CheckCircle2 } from 'lucide-react';

export default function ScanResultScreen({ onNavigate }) {
  return (
    <div className="flex flex-col h-full bg-[var(--color-background)] px-5">
      
      {/* Header */}
      <div className="flex items-center gap-3 pt-6 pb-2">
        <button 
          onClick={() => onNavigate('scan')}
          className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center active:scale-95"
        >
          <ChevronLeft className="text-gray-700" size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">Here's what I found! ✨</h1>
      </div>

      {/* Thomas Reaction */}
      <div className="flex items-center gap-4 bg-[#FFF6EC] rounded-2xl p-4 border border-[#FF8A00]/20 my-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-white shrink-0 border-2 border-white shadow-sm">
          <img src="/thomas.png" alt="Thomas" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
        </div>
        <div>
          <h3 className="font-bold text-[#FF8A00] flex items-center gap-1">
            <CheckCircle2 size={16} /> Great choice!
          </h3>
          <p className="text-xs text-gray-700 mt-1 font-medium">Let's see the nutrition breakdown.</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        
        {/* Food Result Card */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 mb-4">
          <div className="w-full h-40 bg-gray-100 rounded-2xl overflow-hidden mb-4 relative">
            <img src="/chicken breast.png" alt="Chicken Breast" className="w-full h-full object-cover" onError={(e) => { e.target.src = "https://placehold.co/400x300/FFD/FFA?text=Food" }} />
            <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">
              98% Match
            </div>
          </div>
          
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Chicken Breast with Rice</h2>
              <div className="bg-green-100 text-green-700 font-bold text-[10px] px-2 py-1 rounded-md mt-2 w-fit">
                High in Protein 💪
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-[#FF8A00]">400</span>
              <span className="text-xs text-gray-500 font-bold ml-1">kcal</span>
            </div>
          </div>
        </div>

        {/* Nutritional Macros Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <MacroCard title="Protein" value="48g" color="bg-blue-50 text-blue-600" />
          <MacroCard title="Fats" value="8g" color="bg-purple-50 text-purple-600" />
          <MacroCard title="Carbs" value="45g" color="bg-green-50 text-green-600" />
          <MacroCard title="Fiber" value="3g" color="bg-orange-50 text-orange-600" />
        </div>

        {/* AI Guide Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 mb-3">
            <Info size={16} className="text-[#FF8A00]" /> AI Nutrition Guide
          </h3>
          <ul className="text-xs text-gray-600 font-medium space-y-2 list-disc pl-4">
            <li>High in protein! Great for muscle growth and keeping you full.</li>
            <li>Consider adding more veggies for better fiber intake.</li>
            <li>Limit sauces high in sugar or salt to keep it balanced.</li>
          </ul>
        </div>
      </div>

      {/* Floating Buttons */}
      <div className="absolute bottom-6 left-0 right-0 px-5 flex flex-col gap-3">
        <button 
          onClick={() => onNavigate('home')}
          className="w-full py-4 bg-[#FF8A00] text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-[#FF9B26] active:scale-95 transition-all text-center flex items-center justify-center gap-2"
        >
          ❤️ Feed Thomas
        </button>
        <button 
          onClick={() => onNavigate('scan')}
          className="w-full py-3 bg-white text-gray-700 rounded-2xl font-bold text-sm border border-gray-200 active:scale-95 transition-all"
        >
          Scan Another Food
        </button>
      </div>

    </div>
  );
}

function MacroCard({ title, value, color }) {
  return (
    <div className={`p-3 rounded-2xl border border-gray-100 ${color} bg-opacity-50`}>
      <p className="text-xs font-bold opacity-80">{title}</p>
      <p className="text-lg font-black mt-1">{value}</p>
    </div>
  );
}
