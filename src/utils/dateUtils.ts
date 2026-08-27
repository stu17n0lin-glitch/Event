// Helper utilities for date calculations and formatting

export function formatMonthYear(year: number, month: number): string {
  const date = new Date(year, month, 1);
  return date.toLocaleString('default', { month: 'long', year: 'numeric' });
}

export function formatDateString(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function parseDateString(dateStr: string): { year: number; month: number; day: number } {
  const parts = dateStr.split('-').map(Number);
  return {
    year: parts[0] || 2023,
    month: (parts[1] || 10) - 1, // 0-indexed month
    day: parts[2] || 11,
  };
}

export function getFullDateHeading(dateStr: string, todayStr: string): { title: string; subtitle: string } {
  const { year, month, day } = parseDateString(dateStr);
  const date = new Date(year, month, day);
  
  const isToday = dateStr === todayStr;
  const isTomorrow = (() => {
    const today = new Date(todayStr);
    today.setDate(today.getDate() + 1);
    return dateStr === formatDateString(today.getFullYear(), today.getMonth(), today.getDate());
  })();

  const title = isToday ? 'Today' : isTomorrow ? 'Tomorrow' : date.toLocaleDateString('default', { weekday: 'long' });
  const subtitle = date.toLocaleDateString('default', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return { title, subtitle };
}

export interface MonthGridDay {
  dayNumber: number;
  dateString: string;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
}

export function generateCalendarGrid(
  year: number,
  month: number,
  selectedDate: string,
  todayDate: string
): MonthGridDay[] {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  // In standard Monday-first week (0 = Mon, 6 = Sun):
  let firstDayIndex = firstDayOfMonth.getDay() - 1;
  if (firstDayIndex === -1) firstDayIndex = 6; // Sunday becomes 6

  const prevMonthLastDay = new Date(year, month, 0).getDate();
  const daysInCurrentMonth = lastDayOfMonth.getDate();

  const grid: MonthGridDay[] = [];

  // Previous month padding days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const dayNumber = prevMonthLastDay - i;
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const dateString = formatDateString(prevYear, prevMonth, dayNumber);
    grid.push({
      dayNumber,
      dateString,
      isCurrentMonth: false,
      isToday: dateString === todayDate,
      isSelected: dateString === selectedDate,
    });
  }

  // Current month days
  for (let i = 1; i <= daysInCurrentMonth; i++) {
    const dateString = formatDateString(year, month, i);
    grid.push({
      dayNumber: i,
      dateString,
      isCurrentMonth: true,
      isToday: dateString === todayDate,
      isSelected: dateString === selectedDate,
    });
  }

  // Next month padding days to complete 5 or 6 weeks (up to 35 or 42 cells)
  const remainingCells = 35 - grid.length;
  const targetTotal = remainingCells >= 0 ? 35 : 42;
  const nextDaysNeeded = targetTotal - grid.length;

  for (let i = 1; i <= nextDaysNeeded; i++) {
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    const dateString = formatDateString(nextYear, nextMonth, i);
    grid.push({
      dayNumber: i,
      dateString,
      isCurrentMonth: false,
      isToday: dateString === todayDate,
      isSelected: dateString === selectedDate,
    });
  }

  return grid;
}
