import React, { useState } from 'react';
import { StarIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface StarRatingInputProps {
  value: number;
  onChange: (value: number) => void;
  invalid?: boolean;
  describedBy?: string;
}

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

/** Accessible 1–5 star picker built on a radio group (arrow keys work natively). */
export function StarRatingInput({ value, onChange, invalid, describedBy }: StarRatingInputProps) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <fieldset aria-describedby={describedBy} aria-invalid={invalid || undefined}>
      <legend className="text-sm font-medium text-cloud">
        Your rating <span className="text-cyan" aria-hidden="true">*</span>
      </legend>
      <div className="mt-2 flex items-center gap-3">
        <div className="flex" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((star) =>
          <label
            key={star}
            onMouseEnter={() => setHover(star)}
            className="group relative flex h-12 w-11 cursor-pointer items-center justify-center">
            
              <input
              type="radio"
              name="rating"
              value={star}
              checked={value === star}
              onChange={() => onChange(star)}
              className="peer sr-only"
              aria-label={`${star} star${star > 1 ? 's' : ''} — ${LABELS[star]}`} />
            
              <StarIcon
              aria-hidden="true"
              className={cn(
                'h-8 w-8 transition-[color,transform] duration-150 ease-out group-active:scale-90 peer-focus-visible:scale-110',
                star <= shown ? 'fill-cyan text-cyan' : invalid ? 'text-[#FF8A8A]/60' : 'text-ink-line'
              )} />
            
              <span className="pointer-events-none absolute inset-1 rounded-lg ring-electric peer-focus-visible:ring-2" aria-hidden="true" />
            </label>
          )}
        </div>
        <span className="min-w-[80px] text-[14px] text-mist" aria-live="polite">
          {shown ? LABELS[shown] : 'Tap to rate'}
        </span>
      </div>
    </fieldset>);

}