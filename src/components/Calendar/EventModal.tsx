import React, { useState, useEffect } from 'react';
import { CalendarEvent, EventFormData, FormErrors } from '@/types/calendar.types';
import { 
  EVENT_COLORS, 
  EVENT_CATEGORIES, 
  validateEventForm, 
  getDefaultFormData, 
  eventToFormData,
  createEventFromForm,
} from '@/utils/event.utils';
import { formatDate } from '@/utils/date.utils';
import Modal from '@/components/primitives/Modal';
import Button from '@/components/primitives/Button';
import Input from '@/components/primitives/Input';
import Textarea from '@/components/primitives/Textarea';
import Select from '@/components/primitives/Select';
import { clsx } from 'clsx';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: CalendarEvent) => void;
  onUpdate?: (id: string, updates: Partial<CalendarEvent>) => void;
  onDelete?: (id: string) => void;
  event?: CalendarEvent | null;
  selectedDate?: Date | null;
}

/**
 * Event Modal component for creating and editing events
 */
export const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onUpdate,
  onDelete,
  event,
  selectedDate,
}) => {
  const isEditing = !!event;
  const [formData, setFormData] = useState<EventFormData>(getDefaultFormData());
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (isOpen) {
      if (event) {
        setFormData(eventToFormData(event));
      } else {
        setFormData(getDefaultFormData(selectedDate || undefined));
      }
      setErrors({});
    }
  }, [isOpen, event, selectedDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateEventForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (isEditing && event && onUpdate) {
      onUpdate(event.id, {
        title: formData.title,
        description: formData.description || undefined,
        startDate: formData.startDate,
        endDate: formData.endDate,
        color: formData.color,
        category: formData.category || undefined,
      });
    } else {
      const newEvent = createEventFromForm(formData);
      onSave(newEvent);
    }

    onClose();
  };

  const handleDelete = () => {
    if (event && onDelete) {
      onDelete(event.id);
      onClose();
    }
  };

  const formatDateTimeLocal = (date: Date): string => {
    return formatDate(date, "yyyy-MM-dd'T'HH:mm");
  };

  const handleDateChange = (field: 'startDate' | 'endDate', value: string) => {
    const date = new Date(value);
    setFormData(prev => ({ ...prev, [field]: date }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Event' : 'Create Event'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => {
            setFormData(prev => ({ ...prev, title: e.target.value }));
            if (errors.title) setErrors(prev => ({ ...prev, title: undefined }));
          }}
          placeholder="Event title"
          error={errors.title}
          maxLength={100}
          required
        />

        <Textarea
          label="Description"
          value={formData.description}
          onChange={(e) => {
            setFormData(prev => ({ ...prev, description: e.target.value }));
            if (errors.description) setErrors(prev => ({ ...prev, description: undefined }));
          }}
          placeholder="Event description (optional)"
          error={errors.description}
          maxLength={500}
          rows={3}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Start Date & Time
            </label>
            <input
              type="datetime-local"
              value={formatDateTimeLocal(formData.startDate)}
              onChange={(e) => handleDateChange('startDate', e.target.value)}
              className={clsx(
                'w-full h-10 px-3 text-sm',
                'bg-card border border-input rounded-md',
                'focus-ring',
                errors.startDate && 'border-destructive'
              )}
              required
            />
            {errors.startDate && (
              <p className="mt-1 text-sm text-destructive">{errors.startDate}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              End Date & Time
            </label>
            <input
              type="datetime-local"
              value={formatDateTimeLocal(formData.endDate)}
              onChange={(e) => handleDateChange('endDate', e.target.value)}
              className={clsx(
                'w-full h-10 px-3 text-sm',
                'bg-card border border-input rounded-md',
                'focus-ring',
                errors.endDate && 'border-destructive'
              )}
              required
            />
            {errors.endDate && (
              <p className="mt-1 text-sm text-destructive">{errors.endDate}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Color
          </label>
          <div className="flex gap-2 flex-wrap">
            {EVENT_COLORS.map((color) => (
              <button
                key={color.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                className={clsx(
                  'w-8 h-8 rounded-full transition-all duration-200',
                  color.className,
                  formData.color === color.value 
                    ? 'ring-2 ring-offset-2 ring-foreground scale-110' 
                    : 'hover:scale-105'
                )}
                aria-label={`Select ${color.label} color`}
                aria-pressed={formData.color === color.value}
              />
            ))}
          </div>
        </div>

        <Select
          label="Category"
          options={[
            { value: '', label: 'No category' },
            ...EVENT_CATEGORIES.map(cat => ({ value: cat, label: cat }))
          ]}
          value={formData.category}
          onChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
        />

        <div className="flex items-center justify-between pt-4 border-t border-border">
          {isEditing && onDelete ? (
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
            >
              Delete
            </Button>
          ) : (
            <div />
          )}
          
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {isEditing ? 'Save Changes' : 'Create Event'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default EventModal;
