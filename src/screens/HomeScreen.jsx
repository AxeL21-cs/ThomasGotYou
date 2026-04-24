import React from 'react';
import { Bell, ChevronRight, MapPin } from 'lucide-react';

export default function HomeScreen({ onNavigate }) {
  return (
    <div className="flex flex-col h-full bg-[var(--color-background)] px-5">
      
      {/* Header */}
      <div className="flex items-center justify-between pt-4 pb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Hi Zander!</h1>
          <p className="text-sm text-gray-500 font-medium mt-0.5">Age: 18</p>
        </div>
        <button className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Mascot Speech Area */}
      <div className="flex items-start gap-4 mb-3 mt-1 relative">
        <div className="w-14 h-14 rounded-full overflow-hidden bg-[#FFF6EC] border-2 border-[#FF8A00]/20 shrink-0">
          <img 
            src="/thomas.png" 
            alt="Thomas" 
            className="w-full h-full object-cover"
            onError={(e) => e.target.src="https://placehold.co/100x100/FFA500/FFF?text=T"}
          />
        </div>
        <div className="flex-1 bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 relative">
          <p className="text-xs text-gray-700 font-medium">
            You're doing great! Keep up the good work for your exams next week! 🐯
          </p>
        </div>
      </div>

      {/* Nutrition Progress Card */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 mb-3 flex-1 flex flex-col justify-center">
        <div className="flex justify-between items-end mb-3">
          <h2 className="text-sm font-bold text-gray-800">Your Nutrition Today</h2>
        </div>
        
        <div className="flex flex-col gap-3">
          <ProgressBar label="Calories" current={1450} max={2200} unit="kcal" color="bg-[#FF8A00]" />
          <ProgressBar label="Protein" current={55} max={100} unit="g" color="bg-blue-500" />
          <ProgressBar label="Carbs" current={160} max={250} unit="g" color="bg-green-500" />
          <ProgressBar label="Fats" current={45} max={70} unit="g" color="bg-purple-500" />
        </div>
      </div>

      {/* Recommendations */}
      <div 
        onClick={() => onNavigate('nearby')}
        className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex items-center gap-3 cursor-pointer active:scale-95 transition-transform mb-2"
      >
        <div className="w-12 h-12 rounded-xl bg-[#FFF6EC] flex items-center justify-center text-[#FF8A00]">
          <MapPin size={24} />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-gray-800">Places nearby with Pork Sinigang</h3>
          <p className="text-xs text-[#FF8A00] font-medium mt-0.5">Explore 3 options</p>
        </div>
        <ChevronRight className="text-gray-400" />
      </div>

    </div>
  );
}

function ProgressBar({ label, current, max, unit, color }) {
  const percentage = Math.min(100, Math.round((current / max) * 100));
  
  return (
    <div>
      <div className="flex justify-between items-end mb-1.5">
        <span className="text-xs font-bold text-gray-600">{label}</span>
        <span className="text-[10px] font-semibold text-gray-400 font-mono">
          <span className="text-gray-800">{current}</span> / {max} {unit}
        </span>
      </div>
      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full ${color} transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
