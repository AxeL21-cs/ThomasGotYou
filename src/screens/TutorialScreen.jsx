import React from 'react';
import { Target, Calendar, Sparkles } from 'lucide-react';

export default function TutorialScreen({ onComplete }) {
  return (
    <div className="flex flex-col h-full items-center justify-center bg-[var(--color-secondary)] px-6 py-8">

      {/* Header */}
      <div className="text-center mt-2">
        <h1 className="text-xl font-bold text-[#FF8A00] tracking-tight">Hi! I'm Thomas!</h1>
        <p className="text-xs text-gray-600 font-medium mt-0.5">Your smart food buddy 🧡</p>
      </div>
      <div>
        <br />
      </div>
      {/* Mascot Image Mock */}
      <div className="relative w-40 h-40 my-2 flex items-center justify-center">
        {/* We use a placeholder div or an image tag if asset exists */}
        <img
          src="/thomas.png"
          alt="Thomas the Tiger"
          className="w-full h-full object-contain"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/400x400/FFA500/FFF?text=Thomas";
          }}
        />
      </div>

      <p className="text-center text-xs text-[#2D3748] font-medium leading-tight px-4">
        I'm here to help you eat smart, stay on track, and feel your best every day!
      </p>

      {/* Features List */}
      <div className="w-full flex flex-col gap-2 mt-2 flex-1 justify-center max-w-sm mx-auto">
        <FeatureCard
          icon={<Target className="text-[#FF8A00]" size={16} />}
          title="Smart Food Tracking"
          desc="Scan meals and get instant nutrition facts."
        />
        <FeatureCard
          icon={<Calendar className="text-[#FF8A00]" size={16} />}
          title="Schedule Aware"
          desc="We'll suggest meals that fit your busy day."
        />
        <FeatureCard
          icon={<Sparkles className="text-[#FF8A00]" size={16} />}
          title="Personalized Insights"
          desc="Get tips and insights to reach your goals."
        />
      </div>

      {/* Action Button */}
      <div className="w-full mt-3 flex flex-col items-center">
        <button
          onClick={onComplete}
          className="w-full py-3 bg-[#FF8A00] text-white rounded-2xl font-bold text-base shadow-lg hover:bg-[#FF9B26] transition-colors active:scale-95"
        >
          Start
        </button>
        <p className="text-[10px] text-gray-500 font-medium mt-1">
          Thomas is with you every step of the way!
        </p>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-gray-100 h-[46px]">
      <div className="w-6 h-6 rounded bg-[#FFF6EC] flex items-center justify-center shrink-0">
        <span className="scale-[0.8] flex items-center justify-center text-[#FF8A00]">{icon}</span>
      </div>
      <div className="flex flex-col justify-center">
        <h3 className="text-[10px] font-bold text-gray-800 leading-tight">{title}</h3>
        <p className="text-[8px] text-gray-500 leading-tight">{desc}</p>
      </div>
    </div>
  );
}
