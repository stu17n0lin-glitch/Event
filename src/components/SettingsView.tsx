import React from 'react';
import { CalendarEvent, UserProfile } from '../types';

interface SettingsViewProps {
  user: UserProfile;
  events: CalendarEvent[];
  todayDate: string;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onResetDemoData: () => void;
  onSetTodayDate: (dateStr: string) => void;
  onClearAllEvents: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  events,
  todayDate,
  onUpdateUser,
  onResetDemoData,
  onSetTodayDate,
  onClearAllEvents,
}) => {
  const isOct11 = todayDate === '2023-10-11';
  const realCurrentDate = new Date().toISOString().split('T')[0];

  const handleExport = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(events, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `vibrant_schedule_${todayDate}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="flex flex-col w-full pb-28 pt-4 px-4 max-w-md mx-auto min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-[22px] font-bold text-[#f5f5f5] tracking-tight">Settings</h2>
        <p className="text-[13px] text-[#a3a3a3]">Preferences & calendar configuration</p>
      </div>

      <div className="flex flex-col gap-4">
        {/* Profile Card */}
        <div className="bg-[#141414] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08] flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#c2a37d] flex items-center justify-center text-[#050505] text-[20px] shrink-0 font-bold overflow-hidden shadow-xs border border-white/10">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover rounded-full" />
            ) : (
              <span className="material-symbols-outlined text-[24px]">person</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-[16px] font-bold text-[#f5f5f5] truncate">{user.name}</h3>
            <p className="text-[12px] text-[#a3a3a3] truncate">{user.email}</p>
            <p className="text-[11px] text-[#8e8e93]">{user.timezone}</p>
          </div>
        </div>

        {/* Demo Mode / Date Switcher */}
        <div className="bg-[#141414] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08]">
          <h3 className="text-[15px] font-bold text-[#f5f5f5] mb-2 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#c2a37d] text-[18px]">tune</span>
            Mockup Date & Demo Dataset
          </h3>
          <p className="text-[12px] text-[#a3a3a3] mb-3 leading-relaxed">
            Switch between the design mockup preset (Wednesday, Oct 11, 2023) and today&apos;s real-world live date.
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onSetTodayDate('2023-10-11');
              }}
              className={`p-3 rounded-xl text-left border transition-all ${
                isOct11
                  ? 'bg-[#2a221a] border-[#c2a37d]/40 shadow-xs'
                  : 'bg-[#1a1a1a] border-white/[0.08] hover:bg-white/[0.05]'
              }`}
            >
              <span className="block text-[13px] font-bold text-[#e5cfb4]">
                October 11, 2023
              </span>
              <span className="text-[11px] text-[#a3a3a3]">Design Mockup Date</span>
            </button>

            <button
              onClick={() => {
                onSetTodayDate(realCurrentDate);
              }}
              className={`p-3 rounded-xl text-left border transition-all ${
                !isOct11
                  ? 'bg-[#182433] border-[#7ea5d9]/40 shadow-xs'
                  : 'bg-[#1a1a1a] border-white/[0.08] hover:bg-white/[0.05]'
              }`}
            >
              <span className="block text-[13px] font-bold text-[#abc7f5]">
                Live System Date
              </span>
              <span className="text-[11px] text-[#a3a3a3]">{realCurrentDate}</span>
            </button>
          </div>

          <button
            onClick={onResetDemoData}
            className="w-full mt-3 py-2.5 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-[#c2a37d] font-semibold text-[13px] border border-white/[0.08] flex items-center justify-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">restore</span>
            Reset Demo Events (October 2023)
          </button>
        </div>

        {/* Preferences */}
        <div className="bg-[#141414] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08]">
          <h3 className="text-[15px] font-bold text-[#f5f5f5] mb-3">Preferences</h3>

          <div className="flex flex-col gap-3.5">
            {/* Week Starts on Monday */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[14px] font-semibold text-[#f5f5f5]">Start week on Monday</p>
                <p className="text-[11px] text-[#a3a3a3]">Matches European & ISO calendar grid</p>
              </div>
              <button
                onClick={() =>
                  onUpdateUser({ weekStartsOnMonday: !user.weekStartsOnMonday })
                }
                className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out ${
                  user.weekStartsOnMonday ? 'bg-[#c2a37d]' : 'bg-white/15'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200 ease-in-out ${
                    user.weekStartsOnMonday ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
              <div>
                <p className="text-[14px] font-semibold text-[#f5f5f5]">Event Reminders</p>
                <p className="text-[11px] text-[#a3a3a3]">15 minutes before meeting</p>
              </div>
              <button
                onClick={() =>
                  onUpdateUser({ notificationsEnabled: !user.notificationsEnabled })
                }
                className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out ${
                  user.notificationsEnabled ? 'bg-[#c2a37d]' : 'bg-white/15'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200 ease-in-out ${
                    user.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-[#141414] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.5)] border border-white/[0.08]">
          <h3 className="text-[15px] font-bold text-[#f5f5f5] mb-3">Data & Storage</h3>

          <div className="flex flex-col gap-2">
            <button
              onClick={handleExport}
              className="w-full py-2.5 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-[#f5f5f5] font-semibold text-[13px] border border-white/[0.08] flex items-center justify-center gap-2 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-[#c2a37d]">download</span>
              Export Calendar JSON ({events.length} events)
            </button>

            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear all calendar events?')) {
                  onClearAllEvents();
                }
              }}
              className="w-full py-2.5 px-3 rounded-xl hover:bg-red-950/30 text-red-400 font-semibold text-[13px] flex items-center justify-center gap-2 transition-colors border border-red-900/30"
            >
              <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
              Clear All Events
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
