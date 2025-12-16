import React, { useState, useCallback, useMemo } from 'react';
import { CalendarEvent, CalendarViewProps, CalendarView as ViewType } from '@/types/calendar.types';
import useCalendar from '@/hooks/useCalendar';
import CalendarHeader from './CalendarHeader';
import MonthView from './MonthView';
import WeekView from './WeekView';
import EventModal from './EventModal';
import Button from '@/components/primitives/Button';

/**
 * Main Calendar View component
 * A fully interactive date/event management interface
 */
export const CalendarView: React.FC<CalendarViewProps> = ({
  events,
  onEventAdd,
  onEventUpdate,
  onEventDelete,
  initialView = 'month',
  initialDate = new Date(),
}) => {
  const {
    currentDate,
    view,
    selectedDate,
    displayText,
    goToNext,
    goToPrevious,
    goToToday,
    setView,
    selectDate,
  } = useCalendar(initialDate, initialView);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [modalDate, setModalDate] = useState<Date | null>(null);

  // Open modal for creating new event
  const handleDateClick = useCallback((date: Date) => {
    selectDate(date);
    setEditingEvent(null);
    setModalDate(date);
    setIsModalOpen(true);
  }, [selectDate]);

  // Open modal for editing event
  const handleEventClick = useCallback((event: CalendarEvent) => {
    setEditingEvent(event);
    setModalDate(null);
    setIsModalOpen(true);
  }, []);

  // Handle time slot click in week view
  const handleTimeSlotClick = useCallback((date: Date, hour: number, minute: number) => {
    const slotDate = new Date(date);
    slotDate.setHours(hour, minute, 0, 0);
    selectDate(slotDate);
    setEditingEvent(null);
    setModalDate(slotDate);
    setIsModalOpen(true);
  }, [selectDate]);

  // Close modal
  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingEvent(null);
    setModalDate(null);
  }, []);

  // Handle view change
  const handleViewChange = useCallback((newView: ViewType) => {
    setView(newView);
  }, [setView]);

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Header with navigation and controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <CalendarHeader
          displayText={displayText}
          view={view}
          onPrevious={goToPrevious}
          onNext={goToNext}
          onToday={goToToday}
          onViewChange={handleViewChange}
        />
        
        <Button
          variant="primary"
          onClick={() => {
            setEditingEvent(null);
            setModalDate(new Date());
            setIsModalOpen(true);
          }}
          className="shrink-0"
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
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
          Add Event
        </Button>
      </div>

      {/* Calendar views */}
      {view === 'month' ? (
        <MonthView
          currentDate={currentDate}
          events={events}
          selectedDate={selectedDate}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
        />
      ) : (
        <WeekView
          currentDate={currentDate}
          events={events}
          selectedDate={selectedDate}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
          onTimeSlotClick={handleTimeSlotClick}
        />
      )}

      {/* Event Modal */}
      <EventModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={onEventAdd}
        onUpdate={onEventUpdate}
        onDelete={onEventDelete}
        event={editingEvent}
        selectedDate={modalDate}
      />
    </div>
  );
};

export default CalendarView;
