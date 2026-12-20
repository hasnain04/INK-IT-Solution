import React from 'react';
import { QuoteIcon } from 'lucide-react';
import { Stars } from './Stars';
import { formatDate } from '../../utils/date';
import { cn } from '../../utils/cn';
import type { Review } from '../../types/content';

interface ReviewCardProps {
  review: Review;
  highlight?: boolean;
}

export function ReviewCard({ review, highlight }: ReviewCardProps) {
  const initials = review.clientName.
  split(' ').
  filter(Boolean).
  slice(0, 2).
  map((part) => part[0]?.toUpperCase()).
  join('');

  return (
    <figure
      className={cn(
        'flex h-full flex-col rounded-2xl border bg-ink-card p-6 transition-[border-color] duration-300 ease-out hover:border-electric/40 md:p-7',
        highlight ? 'border-electric/60' : 'border-ink-line'
      )}>
      
      <div className="flex items-center justify-between gap-4">
        {review.rating ? <Stars rating={review.rating} /> : <span />}
        {review.submitted ?
        <span className="rounded-full bg-electric/10 px-2.5 py-1 text-[11.5px] font-medium text-cyan">New</span> :

        <QuoteIcon className="h-6 w-6 text-electric" aria-hidden="true" />
        }
      </div>

      <blockquote className="mb-6 mt-5 break-words text-[16px] leading-relaxed text-cloud md:text-[16.5px]">
        “{review.feedback}”
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3.5 border-t border-ink-line pt-5">
        {review.image ?
        <img src={review.image} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" /> :

        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-electric/30 bg-electric/10 font-display text-[14px] font-semibold text-cyan">
          
            {initials}
          </span>
        }
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display font-semibold text-cloud">{review.clientName}</span>
          <span className="block truncate text-[13.5px] text-mist">
            {review.position ? `${review.position}, ` : ''}
            {review.company}
          </span>
        </span>
      </figcaption>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="truncate rounded-full bg-electric/10 px-3 py-1.5 text-[12.5px] font-medium text-cyan">{review.category}</span>
        {review.date && <time dateTime={review.date} className="shrink-0 text-[12.5px] text-mist">{formatDate(review.date)}</time>}
      </div>
    </figure>);

}