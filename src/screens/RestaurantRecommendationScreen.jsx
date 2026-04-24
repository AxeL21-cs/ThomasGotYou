import React from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

export default function RestaurantRecommendationScreen({ onNavigate }) {
  return (
    <div className="flex flex-col h-full bg-[var(--color-background)] px-5">
      
      {/* Header */}
      <div className="flex items-center gap-3 pt-6 pb-4">
        <button 
          onClick={() => onNavigate('nearby')}
          className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center active:scale-95"
        >
          <ChevronLeft className="text-gray-700" size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Dimsum Treats</h1>
      </div>

      {/* Thomas Suggestion Header */}
      <div className="flex items-start gap-4 mb-6 mt-2">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-[#FFF6EC] border border-[#FF8A00]/20 shrink-0">
          <img src="/thomas.png" alt="Thomas" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
        </div>
        <div className="flex-1 bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 relative">
          <p className="text-sm text-gray-700 font-medium leading-relaxed">
            Thomas recommends... Meals high in protein keep you full and energized!
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-6 flex flex-col gap-4">
        <RecommendationCard 
          image="/dimsum.png"
          title="Siu Mai & Rice" 
          calories={520} 
          nutrition="High in protein" 
          note="This is high in protein!" 
        />
        <RecommendationCard 
          image="/dimsum.png"
          title="Hakaw Deluxe" 
          calories={460} 
          nutrition="Balanced" 
          note="Comfort food for after your quiz!" 
        />
        <RecommendationCard 
          image="/chicken breast.png"
          title="Steamed Chicken" 
          calories={430} 
          nutrition="Good balance" 
          note="This can keep you full for the day!" 
        />

        {/* Tip Card */}
        <div className="bg-green-50 rounded-2xl p-4 shadow-sm border border-green-100 flex items-start gap-3 mt-2">
          <div className="mt-0.5 w-6 h-6 rounded-full bg-green-200 text-green-700 flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-green-800 mb-1">Tip from Thomas</h3>
            <p className="text-xs text-green-700 font-medium">Try balancing your meals with protein, veggies, and carbs!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({ image, title, calories, nutrition, note }) {
  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex items-center gap-4 cursor-pointer active:scale-95 transition-transform">
      <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden shrink-0">
        <img src={image} alt={title} className="w-full h-full object-cover" onError={(e) => { e.target.src = "https://placehold.co/100x100/FFD/FFA?text=Food" }} />
      </div>
      <div className="flex-1">
        <h3 className="text-base font-bold text-gray-800 leading-tight">{title}</h3>
        <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-wider">{calories} KCAL • {nutrition}</p>
        <div className="bg-[#FFF6EC] text-[#FF8A00] rounded-md px-2 py-1 mt-2 text-[10px] font-bold w-fit">
          {note}
        </div>
      </div>
      <ChevronRight className="text-gray-300" />
    </div>
  );
}
