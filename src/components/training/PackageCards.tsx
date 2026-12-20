import React from 'react';
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { MIN_ENROLLMENT_PAYMENT, coursePackages, formatBdt } from '../../data/training';
import { cn } from '../../utils/cn';

interface PackageCardsProps {
  /** When set, each card links straight to enrollment for this course. */
  courseSlug?: string;
}

/** The two course packages side by side. The 6-month package is the recommended one. */
export function PackageCards({ courseSlug }: PackageCardsProps) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {coursePackages.map((pack) => {
        const featured = pack.id === '6-month';
        const enrollTo = `/training/enroll?${courseSlug ? `course=${courseSlug}&` : ''}package=${pack.id}`;
        return (
          <li
            key={pack.id}
            className={cn(
              'relative flex flex-col rounded-[24px] border p-6 md:p-8',
              featured ? 'border-electric/60 bg-ink-card shadow-glow' : 'border-ink-line bg-ink-2'
            )}>
            
            {featured &&
            <span className="absolute right-6 top-6 rounded-full bg-brand-gradient px-3 py-1 text-[12px] font-semibold text-umber">
                Recommended
              </span>
            }
            <p className="text-[13px] font-medium text-cyan">{pack.duration}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-cloud">{pack.name} Package</h3>
            <p className="mt-5 flex items-baseline gap-2">
              <span className="font-display text-[44px] font-semibold leading-none tracking-tightest text-cloud">{formatBdt(pack.price)}</span>
              <span className="text-[14px] text-mist">BDT · full course</span>
            </p>
            <p className="mt-2 text-[13.5px] text-mist">
              Start with {formatBdt(MIN_ENROLLMENT_PAYMENT)} today · pay the rest in instalments
            </p>
            <p className="mt-5 leading-relaxed text-cloud/90">{pack.summary}</p>
            <ul className="mb-8 mt-6 space-y-3 border-t border-ink-line pt-6">
              {pack.includes.map((item) =>
              <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-cloud/90">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                  {item}
                </li>
              )}
            </ul>
            <Button
              to={enrollTo}
              size="lg"
              variant={featured ? 'primary' : 'secondary'}
              className="mt-auto w-full"
              trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              
              Enroll — {pack.duration}
            </Button>
          </li>);

      })}
    </ul>);

}