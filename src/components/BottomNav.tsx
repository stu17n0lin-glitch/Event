import React from 'react';
import { NavTab } from '../types';

interface BottomNavProps {
  currentTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange }) => {
  const tabs: { id: NavTab; label: string; icon: string }[] = [
    { id: 'calendar', label: 'Calendar', icon: 'calendar_today' },
    { id: 'schedule', label: 'Schedule', icon: 'event_note' },
    { id: 'categories', label: 'Categories', icon: 'category' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];

  return (
    <nav
      id="bottom-navigation-bar"
      className="fixed bottom-0 left-0 right-0 w-full z-40 bg-[#050505]/90 backdrop-blur-xl shadow-[0_-1px_12px_rgba(0,0,0,0.6)] border-t border-white/[0.08] pb-safe"
    >
      <div className="max-w-md mx-auto h-16 flex items-center justify-around px-2">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 transition-all min-w-[64px] py-1 rounded-xl active:scale-95 select-none ${
                isActive ? 'text-[#c2a37d]' : 'text-[#8e8e93] hover:text-[#e5e5e5]'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] transition-transform ${
                  isActive ? 'fill-1 scale-110' : ''
                }`}
              >
                {tab.icon}
              </span>
              <span
                className={`text-[11px] leading-none ${
                  isActive ? 'font-semibold text-[#c2a37d]' : 'font-medium'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
