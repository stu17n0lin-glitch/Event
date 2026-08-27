import React, { useState, useEffect } from 'react';
import { CalendarEvent, EventCategory, UserProfile } from '../types';
import { SARAH_AVATAR } from '../data/mockData';

interface NewEventScreenProps {
  initialDate?: string;
  editEvent?: CalendarEvent | null;
  user: UserProfile;
  onSave: (eventData: Omit<CalendarEvent, 'id'>, existingId?: string) => void;
  onBack: () => void;
  onDelete?: (id: string) => void;
}

export const NewEventScreen: React.FC<NewEventScreenProps> = ({
  initialDate,
  editEvent,
  user,
  onSave,
  onBack,
  onDelete,
}) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(initialDate || new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('12:30');
  const [category, setCategory] = useState<EventCategory>('food');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [attendeeName, setAttendeeName] = useState('');
  const [hasAvatar, setHasAvatar] = useState(false);
  const [isVirtual, setIsVirtual] = useState(false);
  const [error, setError] = useState('');

  // Pre-fill form if editing
  useEffect(() => {
    if (editEvent) {
      setTitle(editEvent.title);
      setDate(editEvent.date);
      // parse time to 24h format if needed
      let timeVal = editEvent.time;
      if (timeVal.includes('PM') || timeVal.includes('AM')) {
        const isPM = timeVal.includes('PM');
        const clean = timeVal.replace(/ AM| PM/i, '').trim();
        const [h, m] = clean.split(':').map(Number);
        const hour24 = isPM ? (h === 12 ? 12 : h + 12) : (h === 12 ? 0 : h);
        timeVal = `${String(hour24).padStart(2, '0')}:${String(m || 0).padStart(2, '0')}`;
      }
      setTime(timeVal);
      setCategory(editEvent.category);
      setLocation(editEvent.location || '');
      setNotes(editEvent.notes || '');
      setAttendeeName(editEvent.attendeeName || '');
      setHasAvatar(!!editEvent.attendeeAvatar);
      setIsVirtual(!!editEvent.isVirtualMeeting);
    } else {
      if (initialDate) {
        setDate(initialDate);
      }
    }
  }, [editEvent, initialDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide an event title');
      return;
    }

    // Format display time with AM/PM
    let displayTime = time;
    if (time.includes(':')) {
      const [h, m] = time.split(':').map(Number);
      const period = h >= 12 ? 'PM' : 'AM';
      const displayH = h % 12 === 0 ? 12 : h % 12;
      displayTime = `${displayH}:${String(m).padStart(2, '0')} ${period}`;
    }

    const eventPayload: Omit<CalendarEvent, 'id'> = {
      title: title.trim(),
      date,
      time: displayTime,
      category,
      location: location.trim() || undefined,
      notes: notes.trim() || undefined,
      attendeeName: attendeeName.trim() || undefined,
      attendeeAvatar: hasAvatar ? SARAH_AVATAR : undefined,
      isVirtualMeeting: isVirtual || location.toLowerCase().includes('meet') || location.toLowerCase().includes('zoom'),
    };

    onSave(eventPayload, editEvent ? editEvent.id : undefined);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e5e5] flex flex-col font-sans">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 w-full z-50 bg-[#050505]/90 backdrop-blur-xl pt-safe shadow-[0_1px_12px_rgba(0,0,0,0.6)] border-b border-white/[0.08]">
        <div className="max-w-md mx-auto h-16 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              id="back-to-calendar-btn"
              type="button"
              onClick={onBack}
              className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#c2a37d] hover:bg-white/[0.06] active:scale-95 transition-all"
              aria-label="Go back"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <h1 className="text-[20px] font-semibold tracking-tight text-[#f5f5f5]">
              {editEvent ? 'Edit Event' : 'New Event'}
            </h1>
          </div>

          <div className="w-8 h-8 rounded-full bg-[#c2a37d] flex items-center justify-center shadow-sm overflow-hidden">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-[#050505] text-[18px]">person</span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-20 pb-28 px-4 max-w-md mx-auto w-full flex-1 flex flex-col">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
          {error && (
            <div className="p-3 bg-red-950/50 border border-red-800 text-red-300 text-sm rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">error</span>
              {error}
            </div>
          )}

          {/* Event Title Input */}
          <div className="relative mt-2">
            <input
              id="eventTitle"
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="Event Title"
              className="w-full h-14 bg-[#141414] px-4 rounded-xl text-[18px] font-semibold text-[#f5f5f5] shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#c2a37d] focus:border-transparent transition-all placeholder:text-[#666666] placeholder:font-normal"
            />
          </div>

          {/* Date and Time Fields */}
          <div className="flex gap-3 w-full">
            {/* Date Field */}
            <div className="flex-1 flex flex-col gap-1.5">
              <label htmlFor="eventDate" className="text-[13px] font-medium text-[#a3a3a3] px-1">
                Date
              </label>
              <div className="relative w-full h-12 bg-[#141414] shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] rounded-xl flex items-center px-3.5 focus-within:ring-2 focus-within:ring-[#c2a37d] focus-within:border-transparent transition-all">
                <span className="material-symbols-outlined text-[#8e8e93] mr-2 text-[20px] pointer-events-none">
                  calendar_today
                </span>
                <input
                  id="eventDate"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-transparent text-[14px] font-medium text-[#f5f5f5] focus:outline-none [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Time Field */}
            <div className="flex-1 flex flex-col gap-1.5">
              <label htmlFor="eventTime" className="text-[13px] font-medium text-[#a3a3a3] px-1">
                Time
              </label>
              <div className="relative w-full h-12 bg-[#141414] shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] rounded-xl flex items-center px-3.5 focus-within:ring-2 focus-within:ring-[#c2a37d] focus-within:border-transparent transition-all">
                <span className="material-symbols-outlined text-[#8e8e93] mr-2 text-[20px] pointer-events-none">
                  schedule
                </span>
                <input
                  id="eventTime"
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-transparent text-[14px] font-medium text-[#f5f5f5] focus:outline-none [color-scheme:dark]"
                />
              </div>
            </div>
          </div>

          {/* Category Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-[#a3a3a3] px-1">
              Category
            </label>
            <div className="grid grid-cols-2 gap-3 w-full">
              {/* Food Category Card */}
              <label className="cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  value="food"
                  checked={category === 'food'}
                  onChange={() => setCategory('food')}
                  className="peer sr-only"
                />
                <div className="w-full h-24 bg-[#141414] rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] flex flex-col items-center justify-center gap-2 peer-checked:bg-[#2a221a] peer-checked:border-[#c2a37d]/40 peer-checked:shadow-[0_4px_14px_rgba(194,163,125,0.25)] transition-all">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    category === 'food' ? 'bg-[#c2a37d] text-[#050505]' : 'bg-[#c2a37d]/15 text-[#c2a37d]'
                  }`}>
                    <span className="material-symbols-outlined text-[20px] fill-1">restaurant</span>
                  </div>
                  <span className={`text-[13px] font-semibold transition-colors ${
                    category === 'food' ? 'text-[#e5cfb4]' : 'text-[#a3a3a3]'
                  }`}>
                    Food
                  </span>
                </div>
              </label>

              {/* Other / General Category Card */}
              <label className="cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  value="other"
                  checked={category === 'other'}
                  onChange={() => setCategory('other')}
                  className="peer sr-only"
                />
                <div className="w-full h-24 bg-[#141414] rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] flex flex-col items-center justify-center gap-2 peer-checked:bg-[#241b2e] peer-checked:border-[#a890d3]/40 peer-checked:shadow-[0_4px_14px_rgba(168,144,211,0.25)] transition-all">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    category === 'other' ? 'bg-[#a890d3] text-[#050505]' : 'bg-[#a890d3]/15 text-[#a890d3]'
                  }`}>
                    <span className="material-symbols-outlined text-[20px] fill-1">event</span>
                  </div>
                  <span className={`text-[13px] font-semibold transition-colors ${
                    category === 'other' ? 'text-[#cbbae8]' : 'text-[#a3a3a3]'
                  }`}>
                    Other
                  </span>
                </div>
              </label>
            </div>

            {/* Additional Categories (Work, Personal, Health) */}
            <div className="grid grid-cols-3 gap-2 mt-1">
              {[
                { id: 'work' as EventCategory, label: 'Work', icon: 'work', activeBg: '#182433', text: '#abc7f5', border: '#7ea5d9' },
                { id: 'personal' as EventCategory, label: 'Personal', icon: 'favorite', activeBg: '#2d1e19', text: '#f2bead', border: '#e09f87' },
                { id: 'health' as EventCategory, label: 'Health', icon: 'fitness_center', activeBg: '#17271e', text: '#9edeb9', border: '#73b692' },
              ].map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setCategory(item.id)}
                  className={`py-2 px-2.5 rounded-xl border flex items-center justify-center gap-1.5 text-[12px] font-medium transition-all ${
                    category === item.id
                      ? 'shadow-xs border-current'
                      : 'bg-[#141414] border-white/[0.08] text-[#a3a3a3] hover:bg-white/[0.05]'
                  }`}
                  style={category === item.id ? { backgroundColor: item.activeBg, color: item.text, borderColor: item.border } : {}}
                >
                  <span className="material-symbols-outlined text-[15px]">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Location / Meeting Input */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between px-1">
              <label htmlFor="eventLocation" className="text-[13px] font-medium text-[#a3a3a3]">
                Location or Video Link
              </label>
              <button
                type="button"
                onClick={() => {
                  setLocation('Google Meet');
                  setIsVirtual(true);
                }}
                className="text-[11px] font-semibold text-[#c2a37d] hover:underline flex items-center gap-0.5"
              >
                <span className="material-symbols-outlined text-[13px]">videocam</span>
                Google Meet
              </button>
            </div>
            <div className="relative w-full h-12 bg-[#141414] shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] rounded-xl flex items-center px-3.5 focus-within:ring-2 focus-within:ring-[#c2a37d] focus-within:border-transparent transition-all">
              <span className="material-symbols-outlined text-[#8e8e93] mr-2 text-[20px]">
                {location.toLowerCase().includes('meet') || location.toLowerCase().includes('zoom')
                  ? 'videocam'
                  : 'location_on'}
              </span>
              <input
                id="eventLocation"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bistro Vida, Menlo Park or Google Meet"
                className="w-full bg-transparent text-[14px] text-[#f5f5f5] placeholder:text-[#666666] focus:outline-none"
              />
            </div>
          </div>

          {/* Attendee / Companion Details (Optional) */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[#a3a3a3] px-1">
              Attendee / Companion (Optional)
            </label>
            <div className="p-3 bg-[#141414] rounded-xl border border-white/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.5)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-1">
                {hasAvatar ? (
                  <img
                    src={SARAH_AVATAR}
                    alt="Sarah"
                    className="w-9 h-9 rounded-full object-cover border border-[#c2a37d]/40 shadow-xs"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-white/[0.06] text-[#a3a3a3] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]">person_add</span>
                  </div>
                )}
                <input
                  type="text"
                  value={attendeeName}
                  onChange={(e) => setAttendeeName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="flex-1 text-[14px] text-[#f5f5f5] bg-transparent focus:outline-none placeholder:text-[#666666]"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setHasAvatar(!hasAvatar);
                  if (!attendeeName && !hasAvatar) {
                    setAttendeeName('Sarah Jenkins');
                  }
                }}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition-colors ${
                  hasAvatar
                    ? 'bg-[#c2a37d]/20 text-[#e5cfb4] border border-[#c2a37d]/30'
                    : 'bg-white/[0.06] text-[#a3a3a3] hover:bg-white/[0.1]'
                }`}
              >
                {hasAvatar ? 'Photo Attached' : '+ Attach Photo'}
              </button>
            </div>
          </div>

          {/* Notes Area */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="eventNotes" className="text-[13px] font-medium text-[#a3a3a3] px-1">
              Notes
            </label>
            <textarea
              id="eventNotes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any details to remember?"
              className="w-full bg-[#141414] p-3.5 rounded-xl text-[14px] text-[#f5f5f5] shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#c2a37d] focus:border-transparent transition-all placeholder:text-[#666666] resize-none"
            />
          </div>

          {/* Actions */}
          <div className="mt-auto pt-4 flex flex-col gap-3">
            <button
              id="save-event-btn"
              type="submit"
              className="w-full h-14 bg-[#c2a37d] hover:bg-[#d4b896] text-[#050505] font-bold text-[16px] rounded-xl shadow-[0_4px_14px_rgba(194,163,125,0.3)] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">check</span>
              {editEvent ? 'Update Event' : 'Save Event'}
            </button>

            {editEvent && onDelete && (
              <button
                type="button"
                onClick={() => onDelete(editEvent.id)}
                className="w-full py-2.5 text-red-400 font-medium text-[14px] hover:bg-red-950/30 rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">delete</span>
                Delete Event
              </button>
            )}
          </div>
        </form>
      </main>
    </div>
  );
};
