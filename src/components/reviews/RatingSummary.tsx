import React from 'react';
import { Stars } from './Stars';
import { useReviews } from '../../contexts/ReviewsContext';
import { cn } from '../../utils/cn';

interface RatingSummaryProps {
  className?: string;
  /** Hide the per-star bars (compact homepage variant). */
  compact?: boolean;
}

export function RatingSummary({ className, compact }: RatingSummaryProps) {
  const { average, distribution } = useReviews();
  const total = distribution.reduce((sum, count) => sum + count, 0);

  return (
    <div className={cn('flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10', className)}>
      <div className="flex items-center gap-4">
        <p className="font-display text-[56px] font-semibold leading-none tracking-tightest text-cloud md:text-[64px]">
          {average.toFixed(1)}
        </p>
        <div>
          <Stars rating={average} size="h-[18px] w-[18px]" />
          <p className="mt-1.5 text-[14px] text-mist">
            Based on {total} {total === 1 ? 'review' : 'reviews'}
          </p>
        </div>
      </div>
      {!compact &&
      <ul className="w-full max-w-sm space-y-1.5" aria-label="Rating breakdown">
          {[5, 4, 3, 2, 1].map((star) => {
          const count = distribution[star - 1];
          const share = total ? count / total * 100 : 0;
          return (
            <li key={star} className="flex items-center gap-3 text-[13px] text-mist">
                <span className="w-3 tabular-nums text-cloud">{star}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-line">
                  <span className="block h-full rounded-full bg-brand-gradient" style={{ width: `${share}%` }} />
                </span>
                <span className="w-6 text-right tabular-nums">{count}</span>
              </li>);

        })}
        </ul>
      }
    </div>);

}