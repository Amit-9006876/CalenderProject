import React from 'react';
import { CalendarView } from '@/types/calendar.types';
import Button from '@/components/primitives/Button';
import { clsx } from 'clsx';

interface CalendarHeaderProps {
  displayText: string;
  view: CalendarView;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewChange: (view: CalendarView) => void;
}

/**
 * Calendar Header component
 * Contains navigation controls and view toggle
 */
export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  displayText,
  view,
  onPrevious,
  onNext,
  onToday,
  onViewChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
      {/* Navigation */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onPrevious}
          aria-label="Previous"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          onClick={onNext}
          aria-label="Next"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onToday}
        >
          Today
        </Button>

        <h2 className="text-xl font-semibold text-foreground ml-2">
          {displayText}
        </h2>
      </div>

      {/* View toggle */}
      <div className="flex items-center bg-muted rounded-lg p-1">
        <button
          onClick={() => onViewChange('month')}
          className={clsx(
            'px-4 py-2 text-sm font-medium rounded-md transition-all duration-200',
            view === 'month'
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
          aria-pressed={view === 'month'}
        >
          Month
        </button>
        <button
          onClick={() => onViewChange('week')}
          className={clsx(
            'px-4 py-2 text-sm font-medium rounded-md transition-all duration-200',
            view === 'week'
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
          aria-pressed={view === 'week'}
        >
          Week
        </button>
      </div>
    </div>
  );
};

export default CalendarHeader;
