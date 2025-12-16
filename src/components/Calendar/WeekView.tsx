import React, { useMemo, useCallback } from 'react';
import { CalendarEvent } from '@/types/calendar.types';
import { 
  generateWeekDays, 
  generateTimeSlots, 
  formatDate,
  getEventTopPosition,
  getEventHeight,
} from '@/utils/date.utils';
import { getEventColorClass, getEventTextColorClass, sortEventsByTime } from '@/utils/event.utils';
import { clsx } from 'clsx';

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  selectedDate: Date | null;
  onDateClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
  onTimeSlotClick: (date: Date, hour: number, minute: number) => void;
}

const SLOT_HEIGHT = 48;

/**
 * Week View component
 * Displays a 7-day horizontal layout with time slots
 */
export const WeekView: React.FC<WeekViewProps> = ({
  currentDate,
  events,
  selectedDate,
  onDateClick,
  onEventClick,
  onTimeSlotClick,
}) => {
  const weekDays = useMemo(
    () => generateWeekDays(currentDate, events),
    [currentDate, events]
  );

  const timeSlots = useMemo(() => generateTimeSlots(), []);

  const handleTimeSlotClick = useCallback((date: Date, hour: number, minute: number) => {
    const slotDate = new Date(date);
    slotDate.setHours(hour, minute, 0, 0);
    onTimeSlotClick(date, hour, minute);
  }, [onTimeSlotClick]);

  const getEventsForDayColumn = (date: Date): CalendarEvent[] => {
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setHours(23, 59, 59, 999);

    return sortEventsByTime(
      events.filter(event => {
        const eventStart = new Date(event.startDate);
        return (
          eventStart >= dayStart && eventStart <= dayEnd
        );
      })
    );
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Header with day names */}
      <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border bg-muted sticky top-0 z-10">
        <div className="px-2 py-3" /> {/* Empty cell for time column */}
        {weekDays.map((day) => (
          <div
            key={day.date.toISOString()}
            className={clsx(
              'px-2 py-3 text-center border-l border-border',
              day.isToday && 'bg-primary-light'
            )}
          >
            <div className="text-xs text-muted-foreground">
              {formatDate(day.date, 'EEE')}
            </div>
            <div
              className={clsx(
                'text-lg font-semibold',
                day.isToday ? 'text-primary' : 'text-foreground'
              )}
            >
              {formatDate(day.date, 'd')}
            </div>
          </div>
        ))}
      </div>

      {/* Time grid */}
      <div className="overflow-y-auto max-h-[600px] scrollbar-thin">
        <div className="grid grid-cols-[60px_repeat(7,1fr)] relative">
          {/* Time labels */}
          <div className="sticky left-0 bg-card z-5">
            {timeSlots.filter((_, i) => i % 2 === 0).map((slot) => (
              <div
                key={`${slot.hour}-${slot.minute}`}
                className="h-24 px-2 text-xs text-muted-foreground text-right pr-3 pt-1 border-b border-border"
              >
                {slot.label}
              </div>
            ))}
          </div>

          {/* Day columns */}
          {weekDays.map((day) => {
            const dayEvents = getEventsForDayColumn(day.date);
            
            return (
              <div
                key={day.date.toISOString()}
                className="relative border-l border-border"
              >
                {/* Time slot backgrounds */}
                {timeSlots.map((slot, index) => (
                  <div
                    key={`${slot.hour}-${slot.minute}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleTimeSlotClick(day.date, slot.hour, slot.minute)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleTimeSlotClick(day.date, slot.hour, slot.minute);
                      }
                    }}
                    className={clsx(
                      'time-slot h-12',
                      index % 2 === 0 && 'border-t border-border',
                      day.isToday && 'bg-primary-light/30'
                    )}
                    aria-label={`${formatDate(day.date, 'MMMM d')}, ${slot.label}`}
                  />
                ))}

                {/* Events overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  {dayEvents.map((event, eventIndex) => {
                    const top = getEventTopPosition(new Date(event.startDate), SLOT_HEIGHT);
                    const height = getEventHeight(
                      new Date(event.startDate),
                      new Date(event.endDate),
                      SLOT_HEIGHT
                    );
                    
                    // Handle overlapping events
                    const width = dayEvents.length > 1 ? `${100 / dayEvents.length}%` : '100%';
                    const left = `${(eventIndex * 100) / dayEvents.length}%`;

                    return (
                      <button
                        key={event.id}
                        onClick={() => onEventClick(event)}
                        style={{
                          top: `${top}px`,
                          height: `${Math.max(height, 24)}px`,
                          width,
                          left,
                        }}
                        className={clsx(
                          'absolute px-2 py-1 mx-0.5 rounded text-xs overflow-hidden pointer-events-auto',
                          'transition-all duration-150 hover:shadow-md hover:z-10',
                          getEventColorClass(event.color),
                          getEventTextColorClass(event.color)
                        )}
                        aria-label={`Event: ${event.title} at ${formatDate(new Date(event.startDate), 'h:mm a')}`}
                      >
                        <div className="font-medium truncate">{event.title}</div>
                        {height > 40 && (
                          <div className="text-xs opacity-80 truncate">
                            {formatDate(new Date(event.startDate), 'h:mm a')}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeekView;
