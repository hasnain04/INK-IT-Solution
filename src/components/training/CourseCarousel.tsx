import React, { useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { MobileCourseCard } from './MobileCourseCard';
import { MIN_ENROLLMENT_PAYMENT, coursePackages, courses, formatBdt } from '../../data/training';
import { cn } from '../../utils/cn';

interface CourseCarouselProps {
  className?: string;
}

/** Swipeable course cards for phones and tablets (below the lg breakpoint). */
export function CourseCarousel({ className }: CourseCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const step = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  };

  const onScroll = () => {
    const track = trackRef.current;
    const width = step();
    if (!track || !width) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const next = atEnd ? courses.length - 1 : Math.round(track.scrollLeft / width);
    if (next !== active) setActive(next);
  };

  const goTo = (target: number) => {
    const clamped = Math.max(0, Math.min(courses.length - 1, target));
    trackRef.current?.scrollTo({ left: clamped * step(), behavior: 'smooth' });
    setActive(clamped);
  };

  return (
    <div className={cn('min-w-0', className)} role="region" aria-roledescription="carousel" aria-label="Courses">
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto scroll-px-5 px-5 pb-1 sm:-mx-8 sm:scroll-px-8 sm:gap-4 sm:px-8">
        
        {courses.map((course, index) =>
        <li key={course.slug} className="w-[86%] max-w-[400px] shrink-0 snap-start sm:w-[46%]">
            <MobileCourseCard course={course} position={index + 1} total={courses.length} />
          </li>
        )}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1" role="group" aria-label="Choose a course">
          {courses.map((course, index) =>
          <button
            key={course.slug}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show ${course.title}`}
            aria-current={index === active ? 'true' : undefined}
            className="flex h-11 min-w-[28px] items-center justify-center">
            
              <span
              className={cn(
                'block h-1.5 rounded-full transition-[width,background-color] duration-200 ease-out',
                index === active ? 'w-6 bg-brand-gradient' : 'w-1.5 bg-ink-line'
              )} />
            
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous course"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-line text-cloud transition-[border-color,opacity] duration-200 ease-out active:border-electric disabled:opacity-35">
            
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === courses.length - 1}
            aria-label="Next course"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-line text-cloud transition-[border-color,opacity] duration-200 ease-out active:border-electric disabled:opacity-35">
            
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <p className="mt-2 text-[13px] text-mist">
        {coursePackages.map((pack) => `${pack.duration} ${formatBdt(pack.price)}`).join(' · ')} · enroll from{' '}
        <span className="text-cyan">{formatBdt(MIN_ENROLLMENT_PAYMENT)}</span>
      </p>
    </div>);

}