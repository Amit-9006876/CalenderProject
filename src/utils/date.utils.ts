import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval,
  format,
  isSameDay,
  isSameMonth,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  isWithinInterval,
  getHours,
  getMinutes,
  setHours,
  setMinutes,
  differenceInMinutes,
  startOfDay,
  endOfDay,
} from 'date-fns';
import { CalendarEvent, DayCell, WeekDay, TimeSlot } from '@/types/calendar.types';

/**
 * Get all days to display in month view (42 cells = 6 weeks)
 */
export const getMonthDays = (date: Date): Date[] => {
  const start = startOfWeek(startOfMonth(date), { weekStartsOn: 0 });
  const end = endOfWeek(endOfMonth(date), { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
};

/**
 * Get days for week view
 */
export const getWeekDays = (date: Date): Date[] => {
  const start = startOfWeek(date, { weekStartsOn: 0 });
  const end = endOfWeek(date, { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
};

/**
 * Generate time slots for week view (30-minute intervals)
 */
export const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let hour = 0; hour < 24; hour++) {
    slots.push({
      hour,
      minute: 0,
      label: format(setHours(setMinutes(new Date(), 0), hour), 'h:mm a'),
    });
    slots.push({
      hour,
      minute: 30,
      label: format(setHours(setMinutes(new Date(), 30), hour), 'h:mm a'),
    });
  }
  return slots;
};

/**
 * Check if date is today
 */
export const isToday = (date: Date): boolean => {
  return isSameDay(date, new Date());
};

/**
 * Check if date is in current month
 */
export const isCurrentMonth = (date: Date, currentDate: Date): boolean => {
  return isSameMonth(date, currentDate);
};

/**
 * Get events for a specific day
 */
export const getEventsForDay = (date: Date, events: CalendarEvent[]): CalendarEvent[] => {
  const dayStart = startOfDay(date);
  const dayEnd = endOfDay(date);
  
  return events.filter(event => {
    const eventStart = new Date(event.startDate);
    const eventEnd = new Date(event.endDate);
    
    return (
      isWithinInterval(dayStart, { start: eventStart, end: eventEnd }) ||
      isWithinInterval(eventStart, { start: dayStart, end: dayEnd }) ||
      (eventStart <= dayStart && eventEnd >= dayEnd)
    );
  });
};

/**
 * Generate day cells for month view
 */
export const generateDayCells = (currentDate: Date, events: CalendarEvent[]): DayCell[] => {
  const days = getMonthDays(currentDate);
  
  return days.map(date => ({
    date,
    isCurrentMonth: isCurrentMonth(date, currentDate),
    isToday: isToday(date),
    events: getEventsForDay(date, events),
  }));
};

/**
 * Generate week days for week view
 */
export const generateWeekDays = (currentDate: Date, events: CalendarEvent[]): WeekDay[] => {
  const days = getWeekDays(currentDate);
  
  return days.map(date => ({
    date,
    isToday: isToday(date),
    events: getEventsForDay(date, events),
  }));
};

/**
 * Navigate to next month
 */
export const goToNextMonth = (date: Date): Date => addMonths(date, 1);

/**
 * Navigate to previous month
 */
export const goToPreviousMonth = (date: Date): Date => subMonths(date, 1);

/**
 * Navigate to next week
 */
export const goToNextWeek = (date: Date): Date => addWeeks(date, 1);

/**
 * Navigate to previous week
 */
export const goToPreviousWeek = (date: Date): Date => subWeeks(date, 1);

/**
 * Format date for display
 */
export const formatDate = (date: Date, formatStr: string): string => {
  return format(date, formatStr);
};

/**
 * Calculate event position in week view (top offset in pixels)
 */
export const getEventTopPosition = (startDate: Date, slotHeight: number = 48): number => {
  const hours = getHours(startDate);
  const minutes = getMinutes(startDate);
  return (hours * 2 + Math.floor(minutes / 30)) * slotHeight;
};

/**
 * Calculate event height in week view
 */
export const getEventHeight = (startDate: Date, endDate: Date, slotHeight: number = 48): number => {
  const durationMinutes = differenceInMinutes(endDate, startDate);
  return Math.max((durationMinutes / 30) * slotHeight, slotHeight);
};

/**
 * Generate a unique ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Get month name and year
 */
export const getMonthYearDisplay = (date: Date): string => {
  return format(date, 'MMMM yyyy');
};

/**
 * Get week range display
 */
export const getWeekRangeDisplay = (date: Date): string => {
  const start = startOfWeek(date, { weekStartsOn: 0 });
  const end = endOfWeek(date, { weekStartsOn: 0 });
  return `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`;
};
