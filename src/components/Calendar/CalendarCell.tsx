import React, { memo, useCallback } from 'react';
import { CalendarEvent, DayCell } from '@/types/calendar.types';
import { formatDate } from '@/utils/date.utils';
import { getEventColorClass, getEventTextColorClass, sortEventsByTime } from '@/utils/event.utils';
import { clsx } from 'clsx';

interface CalendarCellProps {
  cell: DayCell;
  isSelected: boolean;
  onClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
  onKeyDown: (e: React.KeyboardEvent, date: Date) => void;
}

/**
 * Calendar Cell component for month view
 * Displays a single day with its events
 */
export const CalendarCell: React.FC<CalendarCellProps> = memo(({
  cell,
  isSelected,
  onClick,
  onEventClick,
  onKeyDown,
}) => {
  const { date, isCurrentMonth, isToday, events } = cell;
  const sortedEvents = sortEventsByTime(events);
  const displayedEvents = sortedEvents.slice(0, 3);
  const moreCount = events.length - 3;
  const dayNumber = formatDate(date, 'd');
  const monthName = formatDate(date, 'MMMM');
  const year = formatDate(date, 'yyyy');

  const handleClick = useCallback(() => {
    onClick(date);
  }, [onClick, date]);

  const handleEventClick = useCallback((e: React.MouseEvent, event: CalendarEvent) => {
    e.stopPropagation();
    onEventClick(event);
  }, [onEventClick]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    onKeyDown(e, date);
  }, [onKeyDown, date]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${monthName} ${dayNumber}, ${year}. ${events.length} events.`}
      aria-pressed={isSelected}
      onClick={handleClick}
      onKeyDown={handleKeyPress}
      className={clsx(
        'calendar-cell focus-ring min-h-[100px] md:min-h-[120px]',
        !isCurrentMonth && 'calendar-cell-adjacent',
        isToday && 'calendar-cell-today',
        isSelected && 'calendar-cell-selected'
      )}
    >
      {/* Day number */}
      <div className="flex items-center justify-between mb-1">
        <span
          className={clsx(
            'inline-flex items-center justify-center text-sm font-medium',
            isToday && 'w-7 h-7 rounded-full bg-primary text-primary-foreground',
            !isToday && !isCurrentMonth && 'text-calendar-adjacent',
            !isToday && isCurrentMonth && 'text-foreground'
          )}
        >
          {dayNumber}
        </span>
        
        {moreCount > 0 && (
          <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
            +{moreCount} more
          </span>
        )}
      </div>

      {/* Events */}
      <div className="space-y-1">
        {displayedEvents.map((event) => (
          <button
            key={event.id}
            onClick={(e) => handleEventClick(e, event)}
            className={clsx(
              'event-chip w-full text-left',
              getEventColorClass(event.color),
              getEventTextColorClass(event.color)
            )}
            aria-label={`Event: ${event.title}`}
          >
            {event.title}
          </button>
        ))}
      </div>
    </div>
  );
});

CalendarCell.displayName = 'CalendarCell';

export default CalendarCell;
