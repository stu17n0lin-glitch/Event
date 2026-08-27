import React from 'react';
import { CalendarEvent, EventCategory } from '../types';
import { CATEGORIES } from '../data/categories';

interface CategoriesViewProps {
  events: CalendarEvent[];
  onSelectCategoryFilter: (category: EventCategory) => void;
  onOpenNewEventWithCategory: (category: EventCategory) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  events,
  onSelectCategoryFilter,
  onOpenNewEventWithCategory,
}) => {
  const categoryStats = Object.values(CATEGORIES).map((cat) => {
    const catEvents = events.filter((e) => e.category === cat.id);
    return {
      ...cat,
      count: catEvents.length,
      events: catEvents,
    };
  });

  return (
    <div className="flex flex-col w-full pb-28 pt-4 px-4 max-w-md mx-auto min-h-[calc(100vh-4rem)]">
      {/* Section Header */}
      <div className="mb-5">
        <h2 className="text-[22px] font-bold text-[#f5f5f5] tracking-tight">Categories</h2>
        <p className="text-[13px] text-[#a3a3a3]">
          Manage event types and view your schedule distribution
        </p>
      </div>

      {/* Grid of Category Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {categoryStats.map((cat) => {
          return (
            <div
              key={cat.id}
              className="bg-[#141414] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] flex flex-col justify-between hover:border-white/15 transition-all relative overflow-hidden"
            >
              <div
                className="w-1.5 h-full absolute left-0 top-0 bottom-0"
                style={{ backgroundColor: cat.accentColor }}
              />

              <div className="flex items-center justify-between mb-3 pl-1">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shadow-xs"
                  style={{
                    backgroundColor: cat.badgeBg,
                    color: cat.badgeText,
                  }}
                >
                  <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
                </div>

                <span className="text-[20px] font-bold text-[#f5f5f5]">{cat.count}</span>
              </div>

              <div className="pl-1">
                <h4 className="text-[15px] font-semibold text-[#f5f5f5]">{cat.label}</h4>
                <p className="text-[11px] text-[#8e8e93] font-medium">
                  {cat.count === 1 ? '1 event' : `${cat.count} events`}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex items-center justify-between pl-1">
                <button
                  onClick={() => onSelectCategoryFilter(cat.id)}
                  className="text-[11px] font-semibold text-[#c2a37d] hover:underline"
                >
                  View events
                </button>
                <button
                  onClick={() => onOpenNewEventWithCategory(cat.id)}
                  className="w-6 h-6 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-[#e5e5e5] flex items-center justify-center text-[14px]"
                  title={`Add ${cat.label} event`}
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Category Breakdown & Highlights */}
      <div className="bg-[#141414] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08]">
        <h3 className="text-[16px] font-bold text-[#f5f5f5] mb-3">Color Legend & Usage</h3>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.04]">
            <div className="flex items-center gap-3">
              <div className="w-3.5 h-3.5 rounded-full bg-[#c2a37d] shadow-xs"></div>
              <div>
                <p className="text-[13px] font-semibold text-[#f5f5f5]">Food & Dining</p>
                <p className="text-[11px] text-[#a3a3a3]">Champagne Gold luxury primary highlight</p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#c2a37d]/20 text-[#e5cfb4] border border-[#c2a37d]/30">
              #c2a37d
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.04]">
            <div className="flex items-center gap-3">
              <div className="w-3.5 h-3.5 rounded-full bg-[#7ea5d9] shadow-xs"></div>
              <div>
                <p className="text-[13px] font-semibold text-[#f5f5f5]">Work & Virtual Calls</p>
                <p className="text-[11px] text-[#a3a3a3]">Steel Blue secondary professional tone</p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#7ea5d9]/20 text-[#abc7f5] border border-[#7ea5d9]/30">
              #7ea5d9
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.04]">
            <div className="flex items-center gap-3">
              <div className="w-3.5 h-3.5 rounded-full bg-[#73b692] shadow-xs"></div>
              <div>
                <p className="text-[13px] font-semibold text-[#f5f5f5]">Health & Wellness</p>
                <p className="text-[11px] text-[#a3a3a3]">Sage Emerald botanical green tone</p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#73b692]/20 text-[#9edeb9] border border-[#73b692]/30">
              #73b692
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
