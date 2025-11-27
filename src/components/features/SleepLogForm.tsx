'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';

const sleepLogSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  bedtime: z.string().min(1, 'Bedtime is required'),
  wakeTime: z.string().min(1, 'Wake time is required'),
  quality: z.number().min(1).max(10),
  mood: z.string().min(1, 'Mood is required'),
  notes: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

type SleepLogFormData = z.infer<typeof sleepLogSchema>;

interface SleepLogFormProps {
  onSubmit: (data: SleepLogFormData) => void;
  initialData?: Partial<SleepLogFormData>;
}

export const SleepLogForm = ({ onSubmit, initialData }: SleepLogFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<SleepLogFormData>({
    resolver: zodResolver(sleepLogSchema),
    defaultValues: initialData || {
      date: new Date().toISOString().split('T')[0],
      quality: 7,
      mood: 'good',
      tags: [],
    },
  });

  const selectedTags = watch('tags') || [];

  const availableTags = [
    'exercise',
    'meditation',
    'caffeine',
    'alcohol',
    'stress',
    'travel',
    'sick',
    'no_caffeine',
    'good_exercise',
    'low_stress',
    'high_stress',
    'late_work',
  ];

  const toggleTag = (tag: string) => {
    const currentTags = selectedTags;
    if (currentTags.includes(tag)) {
      setValue('tags', currentTags.filter((t) => t !== tag));
    } else {
      setValue('tags', [...currentTags, tag]);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Date
          </label>
          <input
            type="date"
            {...register('date')}
            className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.date && (
            <p className="mt-1 text-sm text-error">{errors.date.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Bedtime
            </label>
            <input
              type="time"
              {...register('bedtime')}
              className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.bedtime && (
              <p className="mt-1 text-sm text-error">{errors.bedtime.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Wake Time
            </label>
            <input
              type="time"
              {...register('wakeTime')}
              className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.wakeTime && (
              <p className="mt-1 text-sm text-error">{errors.wakeTime.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Sleep Quality (1-10)
          </label>
          <input
            type="range"
            min="1"
            max="10"
            {...register('quality', { valueAsNumber: true })}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>1 (Poor)</span>
            <span className="text-primary font-semibold">{watch('quality')}</span>
            <span>10 (Excellent)</span>
          </div>
          {errors.quality && (
            <p className="mt-1 text-sm text-error">{errors.quality.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Mood
          </label>
          <select
            {...register('mood')}
            className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="excellent">Excellent</option>
            <option value="great">Great</option>
            <option value="good">Good</option>
            <option value="okay">Okay</option>
            <option value="tired">Tired</option>
            <option value="poor">Poor</option>
          </select>
          {errors.mood && (
            <p className="mt-1 text-sm text-error">{errors.mood.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Tags
          </label>
          <div className="flex flex-wrap gap-2">
            {availableTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-primary text-white'
                    : 'bg-surface text-text-secondary hover:bg-border'
                }`}
              >
                {tag.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Notes (Optional)
          </label>
          <textarea
            {...register('notes')}
            rows={4}
            className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Add any additional notes about your sleep..."
          />
        </div>

        <Button type="submit" className="w-full">
          Save Sleep Log
        </Button>
      </form>
    </Card>
  );
};

