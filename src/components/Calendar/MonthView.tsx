import React, { useMemo, useCallback } from 'react';
import { CalendarEvent } from '@/types/calendar.types';
import { generateDayCells } from '@/utils/date.utils';
import CalendarCell from './CalendarCell';

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface MonthViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  selectedDate: Date | null;
  onDateClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

/**
 * Month View component
 * Displays a 42-cell grid (6 weeks) for the month view
 */
export const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  events,
  selectedDate,
  onDateClick,
  onEventClick,
}) => {
  const dayCells = useMemo(
    () => generateDayCells(currentDate, events),
    [currentDate, events]
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent, date: Date) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onDateClick(date);
    }
  }, [onDateClick]);

  const isSameDay = (date1: Date | null, date2: Date): boolean => {
    if (!date1) return false;
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-border bg-muted">
        {WEEKDAY_NAMES.map((day) => (
          <div
            key={day}
            className="px-2 py-3 text-center text-sm font-semibold text-muted-foreground"
          >
            <span className="hidden sm:inline">{day}</span>
            <span className="sm:hidden">{day.charAt(0)}</span>
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div 
        className="grid grid-cols-7"
        role="grid"
        aria-label="Calendar"
      >
        {dayCells.map((cell, index) => (
          <CalendarCell
            key={index}
            cell={cell}
            isSelected={isSameDay(selectedDate, cell.date)}
            onClick={onDateClick}
            onEventClick={onEventClick}
            onKeyDown={handleKeyDown}
          />
        ))}
      </div>
    </div>
  );
};

export default MonthView;
