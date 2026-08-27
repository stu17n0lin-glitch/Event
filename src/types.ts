export type EventCategory = 'food' | 'work' | 'personal' | 'health' | 'other';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD format (e.g., '2023-10-11')
  time: string; // e.g. '12:30 PM' or '12:30'
  endTime?: string;
  category: EventCategory;
  location?: string;
  notes?: string;
  attendeeName?: string;
  attendeeAvatar?: string;
  isVirtualMeeting?: boolean;
  completed?: boolean;
}

export type NavTab = 'calendar' | 'schedule' | 'categories' | 'settings';

export interface CategoryInfo {
  id: EventCategory;
  label: string;
  icon: string;
  accentColor: string; // Left bar color
  dotColor: string; // Calendar dot color
  badgeBg: string;
  badgeText: string;
  cardBg: string;
  cardActiveBg: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  timezone: string;
  weekStartsOnMonday: boolean;
  notificationsEnabled: boolean;
}
