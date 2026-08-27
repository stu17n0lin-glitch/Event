/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CalendarEvent, EventCategory, NavTab, UserProfile } from './types';
import { INITIAL_EVENTS, DEFAULT_USER } from './data/mockData';
import { parseDateString } from './utils/dateUtils';
import { Header } from './components/Header';
import { CalendarView } from './components/CalendarView';
import { ScheduleView } from './components/ScheduleView';
import { CategoriesView } from './components/CategoriesView';
import { SettingsView } from './components/SettingsView';
import { NewEventScreen } from './components/NewEventScreen';
import { EventDetailModal } from './components/EventDetailModal';
import { UserProfileModal } from './components/UserProfileModal';
import { BottomNav } from './components/BottomNav';

const STORAGE_KEY_EVENTS = 'vibrant_schedule_events_v1';
const STORAGE_KEY_USER = 'vibrant_schedule_user_v1';
const STORAGE_KEY_TODAY = 'vibrant_schedule_today_v1';

export default function App() {
  // Initialize state from localStorage or defaults
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_EVENTS);
      return saved ? JSON.parse(saved) : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  });

  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  // Reference date: defaults to October 11, 2023 to match the provided screenshot
  const [todayDate, setTodayDate] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TODAY);
      return saved || '2023-10-11';
    } catch {
      return '2023-10-11';
    }
  });

  const [selectedDate, setSelectedDate] = useState<string>('2023-10-11');
  const [currentYear, setCurrentYear] = useState<number>(2023);
  const [currentMonth, setCurrentMonth] = useState<number>(9); // 0-indexed: 9 = October
  const [currentTab, setCurrentTab] = useState<NavTab>('calendar');

  // Modal / Subscreen states
  const [isNewEventOpen, setIsNewEventOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [selectedDetailEvent, setSelectedDetailEvent] = useState<CalendarEvent | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(events));
    } catch (e) {
      console.error('Failed saving events to localStorage', e);
    }
  }, [events]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } catch (e) {
      console.error('Failed saving user to localStorage', e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TODAY, todayDate);
    } catch (e) {
      console.error('Failed saving today date to localStorage', e);
    }
  }, [todayDate]);

  // Handlers for month navigation
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleJumpToday = () => {
    const { year, month } = parseDateString(todayDate);
    setCurrentYear(year);
    setCurrentMonth(month);
    setSelectedDate(todayDate);
  };

  // Date selection
  const handleSelectDate = (dateStr: string) => {
    setSelectedDate(dateStr);
    const { year, month } = parseDateString(dateStr);
    if (year !== currentYear || month !== currentMonth) {
      setCurrentYear(year);
      setCurrentMonth(month);
    }
  };

  // Open New Event screen
  const handleOpenNewEvent = (presetDate?: string) => {
    setEditingEvent(null);
    if (presetDate) {
      setSelectedDate(presetDate);
    }
    setIsNewEventOpen(true);
  };

  // Open Edit Event
  const handleOpenEditEvent = (event: CalendarEvent) => {
    setEditingEvent(event);
    setIsNewEventOpen(true);
  };

  // Save Event (Create or Update)
  const handleSaveEvent = (
    eventData: Omit<CalendarEvent, 'id'>,
    existingId?: string
  ) => {
    if (existingId) {
      // Update
      setEvents((prev) =>
        prev.map((e) => (e.id === existingId ? { ...eventData, id: existingId } : e))
      );
    } else {
      // Create new
      const newEvent: CalendarEvent = {
        ...eventData,
        id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      };
      setEvents((prev) => [...prev, newEvent]);
      setSelectedDate(newEvent.date);
      const { year, month } = parseDateString(newEvent.date);
      setCurrentYear(year);
      setCurrentMonth(month);
    }
    setIsNewEventOpen(false);
    setEditingEvent(null);
    setSelectedDetailEvent(null);
  };

  // Delete Event
  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    if (editingEvent?.id === id) {
      setEditingEvent(null);
      setIsNewEventOpen(false);
    }
    if (selectedDetailEvent?.id === id) {
      setSelectedDetailEvent(null);
    }
  };

  // Reset to Demo Data
  const handleResetDemoData = () => {
    setEvents(INITIAL_EVENTS);
    setTodayDate('2023-10-11');
    setSelectedDate('2023-10-11');
    setCurrentYear(2023);
    setCurrentMonth(9);
  };

  // Clear all events
  const handleClearAllEvents = () => {
    setEvents([]);
  };

  // Handle new event with specific category
  const handleOpenNewEventWithCategory = (category: EventCategory) => {
    setEditingEvent({
      id: '',
      title: '',
      date: selectedDate || todayDate,
      time: '12:30 PM',
      category,
    });
    setIsNewEventOpen(true);
  };

  // Switch to schedule tab with category filtered
  const handleSelectCategoryFilter = (_category: EventCategory) => {
    setCurrentTab('schedule');
  };

  // Render New Event Screen if open (matching Screen 2 mockup)
  if (isNewEventOpen) {
    return (
      <NewEventScreen
        initialDate={selectedDate || todayDate}
        editEvent={editingEvent}
        user={user}
        onSave={handleSaveEvent}
        onBack={() => {
          setIsNewEventOpen(false);
          setEditingEvent(null);
        }}
        onDelete={handleDeleteEvent}
      />
    );
  }

  // Header Title mapping
  const getHeaderTitle = () => {
    switch (currentTab) {
      case 'calendar':
        return 'Calendar';
      case 'schedule':
        return 'Schedule';
      case 'categories':
        return 'Categories';
      case 'settings':
        return 'Settings';
      default:
        return 'Calendar';
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e5e5] flex flex-col font-sans selection:bg-[#c2a37d]/30 selection:text-[#f3e5d0]">
      {/* Top Fixed Header */}
      <Header
        title={getHeaderTitle()}
        user={user}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main Screen Content */}
      <main className="pt-16 flex-1 w-full max-w-md mx-auto flex flex-col">
        {currentTab === 'calendar' && (
          <CalendarView
            currentYear={currentYear}
            currentMonth={currentMonth}
            selectedDate={selectedDate}
            todayDate={todayDate}
            events={events}
            onSelectDate={handleSelectDate}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            onJumpToday={handleJumpToday}
            onOpenNewEvent={handleOpenNewEvent}
            onSelectEvent={(evt) => setSelectedDetailEvent(evt)}
          />
        )}

        {currentTab === 'schedule' && (
          <ScheduleView
            events={events}
            todayDate={todayDate}
            onSelectEvent={(evt) => setSelectedDetailEvent(evt)}
            onOpenNewEvent={handleOpenNewEvent}
          />
        )}

        {currentTab === 'categories' && (
          <CategoriesView
            events={events}
            onSelectCategoryFilter={handleSelectCategoryFilter}
            onOpenNewEventWithCategory={handleOpenNewEventWithCategory}
          />
        )}

        {currentTab === 'settings' && (
          <SettingsView
            user={user}
            events={events}
            todayDate={todayDate}
            onUpdateUser={(updated) => setUser((u) => ({ ...u, ...updated }))}
            onResetDemoData={handleResetDemoData}
            onSetTodayDate={(newDate) => {
              setTodayDate(newDate);
              setSelectedDate(newDate);
              const { year, month } = parseDateString(newDate);
              setCurrentYear(year);
              setCurrentMonth(month);
            }}
            onClearAllEvents={handleClearAllEvents}
          />
        )}
      </main>

      {/* Event Detail Modal */}
      <EventDetailModal
        event={selectedDetailEvent}
        onClose={() => setSelectedDetailEvent(null)}
        onEdit={handleOpenEditEvent}
        onDelete={handleDeleteEvent}
      />

      {/* Profile Modal */}
      <UserProfileModal
        user={user}
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onSave={(updated) => setUser((u) => ({ ...u, ...updated }))}
      />

      {/* Bottom Navigation */}
      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
}
