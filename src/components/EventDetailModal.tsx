import React from 'react';
import { CalendarEvent } from '../types';
import { CATEGORIES } from '../data/categories';

interface EventDetailModalProps {
  event: CalendarEvent | null;
  onClose: () => void;
  onEdit: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  onClose,
  onEdit,
  onDelete,
}) => {
  if (!event) return null;

  const catInfo = CATEGORIES[event.category] || CATEGORIES.other;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-md bg-[#121212] text-[#e5e5e5] rounded-t-3xl sm:rounded-2xl shadow-2xl p-5 border border-white/10 overflow-hidden animate-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with pill handle on mobile */}
        <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4 sm:hidden"></div>

        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div
              className="px-3 py-1 rounded-full font-semibold text-[12px] flex items-center gap-1.5"
              style={{
                backgroundColor: catInfo.badgeBg,
                color: catInfo.badgeText,
              }}
            >
              <span className="material-symbols-outlined text-[15px]">
                {catInfo.icon}
              </span>
              {catInfo.label}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/[0.06] text-[#a3a3a3] hover:bg-white/[0.1] hover:text-[#f5f5f5] flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Title */}
        <h3 className="text-[22px] font-bold text-[#f5f5f5] tracking-tight leading-snug mb-3">
          {event.title}
        </h3>

        {/* Meta details list */}
        <div className="flex flex-col gap-3 py-3 border-y border-white/[0.08] my-3">
          {/* Date & Time */}
          <div className="flex items-center gap-3 text-[14px] text-[#f5f5f5]">
            <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-[#8e8e93] shrink-0 border border-white/[0.06]">
              <span className="material-symbols-outlined text-[18px]">
                calendar_today
              </span>
            </div>
            <div>
              <p className="font-semibold text-[#f5f5f5]">{event.date}</p>
              <p className="text-[12px] text-[#a3a3a3]">{event.time}</p>
            </div>
          </div>

          {/* Location / Meeting Link */}
          {event.location && (
            <div className="flex items-center gap-3 text-[14px] text-[#f5f5f5]">
              <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-[#8e8e93] shrink-0 border border-white/[0.06]">
                <span className="material-symbols-outlined text-[18px]">
                  {event.isVirtualMeeting ? 'videocam' : 'location_on'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#f5f5f5] truncate">{event.location}</p>
                {event.isVirtualMeeting ? (
                  <span className="text-[12px] text-[#7ea5d9] font-medium">
                    Online Meeting Call
                  </span>
                ) : (
                  <span className="text-[12px] text-[#a3a3a3]">Physical Venue</span>
                )}
              </div>
            </div>
          )}

          {/* Attendee */}
          {(event.attendeeName || event.attendeeAvatar) && (
            <div className="flex items-center gap-3 text-[14px] text-[#f5f5f5]">
              {event.attendeeAvatar ? (
                <img
                  src={event.attendeeAvatar}
                  alt={event.attendeeName || 'Attendee'}
                  className="w-8 h-8 rounded-full object-cover shrink-0 border border-white/10"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-[#8e8e93] shrink-0 border border-white/[0.06]">
                  <span className="material-symbols-outlined text-[18px]">person</span>
                </div>
              )}
              <div>
                <p className="font-semibold text-[#f5f5f5]">{event.attendeeName || 'Sarah'}</p>
                <p className="text-[12px] text-[#a3a3a3]">Meeting Companion</p>
              </div>
            </div>
          )}

          {/* Notes */}
          {event.notes && (
            <div className="flex items-start gap-3 text-[14px] text-[#f5f5f5] pt-1">
              <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-[#8e8e93] shrink-0 border border-white/[0.06] mt-0.5">
                <span className="material-symbols-outlined text-[18px]">notes</span>
              </div>
              <div className="flex-1 bg-white/[0.04] p-3 rounded-xl border border-white/[0.06]">
                <p className="text-[11px] font-semibold text-[#c2a37d] uppercase tracking-wider mb-1">
                  Notes
                </p>
                <p className="text-[13px] text-[#e5e5e5] whitespace-pre-wrap leading-relaxed">
                  {event.notes}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => {
              onClose();
              onEdit(event);
            }}
            className="flex-1 h-12 bg-[#c2a37d] hover:bg-[#d4b896] text-[#050505] font-bold text-[14px] rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">edit</span>
            Edit Event
          </button>
          <button
            onClick={() => {
              if (window.confirm('Delete this event?')) {
                onDelete(event.id);
                onClose();
              }
            }}
            className="w-12 h-12 rounded-xl bg-red-950/40 text-red-400 hover:bg-red-900/50 flex items-center justify-center transition-colors active:scale-95 border border-red-800/30"
            title="Delete event"
            aria-label="Delete event"
          >
            <span className="material-symbols-outlined text-[20px]">delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};
