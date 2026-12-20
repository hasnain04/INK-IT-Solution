import React from 'react';
import { StarIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface StarsProps {
  rating: number;
  className?: string;
  size?: string;
}

/** Read-only star display; supports half values for averages. */
export function Stars({ rating, className, size = 'h-4 w-4' }: StarsProps) {
  return (
    <span className={cn('inline-flex gap-0.5', className)} role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, rating - index));
        return (
          <span key={index} className={cn('relative inline-block', size)} aria-hidden="true">
            <StarIcon className={cn('absolute inset-0 text-ink-line', size)} />
            {fill > 0 &&
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <StarIcon className={cn('fill-cyan text-cyan', size)} />
              </span>
            }
          </span>);

      })}
    </span>);

}