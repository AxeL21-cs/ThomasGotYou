import React from 'react';
import { ChevronLeft, ChevronRight, Plus, Droplets } from 'lucide-react';

export default function MealsLogScreen({ onNavigate }) {
  return (
    <div className="flex flex-col h-full bg-[var(--color-background)]">
      
      {/* Header */}
      <div className="flex items-center justify-between p-5 pb-2">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Zander's Food Log</h1>
          <p className="text-xs text-gray-500 font-medium mt-0.5">Track what you eat, stay on track!</p>
        </div>
        <div className="w-12 h-12 rounded-full overflow-hidden bg-[#FFF6EC] border border-[#FF8A00]/20 shrink-0 shadow-sm">
          <img src="/thomas.png" alt="Thomas" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
        </div>
      </div>

      {/* Date Selector */}
      <div className="flex items-center justify-between px-5 my-4">
        <button className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 active:scale-95">
          <ChevronLeft size={16} />
        </button>
        <span className="text-sm font-bold text-[#FF8A00]">Today, May 10</span>
        <button className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 active:scale-95">
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6 flex flex-col gap-5 no-scrollbar">
        
        {/* Daily Overview */}
        <div className="bg-[#FF8A00] text-white rounded-3xl p-5 shadow-lg shadow-[#FF8A00]/20">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-base font-bold">Daily Overview</h2>
            <span className="text-2xl font-bold font-mono">1,350<span className="text-xs font-normal opacity-80">/2,000 kcal</span></span>
          </div>
          <div className="flex justify-between items-center bg-black/10 rounded-2xl p-3">
            <CompactMacro label="Protein" val="85g" max="100g" />
            <CompactMacro label="Carbs" val="120g" max="250g" />
            <CompactMacro label="Fat" val="45g" max="70g" />
          </div>
        </div>

        {/* Meal List */}
        <div className="flex flex-col gap-3">
          <MealCard 
            type="Breakfast" time="9:00 AM" name="Chicken Rice" calories={400} 
            macros={{p:30, c:45, f:12}} 
            onClick={() => onNavigate('mealDetail')} 
          />
          <MealCard 
            type="Snack" time="11:00 AM" name="Pasta Carbonara" calories={350} 
            onClick={() => {}} 
          />
          <MealCard 
            type="Lunch" time="2:30 PM" name="Salmon Bento" calories={450} 
            onClick={() => {}} 
          />
          <MealCard 
            type="Dinner" time="6:45 PM" name="Veggie Salad" calories={150} 
            onClick={() => {}} 
          />
        </div>

        {/* Water Intake */}
        <div className="bg-blue-50 rounded-2xl p-4 shadow-sm border border-blue-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center">
              <Droplets size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">Water Intake</h3>
              <p className="text-xs text-blue-500 font-bold mt-0.5">6 / 8 glasses</p>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-md active:scale-95">
            <Plus size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}

function CompactMacro({ label, val, max }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[10px] opacity-80 font-medium mb-1">{label}</span>
      <span className="text-xs font-bold leading-none">{val}</span>
      <span className="text-[9px] opacity-60 mt-0.5">{max}</span>
    </div>
  );
}

function MealCard({ type, time, name, calories, macros, onClick }) {
  return (
    <div onClick={onClick} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform">
      <div className="flex gap-4 items-center">
        <div className="w-12 h-12 rounded-full bg-[#FFF6EC] flex items-center justify-center text-[#FF8A00] font-bold text-xs uppercase shadow-inner">
          {type[0]}
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-800">{name}</h3>
          <p className="text-[10px] text-gray-400 font-medium mt-0.5">{time}</p>
          {macros && (
            <p className="text-[9px] text-gray-500 font-mono mt-1 bg-gray-50 px-1 py-0.5 rounded w-fit">
              P: {macros.p}g • C: {macros.c}g • F: {macros.f}g
            </p>
          )}
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-[#FF8A00]">{calories}</p>
        <p className="text-[10px] text-gray-400 font-medium mt-0.5">kcal</p>
      </div>
    </div>
  );
}
