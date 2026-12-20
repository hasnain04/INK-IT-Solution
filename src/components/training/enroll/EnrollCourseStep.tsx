import React from 'react';
import { CheckIcon } from 'lucide-react';
import { coursePackages, courses, formatBdt } from '../../../data/training';
import type { Enrollment } from '../../../hooks/useEnrollment';
import { cn } from '../../../utils/cn';

interface StepProps {
  enrollment: Enrollment;
}

const optionClass = (active: boolean, invalid: boolean) =>
cn(
  'relative flex h-full cursor-pointer gap-4 rounded-2xl border p-4 transition-[border-color,background-color] duration-200 ease-out has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-electric md:p-5',
  active ? 'border-electric bg-electric/[0.08]' : invalid ? 'border-[#FF8A8A]/60' : 'border-ink-line bg-ink hover:border-electric/40'
);

function Tick({ active }: {active: boolean;}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
        active ? 'border-transparent bg-brand-gradient text-umber' : 'border-ink-line'
      )}>
      
      {active && <CheckIcon className="h-3.5 w-3.5" />}
    </span>);

}

export function EnrollCourseStep({ enrollment }: StepProps) {
  const { values, errors, setField } = enrollment;

  return (
    <div className="space-y-10">
      <fieldset aria-describedby={errors.course ? 'enroll-course-error' : undefined}>
        <legend className="font-display text-xl font-semibold text-cloud">1. Choose your course</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {courses.map((course) => {
            const Icon = course.icon;
            const active = values.course === course.slug;
            return (
              <label key={course.slug} className={optionClass(active, Boolean(errors.course))}>
                <input
                  type="radio"
                  name="course"
                  value={course.slug}
                  checked={active}
                  onChange={() => setField('course', course.slug)}
                  className="sr-only" />
                
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-cloud">{course.title}</span>
                  <span className="mt-1 block text-[13.5px] leading-relaxed text-mist">{course.level}</span>
                </span>
                <Tick active={active} />
              </label>);

          })}
        </div>
        {errors.course &&
        <p id="enroll-course-error" className="mt-2 text-sm text-[#FF8A8A]" role="alert">
            {errors.course}
          </p>
        }
      </fieldset>

      <fieldset aria-describedby={errors.pack ? 'enroll-pack-error' : undefined}>
        <legend className="font-display text-xl font-semibold text-cloud">2. Choose your package</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {coursePackages.map((pack) => {
            const active = values.pack === pack.id;
            return (
              <label key={pack.id} className={optionClass(active, Boolean(errors.pack))}>
                <input
                  type="radio"
                  name="pack"
                  value={pack.id}
                  checked={active}
                  onChange={() => setField('pack', pack.id)}
                  className="sr-only" />
                
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-cloud">{pack.duration}</span>
                    {pack.id === '6-month' &&
                    <span className="rounded-full bg-electric/15 px-2 py-0.5 text-[11.5px] font-medium text-cyan">Recommended</span>
                    }
                  </span>
                  <span className="mt-1 block font-display text-2xl font-semibold text-cloud">{formatBdt(pack.price)}</span>
                  <span className="mt-1 block text-[13.5px] leading-relaxed text-mist">{pack.name} · {pack.summary}</span>
                </span>
                <Tick active={active} />
              </label>);

          })}
        </div>
        {errors.pack &&
        <p id="enroll-pack-error" className="mt-2 text-sm text-[#FF8A8A]" role="alert">
            {errors.pack}
          </p>
        }
      </fieldset>
    </div>);

}