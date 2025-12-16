import { useState, useCallback, useMemo } from 'react';
import { CalendarView, CalendarState } from '@/types/calendar.types';
import { 
  goToNextMonth, 
  goToPreviousMonth, 
  goToNextWeek, 
  goToPreviousWeek,
  getMonthYearDisplay,
  getWeekRangeDisplay,
} from '@/utils/date.utils';

/**
 * Custom hook for managing calendar navigation and state
 */
export const useCalendar = (
  initialDate: Date = new Date(),
  initialView: CalendarView = 'month'
) => {
  const [state, setState] = useState<CalendarState>({
    currentDate: initialDate,
    view: initialView,
    selectedDate: null,
  });

  const goToNext = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: prev.view === 'month' 
        ? goToNextMonth(prev.currentDate)
        : goToNextWeek(prev.currentDate),
    }));
  }, []);

  const goToPrevious = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: prev.view === 'month'
        ? goToPreviousMonth(prev.currentDate)
        : goToPreviousWeek(prev.currentDate),
    }));
  }, []);

  const goToToday = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: new Date(),
    }));
  }, []);

  const setView = useCallback((view: CalendarView) => {
    setState(prev => ({
      ...prev,
      view,
    }));
  }, []);

  const selectDate = useCallback((date: Date | null) => {
    setState(prev => ({
      ...prev,
      selectedDate: date,
    }));
  }, []);

  const goToDate = useCallback((date: Date) => {
    setState(prev => ({
      ...prev,
      currentDate: date,
    }));
  }, []);

  const displayText = useMemo(() => {
    return state.view === 'month'
      ? getMonthYearDisplay(state.currentDate)
      : getWeekRangeDisplay(state.currentDate);
  }, [state.currentDate, state.view]);

  return {
    ...state,
    displayText,
    goToNext,
    goToPrevious,
    goToToday,
    setView,
    selectDate,
    goToDate,
  };
};

export default useCalendar;
