import React from 'react';
import { UserProfile } from '../types';

interface HeaderProps {
  title: string;
  user: UserProfile;
  showBack?: boolean;
  onBack?: () => void;
  onOpenProfile: () => void;
  rightAction?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  user,
  showBack = false,
  onBack,
  onOpenProfile,
  rightAction,
}) => {
  return (
    <header
      id="app-header"
      className="fixed top-0 left-0 right-0 w-full z-40 bg-[#050505]/90 backdrop-blur-xl pt-safe shadow-[0_1px_12px_rgba(0,0,0,0.6)] border-b border-white/[0.08]"
    >
      <div className="max-w-md mx-auto h-16 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showBack && (
            <button
              id="header-back-btn"
              onClick={onBack}
              className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#c2a37d] hover:bg-white/[0.06] active:scale-95 transition-all"
              aria-label="Go back"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
          )}
          <h1 className="text-[20px] font-semibold tracking-tight text-[#f5f5f5]">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {rightAction}
          <button
            id="header-user-avatar-btn"
            onClick={onOpenProfile}
            className="w-8 h-8 rounded-full bg-[#c2a37d] flex items-center justify-center shadow-sm hover:ring-2 hover:ring-[#c2a37d]/60 active:scale-95 transition-all overflow-hidden"
            title={`Logged in as ${user.name}`}
            aria-label="User profile"
          >
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="material-symbols-outlined text-[#050505] text-[18px]">
                person
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
