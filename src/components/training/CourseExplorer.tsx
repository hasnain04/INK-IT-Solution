import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, ArrowUpRightIcon, AwardIcon, BookOpenIcon, BriefcaseIcon, CalendarIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { CourseCarousel } from './CourseCarousel';
import { MIN_ENROLLMENT_PAYMENT, coursePackages, courses, formatBdt } from '../../data/training';
import { cn } from '../../utils/cn';

const ease: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Interactive course showcase: a course selector (vertical list on desktop,
 * swipeable chips on phones) driving one large, detailed course panel.
 */
export function CourseExplorer() {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const course = courses[index];
  const Icon = course.icon;
  const coreModules = course.modules.filter((module) => !module.advanced);

  const select = (next: number, focus = false) => {
    const wrapped = (next + courses.length) % courses.length;
    setIndex(wrapped);
    const tab = tabRefs.current[wrapped];
    if (focus) tab?.focus({ preventScroll: true });
    // Phones: keep the chosen chip in view inside the horizontal strip (never scroll the page).
    const list = tab?.parentElement;
    if (tab && list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - 20, behavior: 'smooth' });
    }
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (event.key in keys) {
      event.preventDefault();
      select(index + keys[event.key], true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      select(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      select(courses.length - 1, true);
    }
  };

  return (
    <>
    <CourseCarousel className="lg:hidden" />
    <div className="hidden min-w-0 gap-6 lg:grid lg:grid-cols-12">
      {/* Course selector */}
      <div className="min-w-0 lg:col-span-4">
        <div
            role="tablist"
            aria-label="Courses"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex flex-col gap-2.5">
            
          {courses.map((item, itemIndex) => {
              const ItemIcon = item.icon;
              const active = itemIndex === index;
              return (
                <button
                  key={item.slug}
                  ref={(node) => {
                    tabRefs.current[itemIndex] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`course-tab-${item.slug}`}
                  aria-selected={active}
                  aria-controls="course-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => select(itemIndex)}
                  className={cn(
                    'group relative flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-[border-color,background-color] duration-200 ease-out',
                    active ? 'border-electric/70 bg-electric/[0.08]' : 'border-ink-line bg-ink-card hover:border-electric/40'
                  )}>
                  
                {active &&
                  <motion.span
                    layoutId="course-tab-indicator"
                    aria-hidden="true"
                    transition={{ duration: 0.25, ease }}
                    className="absolute inset-y-3 left-0 hidden w-[3px] rounded-r-full bg-brand-gradient lg:block" />

                  }
                <span
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ease-out',
                      active ? 'bg-brand-gradient text-umber' : 'border border-ink-line bg-ink text-cyan'
                    )}>
                    
                  <ItemIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] tabular-nums text-mist">Course {String(itemIndex + 1).padStart(2, '0')}</span>
                  <span className={cn('block truncate font-display text-[16.5px] font-semibold leading-snug', active ? 'text-cloud' : 'text-cloud/85')}>
                    {item.title}
                  </span>
                </span>
                <ChevronRightIcon
                    className={cn('hidden h-4 w-4 shrink-0 transition-[transform,color] duration-200 ease-out lg:block', active ? 'text-cyan' : 'text-mist group-hover:translate-x-0.5')}
                    aria-hidden="true" />
                  
              </button>);

            })}
        </div>

        {/* Shared package info — desktop only, under the list */}
        <div className="mt-4 hidden rounded-2xl border border-ink-line bg-ink-2 p-5 lg:block">
          <p className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Every course</p>
          <ul className="mt-3 space-y-2.5 text-[14.5px] text-cloud/90">
            {coursePackages.map((pack) =>
              <li key={pack.id} className="flex justify-between gap-3">
                <span>{pack.duration}</span>
                <span className="font-medium tabular-nums text-cloud">{formatBdt(pack.price)}</span>
              </li>
              )}
            <li className="flex justify-between gap-3 border-t border-ink-line pt-2.5 text-mist">
              <span>Enroll from</span>
              <span className="font-medium tabular-nums text-cyan">{formatBdt(MIN_ENROLLMENT_PAYMENT)}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Course panel */}
      <div
          id="course-panel"
          role="tabpanel"
          aria-labelledby={`course-tab-${course.slug}`}
          className="relative min-w-0 overflow-hidden rounded-[28px] border border-ink-line bg-ink-card lg:col-span-8">
          
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
              key={course.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease }}>
              
            {/* Cover */}
            <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
              <img src={course.image} alt="" className="h-full w-full object-cover" loading="lazy" />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,#211914_2%,rgba(33,25,20,0.55)_45%,rgba(33,25,20,0.1)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-8">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[12.5px] font-medium text-cloud backdrop-blur-md">
                    <Icon className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                    {course.level}
                  </span>
                  <h3 className="mt-3 font-display text-[28px] font-semibold leading-[1.05] tracking-tightest text-cloud md:text-[40px]">
                    {course.title}
                  </h3>
                </div>
                <div className="hidden shrink-0 gap-2 sm:flex">
                  <button type="button" onClick={() => select(index - 1)} aria-label="Previous course" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-cloud backdrop-blur-md transition-colors duration-200 ease-out hover:border-electric">
                    <ChevronLeftIcon className="h-5 w-5" />
                  </button>
                  <button type="button" onClick={() => select(index + 1)} aria-label="Next course" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-cloud backdrop-blur-md transition-colors duration-200 ease-out hover:border-electric">
                    <ChevronRightIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-5 md:p-8">
              <p className="text-[16.5px] leading-relaxed text-cloud/90 md:text-[17px]">{course.tagline}</p>

              {/* Quick facts */}
              <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-4">
                {[
                  { icon: CalendarIcon, label: 'Duration', value: '3 or 6 months' },
                  { icon: BookOpenIcon, label: 'Modules', value: `${coreModules.length} core + ${course.modules.length - coreModules.length} advanced` },
                  { icon: AwardIcon, label: 'Certificate', value: 'On completion' },
                  { icon: BriefcaseIcon, label: 'Career', value: 'Placement support' }].
                  map(({ icon: FactIcon, label, value }) =>
                  <li key={label} className="bg-ink-2 p-3.5 md:p-4">
                    <FactIcon className="h-4 w-4 text-cyan" aria-hidden="true" />
                    <p className="mt-2 text-[12px] text-mist">{label}</p>
                    <p className="text-[14px] font-medium leading-snug text-cloud">{value}</p>
                  </li>
                  )}
              </ul>

              <div className="mt-7 grid gap-7 md:grid-cols-2">
                <div>
                  <h4 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">You'll learn</h4>
                  <ul className="mt-3 space-y-2.5">
                    {course.outcomes.slice(0, 4).map((item) =>
                      <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed text-cloud/90">
                        <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                        {item}
                      </li>
                      )}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Tools</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {course.tools.map((tool) =>
                      <li key={tool} className="rounded-full border border-ink-line px-3 py-1.5 text-[13px] text-cloud/90">
                        {tool}
                      </li>
                      )}
                  </ul>
                  <h4 className="mt-6 text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Packages</h4>
                  <ul className="mt-3 grid grid-cols-2 gap-2">
                    {coursePackages.map((pack) =>
                      <li key={pack.id}>
                        <Link
                          to={`/training/enroll?course=${course.slug}&package=${pack.id}`}
                          aria-label={`Enroll in ${course.title}, ${pack.duration} package, ${formatBdt(pack.price)}`}
                          className={cn(
                            'block rounded-xl border p-3 transition-colors duration-200 ease-out',
                            pack.id === '6-month' ? 'border-electric/50 bg-electric/[0.06] hover:border-electric' : 'border-ink-line hover:border-electric/50'
                          )}>
                          
                          <span className="block text-[12px] text-mist">{pack.duration}</span>
                          <span className="block font-display text-xl font-semibold tabular-nums text-cloud">{formatBdt(pack.price)}</span>
                        </Link>
                      </li>
                      )}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-ink-line pt-6 sm:flex-row sm:items-center">
                <Button to={`/training/enroll?course=${course.slug}`} size="lg" className="w-full sm:w-auto" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
                  Enroll Now
                </Button>
                <Button to={`/training/${course.slug}`} variant="secondary" size="lg" className="w-full sm:w-auto" trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
                  Full Course Details
                </Button>
                <p className="text-center text-[13px] text-mist sm:ml-auto sm:text-right">
                  Start from {formatBdt(MIN_ENROLLMENT_PAYMENT)} · bKash / Nagad
                </p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
    </>);

}