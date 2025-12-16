import React from 'react';
import { CalendarView } from '@/components/Calendar';
import { CalendarEvent } from '@/types/calendar.types';
import useEventManager from '@/hooks/useEventManager';
import { addDays, setHours, setMinutes } from 'date-fns';

// Sample events for demonstration
const generateSampleEvents = (): CalendarEvent[] => {
  const today = new Date();
  const events: CalendarEvent[] = [
    {
      id: '1',
      title: 'Team Standup',
      description: 'Daily team standup meeting to discuss progress and blockers',
      startDate: setMinutes(setHours(today, 9), 0),
      endDate: setMinutes(setHours(today, 9), 30),
      color: 'blue',
      category: 'Meeting',
    },
    {
      id: '2',
      title: 'Project Review',
      description: 'Review Q4 project milestones and deliverables',
      startDate: setMinutes(setHours(today, 14), 0),
      endDate: setMinutes(setHours(today, 15), 30),
      color: 'purple',
      category: 'Work',
    },
    {
      id: '3',
      title: 'Lunch with Sarah',
      startDate: setMinutes(setHours(addDays(today, 1), 12), 0),
      endDate: setMinutes(setHours(addDays(today, 1), 13), 0),
      color: 'green',
      category: 'Personal',
    },
    {
      id: '4',
      title: 'Code Review Session',
      description: 'Review pull requests for the new feature branch',
      startDate: setMinutes(setHours(addDays(today, 2), 10), 0),
      endDate: setMinutes(setHours(addDays(today, 2), 11), 30),
      color: 'orange',
      category: 'Work',
    },
    {
      id: '5',
      title: 'Design Workshop',
      description: 'Collaborative design session for new UI components',
      startDate: setMinutes(setHours(addDays(today, -1), 15), 0),
      endDate: setMinutes(setHours(addDays(today, -1), 17), 0),
      color: 'pink',
      category: 'Meeting',
    },
    {
      id: '6',
      title: 'Sprint Planning',
      description: 'Plan upcoming sprint tasks and priorities',
      startDate: setMinutes(setHours(addDays(today, 3), 10), 0),
      endDate: setMinutes(setHours(addDays(today, 3), 12), 0),
      color: 'teal',
      category: 'Meeting',
    },
    {
      id: '7',
      title: 'Deadline: Feature Release',
      startDate: setMinutes(setHours(addDays(today, 5), 17), 0),
      endDate: setMinutes(setHours(addDays(today, 5), 18), 0),
      color: 'red',
      category: 'Reminder',
    },
    {
      id: '8',
      title: 'Team Happy Hour',
      description: 'Monthly team gathering',
      startDate: setMinutes(setHours(addDays(today, 4), 17), 30),
      endDate: setMinutes(setHours(addDays(today, 4), 19), 0),
      color: 'yellow',
      category: 'Personal',
    },
  ];

  return events;
};

/**
 * Index page - Calendar View Demo
 */
const Index: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useEventManager(generateSampleEvents());

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="text-primary-foreground"
              >
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Calendar View</h1>
              <p className="text-sm text-muted-foreground">Interactive event management</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CalendarView
          events={events}
          onEventAdd={addEvent}
          onEventUpdate={updateEvent}
          onEventDelete={deleteEvent}
          initialView="month"
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-sm text-muted-foreground text-center">
            Built with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
