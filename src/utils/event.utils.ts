import { CalendarEvent, EventColor, EventFormData, FormErrors } from '@/types/calendar.types';
import { generateId } from './date.utils';

/**
 * Available event colors with their display values
 */
export const EVENT_COLORS: { value: EventColor; label: string; className: string }[] = [
  { value: 'blue', label: 'Blue', className: 'bg-event-blue' },
  { value: 'green', label: 'Green', className: 'bg-event-green' },
  { value: 'red', label: 'Red', className: 'bg-event-red' },
  { value: 'yellow', label: 'Yellow', className: 'bg-event-yellow' },
  { value: 'purple', label: 'Purple', className: 'bg-event-purple' },
  { value: 'pink', label: 'Pink', className: 'bg-event-pink' },
  { value: 'orange', label: 'Orange', className: 'bg-event-orange' },
  { value: 'teal', label: 'Teal', className: 'bg-event-teal' },
];

/**
 * Available categories
 */
export const EVENT_CATEGORIES = [
  'Work',
  'Personal',
  'Meeting',
  'Holiday',
  'Reminder',
  'Other',
];

/**
 * Get color class for an event
 */
export const getEventColorClass = (color?: EventColor): string => {
  const colorConfig = EVENT_COLORS.find(c => c.value === color);
  return colorConfig?.className || 'bg-event-blue';
};

/**
 * Get text color class for an event (ensures contrast)
 */
export const getEventTextColorClass = (color?: EventColor): string => {
  if (color === 'yellow') {
    return 'text-foreground';
  }
  return 'text-primary-foreground';
};

/**
 * Validate event form data
 */
export const validateEventForm = (data: EventFormData): FormErrors => {
  const errors: FormErrors = {};

  if (!data.title.trim()) {
    errors.title = 'Title is required';
  } else if (data.title.length > 100) {
    errors.title = 'Title must be 100 characters or less';
  }

  if (data.description && data.description.length > 500) {
    errors.description = 'Description must be 500 characters or less';
  }

  if (!data.startDate) {
    errors.startDate = 'Start date is required';
  }

  if (!data.endDate) {
    errors.endDate = 'End date is required';
  }

  if (data.startDate && data.endDate && data.endDate <= data.startDate) {
    errors.endDate = 'End date must be after start date';
  }

  return errors;
};

/**
 * Create a new event from form data
 */
export const createEventFromForm = (data: EventFormData): CalendarEvent => {
  return {
    id: generateId(),
    title: data.title.trim(),
    description: data.description?.trim() || undefined,
    startDate: data.startDate,
    endDate: data.endDate,
    color: data.color,
    category: data.category || undefined,
  };
};

/**
 * Get default form data for a new event
 */
export const getDefaultFormData = (date?: Date): EventFormData => {
  const now = date || new Date();
  const start = new Date(now);
  start.setMinutes(0, 0, 0);
  
  const end = new Date(start);
  end.setHours(end.getHours() + 1);

  return {
    title: '',
    description: '',
    startDate: start,
    endDate: end,
    color: 'blue',
    category: '',
  };
};

/**
 * Convert event to form data for editing
 */
export const eventToFormData = (event: CalendarEvent): EventFormData => {
  return {
    title: event.title,
    description: event.description || '',
    startDate: new Date(event.startDate),
    endDate: new Date(event.endDate),
    color: event.color || 'blue',
    category: event.category || '',
  };
};

/**
 * Sort events by start time
 */
export const sortEventsByTime = (events: CalendarEvent[]): CalendarEvent[] => {
  return [...events].sort((a, b) => 
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
};

/**
 * Filter events by category
 */
export const filterEventsByCategory = (
  events: CalendarEvent[], 
  category: string
): CalendarEvent[] => {
  if (!category) return events;
  return events.filter(event => event.category === category);
};

/**
 * Search events by title
 */
export const searchEvents = (events: CalendarEvent[], query: string): CalendarEvent[] => {
  if (!query.trim()) return events;
  const lowerQuery = query.toLowerCase();
  return events.filter(event => 
    event.title.toLowerCase().includes(lowerQuery) ||
    event.description?.toLowerCase().includes(lowerQuery)
  );
};
