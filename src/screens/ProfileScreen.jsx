import React from 'react';
import { UserCircle, Target, BookOpen, Settings, Bell, LogOut, Heart } from 'lucide-react';

export default function ProfileScreen({ onNavigate }) {
  return (
    <div className="flex flex-col h-full bg-[var(--color-background)] px-5">
      
      {/* Header Profile Card */}
      <div className="flex flex-col items-center pt-10 pb-6">
        <div className="w-24 h-24 rounded-full bg-[#FFF6EC] border-4 border-white shadow-lg flex items-center justify-center text-[#FF8A00] mb-4">
          <UserCircle size={48} />
        </div>
        <h1 className="text-xl font-bold text-gray-800">Zander</h1>
        <p className="text-sm text-gray-500 font-medium mt-1">18 years old • CS Student</p>
        <div className="bg-[#FF8A00]/10 text-[#FF8A00] px-3 py-1 rounded-full text-xs font-bold mt-3">
          Goal: Stay energized!
        </div>
      </div>

      {/* Settings Options */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-6 flex flex-col gap-3">
        
        <SettingsCard icon={Target} title="Nutrition Goals" subtitle="Adjust macros and calories" color="bg-orange-100 text-orange-500" />
        <SettingsCard icon={Heart} title="Budget Preferences" subtitle="Student-friendly ($$)" color="bg-green-100 text-green-500" />
        <SettingsCard icon={BookOpen} title="Academic Workload" subtitle="High (Exam week)" color="bg-blue-100 text-blue-500" />
        <SettingsCard icon={Bell} title="Notifications" subtitle="Meal reminders on" color="bg-purple-100 text-purple-500" />
        <SettingsCard icon={Settings} title="App Preferences" subtitle="Theme, units, language" color="bg-gray-100 text-gray-600" />

        <button className="flex items-center gap-4 bg-red-50 p-4 rounded-2xl border border-red-100 mt-4 active:scale-95 transition-transform">
          <div className="w-10 h-10 rounded-full bg-red-100 text-red-500 flex items-center justify-center">
            <LogOut size={20} />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-sm font-bold text-red-600">Log Out</h3>
          </div>
        </button>

      </div>
    </div>
  );
}

function SettingsCard({ icon: Icon, title, subtitle, color }) {
  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 cursor-pointer active:scale-[0.98] transition-transform">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${color}`}>
        <Icon size={20} />
      </div>
      <div className="flex-1">
        <h3 className="text-sm font-bold text-gray-800">{title}</h3>
        <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}
