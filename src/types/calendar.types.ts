/**
 * Calendar Event interface
 * Represents a single event in the calendar
 */
export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  color?: EventColor;
  category?: string;
}

/**
 * Available event colors
 */
export type EventColor = 
  | 'blue' 
  | 'green' 
  | 'red' 
  | 'yellow' 
  | 'purple' 
  | 'pink' 
  | 'orange' 
  | 'teal';

/**
 * Calendar view modes
 */
export type CalendarView = 'month' | 'week';

/**
 * Props for the main CalendarView component
 */
export interface CalendarViewProps {
  events: CalendarEvent[];
  onEventAdd: (event: CalendarEvent) => void;
  onEventUpdate: (id: string, updates: Partial<CalendarEvent>) => void;
  onEventDelete: (id: string) => void;
  initialView?: CalendarView;
  initialDate?: Date;
}

/**
 * Calendar state interface
 */
export interface CalendarState {
  currentDate: Date;
  view: CalendarView;
  selectedDate: Date | null;
}

/**
 * Form data for creating/editing events
 */
export interface EventFormData {
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  color: EventColor;
  category: string;
}

/**
 * Form validation errors
 */
export type FormErrors = Partial<Record<keyof EventFormData, string>>;

/**
 * Day cell data
 */
export interface DayCell {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: CalendarEvent[];
}

/**
 * Week data for week view
 */
export interface WeekDay {
  date: Date;
  isToday: boolean;
  events: CalendarEvent[];
}

/**
 * Time slot for week view
 */
export interface TimeSlot {
  hour: number;
  minute: number;
  label: string;
}
