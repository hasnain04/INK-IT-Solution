import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ArrowUpRightIcon, AwardIcon, BriefcaseIcon, CalendarIcon, CheckIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { coursePackages, formatBdt } from '../../data/training';
import type { Course } from '../../types/content';
import { cn } from '../../utils/cn';

interface MobileCourseCardProps {
  course: Course;
  position: number;
  total: number;
}

/** Self-contained course card sized for phones and small tablets. */
export function MobileCourseCard({ course, position, total }: MobileCourseCardProps) {
  const Icon = course.icon;

  return (
    <article
      aria-roledescription="slide"
      aria-label={`${position} of ${total}: ${course.title}`}
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-ink-line bg-ink-card">
      
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img src={course.image} alt="" loading="lazy" className="h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,#211914_0%,rgba(33,25,20,0.35)_50%,rgba(33,25,20,0)_100%)]" />
        <span className="absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[12px] font-medium text-cloud backdrop-blur-md">
          <Icon className="h-3.5 w-3.5 shrink-0 text-cyan" aria-hidden="true" />
          <span className="truncate">{course.level}</span>
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[12px] tabular-nums text-cloud backdrop-blur-md">
          {String(position).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-1 sm:px-5 sm:pb-5">
        <h3 className="text-balance font-display text-[22px] font-semibold leading-[1.15] tracking-tight text-cloud sm:text-2xl">{course.title}</h3>
        <p className="mt-2 line-clamp-3 text-[14.5px] leading-relaxed text-mist">{course.tagline}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Course highlights">
          {[
          { icon: CalendarIcon, text: '3 or 6 months' },
          { icon: AwardIcon, text: 'Certificate' },
          { icon: BriefcaseIcon, text: 'Placement support' }].
          map(({ icon: FactIcon, text }) =>
          <li key={text} className="inline-flex items-center gap-1.5 rounded-full border border-ink-line bg-ink-2 px-2.5 py-1 text-[12.5px] text-cloud/90">
              <FactIcon className="h-3.5 w-3.5 shrink-0 text-cyan" aria-hidden="true" />
              {text}
            </li>
          )}
        </ul>

        <div className="mt-4 border-t border-ink-line pt-4">
          <h4 className="text-[11.5px] font-semibold uppercase tracking-eyebrow text-mist">You'll learn</h4>
          <ul className="mt-2.5 space-y-2">
            {course.outcomes.slice(0, 3).map((item) =>
            <li key={item} className="flex gap-2 text-[14px] leading-snug text-cloud/90">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span className="min-w-0">{item}</span>
              </li>
            )}
          </ul>
        </div>

        <div className="mt-auto pt-5">
          <ul className="grid grid-cols-2 gap-2">
            {coursePackages.map((pack) =>
            <li key={pack.id} className="min-w-0">
                <Link
                to={`/training/enroll?course=${course.slug}&package=${pack.id}`}
                aria-label={`Enroll in ${course.title}, ${pack.duration} package, ${formatBdt(pack.price)}`}
                className={cn(
                  'flex min-h-[60px] flex-col justify-center rounded-xl border px-3 py-2 transition-colors duration-200 ease-out active:bg-electric/10',
                  pack.id === '6-month' ? 'border-electric/50 bg-electric/[0.06]' : 'border-ink-line'
                )}>
                
                  <span className="truncate text-[12px] text-mist">{pack.duration}</span>
                  <span className="font-display text-lg font-semibold tabular-nums leading-tight text-cloud">{formatBdt(pack.price)}</span>
                </Link>
              </li>
            )}
          </ul>
          <div className="mt-3 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
            <Button to={`/training/enroll?course=${course.slug}`} className="w-full px-4" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              Enroll Now
            </Button>
            <Button to={`/training/${course.slug}`} variant="secondary" className="w-full px-4" trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
              Details
            </Button>
          </div>
        </div>
      </div>
    </article>);

}