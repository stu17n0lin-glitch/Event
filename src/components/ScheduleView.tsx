import React, { useState, useMemo } from 'react';
import { CalendarEvent, EventCategory } from '../types';
import { CATEGORIES } from '../data/categories';
import { parseDateString } from '../utils/dateUtils';

interface ScheduleViewProps {
  events: CalendarEvent[];
  todayDate: string;
  onSelectEvent: (event: CalendarEvent) => void;
  onOpenNewEvent: (dateStr?: string) => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  events,
  todayDate,
  onSelectEvent,
  onOpenNewEvent,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'all'>('all');

  // Filter events
  const filteredEvents = useMemo(() => {
    return events.filter((evt) => {
      const matchesCategory = selectedCategory === 'all' || evt.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        (evt.location && evt.location.toLowerCase().includes(q)) ||
        (evt.notes && evt.notes.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [events, selectedCategory, searchQuery]);

  // Group events by date sorted chronologically
  const groupedEvents = useMemo(() => {
    const groups: { date: string; displayDate: string; events: CalendarEvent[] }[] = [];
    const map = new Map<string, CalendarEvent[]>();

    filteredEvents.forEach((evt) => {
      if (!map.has(evt.date)) {
        map.set(evt.date, []);
      }
      map.get(evt.date)!.push(evt);
    });

    // Sort dates
    const sortedDates = Array.from(map.keys()).sort();

    sortedDates.forEach((dateStr) => {
      const { year, month, day } = parseDateString(dateStr);
      const d = new Date(year, month, day);
      const isToday = dateStr === todayDate;
      const weekday = d.toLocaleDateString('default', { weekday: 'long' });
      const monthDay = d.toLocaleDateString('default', { month: 'short', day: 'numeric', year: 'numeric' });
      const displayDate = isToday ? `Today • ${weekday}, ${monthDay}` : `${weekday}, ${monthDay}`;

      const dayEvents = map.get(dateStr)!.sort((a, b) => a.time.localeCompare(b.time));
      groups.push({
        date: dateStr,
        displayDate,
        events: dayEvents,
      });
    });

    return groups;
  }, [filteredEvents, todayDate]);

  return (
    <div className="flex flex-col w-full pb-28 pt-4 px-4 max-w-md mx-auto min-h-[calc(100vh-4rem)]">
      {/* Header & Quick Add */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-[22px] font-bold text-[#f5f5f5] tracking-tight">Schedule</h2>
          <p className="text-[13px] text-[#a3a3a3]">Full event timeline & agenda</p>
        </div>
        <button
          onClick={() => onOpenNewEvent(todayDate)}
          className="h-10 px-3.5 bg-[#c2a37d] hover:bg-[#d4b896] text-[#050505] rounded-xl font-bold text-[13px] flex items-center gap-1.5 shadow-[0_4px_14px_rgba(194,163,125,0.25)] active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          New Event
        </button>
      </div>

      {/* Search Input */}
      <div className="relative mb-3">
        <div className="w-full h-11 bg-[#141414] rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] flex items-center px-3 gap-2 focus-within:ring-2 focus-within:ring-[#c2a37d]">
          <span className="material-symbols-outlined text-[#8e8e93] text-[20px]">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events, locations, notes..."
            className="w-full bg-transparent text-[14px] text-[#f5f5f5] placeholder:text-[#666666] focus:outline-none"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-[#8e8e93] text-[18px]">
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-3 mb-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-full text-[12px] font-medium shrink-0 transition-all ${
            selectedCategory === 'all'
              ? 'bg-[#c2a37d] text-[#050505] font-bold shadow-xs'
              : 'bg-[#141414] text-[#a3a3a3] border border-white/[0.08] hover:bg-white/[0.05]'
          }`}
        >
          All ({events.length})
        </button>
        {Object.values(CATEGORIES).map((cat) => {
          const count = events.filter((e) => e.category === cat.id).length;
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-medium shrink-0 flex items-center gap-1 transition-all ${
                isSelected
                  ? 'ring-2 ring-inset shadow-xs font-semibold'
                  : 'bg-[#141414] text-[#a3a3a3] border border-white/[0.08] hover:bg-white/[0.05]'
              }`}
              style={
                isSelected
                  ? {
                      backgroundColor: cat.badgeBg,
                      color: cat.badgeText,
                      borderColor: cat.accentColor,
                    }
                  : {}
              }
            >
              <span className="material-symbols-outlined text-[14px]">{cat.icon}</span>
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Event Timeline Feed */}
      <div className="flex flex-col gap-6">
        {groupedEvents.length > 0 ? (
          groupedEvents.map((group) => (
            <div key={group.date} className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2 sticky top-16 bg-[#050505]/95 backdrop-blur-sm py-1.5 z-20">
                <span className="w-2 h-2 rounded-full bg-[#c2a37d]"></span>
                <h3 className="text-[13px] font-bold text-[#c2a37d] uppercase tracking-wider">
                  {group.displayDate}
                </h3>
              </div>

              <div className="flex flex-col gap-3">
                {group.events.map((evt) => {
                  const catInfo = CATEGORIES[evt.category] || CATEGORIES.other;
                  return (
                    <div
                      key={evt.id}
                      onClick={() => onSelectEvent(evt)}
                      className="relative bg-[#141414] rounded-xl p-4 flex gap-3.5 shadow-[0_3px_10px_rgba(0,0,0,0.4)] hover:bg-[#181818] active:scale-[0.99] transition-all cursor-pointer border border-white/[0.06] overflow-hidden"
                    >
                      {/* Left accent */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-[3px]"
                        style={{ backgroundColor: catInfo.accentColor }}
                      />

                      {/* Time */}
                      <div className="flex flex-col items-center min-w-[54px] pt-0.5 select-none">
                        <span className="font-semibold text-[13px] text-[#f5f5f5] leading-tight">
                          {evt.time.replace(/ AM| PM/i, '')}
                        </span>
                        <span className="text-[11px] font-medium text-[#8e8e93] uppercase">
                          {evt.time.includes('AM') ? 'AM' : 'PM'}
                        </span>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[16px] font-semibold text-[#f5f5f5] leading-snug truncate">
                          {evt.title}
                        </h4>

                        {evt.location && (
                          <p className="text-[13px] text-[#a3a3a3] flex items-center gap-1 mt-0.5 truncate">
                            <span className="material-symbols-outlined text-[15px] shrink-0 text-[#8e8e93]">
                              {evt.isVirtualMeeting ? 'videocam' : 'location_on'}
                            </span>
                            <span className="truncate">{evt.location}</span>
                          </p>
                        )}

                        <div className="flex items-center gap-2 mt-2">
                          <div
                            className="px-2.5 py-0.5 rounded-full font-medium text-[11px] flex items-center gap-1"
                            style={{
                              backgroundColor: catInfo.badgeBg,
                              color: catInfo.badgeText,
                            }}
                          >
                            <span className="material-symbols-outlined text-[13px]">
                              {catInfo.icon}
                            </span>
                            {catInfo.label}
                          </div>

                          {evt.notes && (
                            <span className="text-[11px] text-[#c2a37d] bg-white/[0.06] border border-[#c2a37d]/20 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px]">description</span>
                              Note
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Avatar */}
                      {evt.attendeeAvatar && (
                        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 mt-0.5 shadow-xs border border-white/10">
                          <img
                            src={evt.attendeeAvatar}
                            alt="Attendee"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="py-16 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-5xl text-[#8e8e93]/40 mb-2">
              event_busy
            </span>
            <p className="text-[16px] font-semibold text-[#f5f5f5]">No events found</p>
            <p className="text-[13px] text-[#a3a3a3] mt-1 max-w-xs">
              {searchQuery
                ? `No events match "${searchQuery}". Try a different keyword or category.`
                : 'Your schedule is currently clear.'}
            </p>
            <button
              onClick={() => onOpenNewEvent(todayDate)}
              className="mt-4 px-4 py-2 bg-[#c2a37d] hover:bg-[#d4b896] text-[#050505] rounded-xl text-[13px] font-bold transition-colors"
            >
              + Create Event
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
