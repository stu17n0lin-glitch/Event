import React, { useState } from 'react';
import { UserProfile } from '../types';

interface UserProfileModalProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: Partial<UserProfile>) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  user,
  isOpen,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [timezone, setTimezone] = useState(user.timezone);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, email, timezone });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-md bg-[#121212] text-[#e5e5e5] rounded-t-3xl sm:rounded-2xl shadow-2xl p-5 border border-white/10 overflow-hidden animate-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4 sm:hidden"></div>

        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[18px] font-bold text-[#f5f5f5]">Account Profile</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/[0.06] text-[#a3a3a3] flex items-center justify-center hover:bg-white/[0.1] hover:text-[#f5f5f5]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <div className="flex items-center gap-4 py-2">
            <div className="w-14 h-14 rounded-full bg-[#c2a37d] text-[#050505] flex items-center justify-center text-[24px] font-bold shadow-xs">
              {name.charAt(0) || 'A'}
            </div>
            <div>
              <p className="text-[15px] font-bold text-[#f5f5f5]">{name}</p>
              <p className="text-[12px] text-[#a3a3a3]">{email}</p>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] font-medium text-[#a3a3a3]">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 px-3 bg-[#1a1a1a] border border-white/[0.08] rounded-xl text-[14px] text-[#f5f5f5] focus:outline-none focus:ring-2 focus:ring-[#c2a37d]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] font-medium text-[#a3a3a3]">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-3 bg-[#1a1a1a] border border-white/[0.08] rounded-xl text-[14px] text-[#f5f5f5] focus:outline-none focus:ring-2 focus:ring-[#c2a37d]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] font-medium text-[#a3a3a3]">Timezone</label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full h-11 px-3 bg-[#1a1a1a] border border-white/[0.08] rounded-xl text-[14px] text-[#f5f5f5] focus:outline-none focus:ring-2 focus:ring-[#c2a37d]"
            >
              <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST)</option>
              <option value="America/New_York (EST)">America/New_York (EST)</option>
              <option value="Europe/London (GMT)">Europe/London (GMT)</option>
              <option value="Asia/Tokyo (JST)">Asia/Tokyo (JST)</option>
              <option value="Asia/Singapore (SGT)">Asia/Singapore (SGT)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full h-12 mt-2 bg-[#c2a37d] hover:bg-[#d4b896] text-[#050505] font-bold text-[15px] rounded-xl transition-all shadow-[0_4px_14px_rgba(194,163,125,0.3)] active:scale-95"
          >
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};
