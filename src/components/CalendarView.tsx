import React, { useMemo } from 'react';
import { CalendarEvent } from '../types';
import { CATEGORIES } from '../data/categories';
import { generateCalendarGrid, getFullDateHeading, formatMonthYear } from '../utils/dateUtils';

interface CalendarViewProps {
  currentYear: number;
  currentMonth: number; // 0-indexed
  selectedDate: string; // YYYY-MM-DD
  todayDate: string; // YYYY-MM-DD
  events: CalendarEvent[];
  onSelectDate: (dateStr: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onJumpToday: () => void;
  onOpenNewEvent: (dateStr?: string) => void;
  onSelectEvent: (event: CalendarEvent) => void;
  onToggleComplete?: (eventId: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  currentYear,
  currentMonth,
  selectedDate,
  todayDate,
  events,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
  onJumpToday,
  onOpenNewEvent,
  onSelectEvent,
}) => {
  // Map events by date for fast lookup
  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    events.forEach((evt) => {
      if (!map[evt.date]) {
        map[evt.date] = [];
      }
      map[evt.date].push(evt);
    });
    return map;
  }, [events]);

  // Selected date events
  const selectedDayEvents = useMemo(() => {
    const dayEvents = eventsByDate[selectedDate] || [];
    return [...dayEvents].sort((a, b) => a.time.localeCompare(b.time));
  }, [eventsByDate, selectedDate]);

  const { title: headingTitle, subtitle: headingSubtitle } = useMemo(() => {
    return getFullDateHeading(selectedDate, todayDate);
  }, [selectedDate, todayDate]);

  const calendarDays = useMemo(() => {
    return generateCalendarGrid(currentYear, currentMonth, selectedDate, todayDate);
  }, [currentYear, currentMonth, selectedDate, todayDate]);

  const isCurrentMonthShowingToday = useMemo(() => {
    const today = new Date(todayDate);
    return currentYear === today.getFullYear() && currentMonth === today.getMonth();
  }, [currentYear, currentMonth, todayDate]);

  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-4rem)]">
      {/* Month Navigator Header */}
      <div className="px-4 pt-4 pb-2 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <h2 className="text-[22px] font-bold text-[#f5f5f5] tracking-tight">
            {formatMonthYear(currentYear, currentMonth)}
          </h2>
          {!isCurrentMonthShowingToday && (
            <button
              onClick={onJumpToday}
              className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#c2a37d]/20 text-[#e5cfb4] hover:bg-[#c2a37d]/30 border border-[#c2a37d]/30 transition-colors"
            >
              Today
            </button>
          )}
        </div>
        <div className="flex gap-1">
          <button
            id="prev-month-btn"
            aria-label="Previous month"
            onClick={onPrevMonth}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#e5e5e5] hover:bg-white/[0.08] active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[22px]">chevron_left</span>
          </button>
          <button
            id="next-month-btn"
            aria-label="Next month"
            onClick={onNextMonth}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#e5e5e5] hover:bg-white/[0.08] active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[22px]">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Calendar Grid Container */}
      <div className="px-4 pb-4">
        {/* Days of Week Header (Monday - Sunday) */}
        <div className="grid grid-cols-7 gap-[2px] mb-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((dayLetter, idx) => (
            <div
              key={idx}
              className="text-center font-medium text-[13px] text-[#8e8e93] py-1 select-none"
            >
              {dayLetter}
            </div>
          ))}
        </div>

        {/* Dates Grid */}
        <div className="grid grid-cols-7 gap-[3px]">
          {calendarDays.map((cell, idx) => {
            const dayEvents = eventsByDate[cell.dateString] || [];
            const hasEvents = dayEvents.length > 0;
            const isToday = cell.isToday;
            const isSelected = cell.isSelected;

            return (
              <button
                key={`${cell.dateString}-${idx}`}
                id={`calendar-cell-${cell.dateString}`}
                onClick={() => onSelectDate(cell.dateString)}
                className={`aspect-square flex flex-col items-center justify-start rounded-lg relative transition-all duration-150 active:scale-95 text-left p-1 ${
                  !cell.isCurrentMonth
                    ? 'opacity-30 hover:opacity-60'
                    : hasEvents
                    ? 'bg-[#121212] border border-white/[0.06] shadow-[0_2px_8px_rgba(0,0,0,0.5)]'
                    : 'hover:bg-white/[0.05]'
                } ${
                  isSelected && !isToday
                    ? 'bg-[#181818] ring-2 ring-[#c2a37d] ring-inset shadow-[0_4px_14px_rgba(194,163,125,0.25)] z-10'
                    : ''
                }`}
              >
                {/* Date Number Badge */}
                {isToday ? (
                  <div className="w-7 h-7 rounded-full bg-[#c2a37d] flex items-center justify-center text-[#050505] font-bold text-[13px] shadow-[0_2px_8px_rgba(194,163,125,0.4)]">
                    {cell.dayNumber}
                  </div>
                ) : (
                  <span
                    className={`font-medium text-[14px] leading-6 ${
                      cell.isCurrentMonth ? 'text-[#e5e5e5]' : 'text-[#666666]'
                    } ${isSelected && !isToday ? 'text-[#c2a37d] font-bold' : ''}`}
                  >
                    {cell.dayNumber}
                  </span>
                )}

                {/* Event Dots (Up to 3) */}
                {hasEvents && (
                  <div className="flex gap-[3px] mt-0.5 items-center justify-center h-2">
                    {dayEvents.slice(0, 3).map((evt, dotIdx) => {
                      const catInfo = CATEGORIES[evt.category] || CATEGORIES.other;
                      return (
                        <div
                          key={dotIdx}
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: catInfo.dotColor }}
                          title={evt.title}
                        />
                      );
                    })}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day's Schedule Sheet */}
      <div className="flex-1 bg-[#0d0d0d] rounded-t-3xl pt-5 px-4 pb-28 mt-2 relative z-10 shadow-[0_-4px_24px_rgba(0,0,0,0.6)] border-t border-white/[0.08]">
        {/* Handle Bar */}
        <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-5"></div>

        {/* Section Header */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-[20px] font-semibold text-[#f5f5f5] tracking-tight">
              {headingTitle}
            </h3>
            <p className="text-[14px] text-[#a3a3a3] font-normal">
              {headingSubtitle}
            </p>
          </div>
          <button
            id="add-event-btn"
            onClick={() => onOpenNewEvent(selectedDate)}
            className="w-10 h-10 bg-[#c2a37d] text-[#050505] rounded-xl flex items-center justify-center shadow-[0_4px_14px_rgba(194,163,125,0.3)] hover:bg-[#d4b896] active:scale-95 transition-all font-bold"
            aria-label="Add new event"
            title="Create event for this day"
          >
            <span className="material-symbols-outlined text-[22px]">add</span>
          </button>
        </div>

        {/* Event List */}
        <div className="flex flex-col gap-3">
          {selectedDayEvents.length > 0 ? (
            selectedDayEvents.map((evt) => {
              const catInfo = CATEGORIES[evt.category] || CATEGORIES.other;

              return (
                <div
                  key={evt.id}
                  id={`event-card-${evt.id}`}
                  onClick={() => onSelectEvent(evt)}
                  className="relative bg-[#141414] rounded-xl p-4 flex gap-3.5 shadow-[0_3px_12px_rgba(0,0,0,0.4)] overflow-hidden z-10 hover:bg-[#181818] active:scale-[0.99] transition-all cursor-pointer border border-white/[0.06]"
                >
                  {/* Left Category Accent Line */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px]"
                    style={{ backgroundColor: catInfo.accentColor }}
                  />

                  {/* Time Section */}
                  <div className="flex flex-col items-center min-w-[54px] pt-0.5 select-none">
                    <span className="font-semibold text-[13px] text-[#f5f5f5] leading-tight">
                      {evt.time.replace(/ AM| PM/i, '')}
                    </span>
                    <span className="text-[11px] font-medium text-[#8e8e93] uppercase tracking-wide">
                      {evt.time.includes('AM') ? 'AM' : 'PM'}
                    </span>
                  </div>

                  {/* Info Section */}
                  <div className="flex-1 flex flex-col gap-1 min-w-0">
                    <h4 className="text-[16px] font-semibold text-[#f5f5f5] leading-snug truncate">
                      {evt.title}
                    </h4>

                    {evt.location && (
                      <p className="text-[13px] text-[#a3a3a3] flex items-center gap-1 truncate">
                        <span className="material-symbols-outlined text-[16px] shrink-0 text-[#8e8e93]">
                          {evt.isVirtualMeeting ? 'videocam' : 'location_on'}
                        </span>
                        <span className="truncate">{evt.location}</span>
                      </p>
                    )}

                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      {/* Category Chip */}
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

                      {/* Note Button / Badge */}
                      {evt.notes && (
                        <div
                          className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#c2a37d] border border-[#c2a37d]/20 font-medium text-[11px] flex items-center gap-1 hover:bg-white/[0.1] transition-colors"
                          title={evt.notes}
                        >
                          <span className="material-symbols-outlined text-[13px]">
                            description
                          </span>
                          Note
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Attendee Avatar (If present, e.g. Sarah) */}
                  {evt.attendeeAvatar && (
                    <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 mt-0.5 shadow-sm border border-white/10">
                      <img
                        className="w-full h-full object-cover"
                        alt={evt.attendeeName || 'Attendee'}
                        src={evt.attendeeAvatar}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            /* Empty State */
            <div className="py-10 flex flex-col items-center justify-center text-[#737373] gap-2">
              <span className="material-symbols-outlined text-4xl mb-1 text-[#8e8e93]/60">
                sentiment_satisfied
              </span>
              <p className="text-[14px] text-center text-[#a3a3a3] leading-relaxed font-normal">
                That&apos;s all for today.
                <br />
                Time to relax!
              </p>
              <button
                onClick={() => onOpenNewEvent(selectedDate)}
                className="mt-2 text-[13px] font-semibold text-[#c2a37d] hover:underline"
              >
                + Schedule an event
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
