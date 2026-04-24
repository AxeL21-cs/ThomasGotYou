import React from 'react';
import { Home, List, Plus, MapPin, Menu } from 'lucide-react';
import clsx from 'clsx';

export default function BottomNavigation({ currentTab, onTabChange }) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'meals', icon: List, label: 'Meals' },
    { id: 'scan', icon: Plus, label: 'Scan', isCenter: true },
    { id: 'nearby', icon: MapPin, label: 'Nearby' },
    { id: 'more', icon: Menu, label: 'More' }
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 rounded-b-[1.25rem] flex items-center justify-around px-2 z-40 pb-4 pt-2 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentTab === tab.id;

        if (tab.isCenter) {
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative -top-6 flex flex-col items-center justify-center"
            >
              <div className="w-16 h-16 bg-[#FF8A00] rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white transition-transform active:scale-95">
                <Icon size={32} strokeWidth={2.5} />
              </div>
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={clsx(
              "flex flex-col items-center justify-center w-14 gap-1 transition-colors",
              isActive ? "text-[#FF8A00]" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
