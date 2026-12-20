import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, BriefcaseIcon, ClockIcon, MapPinIcon } from 'lucide-react';
import { LevelBadge } from './LevelBadge';
import type { Position } from '../../types/content';

interface PositionRowProps {
  position: Position;
}

/** One open role in the careers list — the whole row opens the role and its application form. */
export function PositionRow({ position }: PositionRowProps) {
  const details = [
  { icon: BriefcaseIcon, text: position.duration ? `${position.type} · ${position.duration}` : position.type },
  { icon: MapPinIcon, text: position.location },
  { icon: ClockIcon, text: position.experience }];


  return (
    <Link
      to={`/careers/${position.slug}`}
      className="group grid gap-4 rounded-2xl border border-ink-line bg-ink-card p-5 transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-electric/50 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-6">
      
      <div className="min-w-0 lg:col-span-6">
        <div className="flex flex-wrap items-center gap-2">
          {position.level && <LevelBadge level={position.level} />}
          <span className="text-[12.5px] font-medium text-mist">{position.department}</span>
        </div>
        <h3 className="mt-2.5 font-display text-[21px] font-semibold leading-snug text-cloud md:text-[23px]">
          {position.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-mist">{position.summary}</p>
      </div>
      <ul className="flex flex-wrap gap-2 text-[13px] text-cloud/90 lg:col-span-4" aria-label="Role details">
        {details.map(({ icon: Icon, text }) =>
        <li key={text} className="inline-flex items-center gap-1.5 rounded-full border border-ink-line px-3 py-1.5">
            <Icon className="h-3.5 w-3.5 text-mist" aria-hidden="true" />
            {text}
          </li>
        )}
      </ul>
      <span className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-electric/40 px-5 text-[15px] font-medium text-cloud transition-colors duration-200 ease-out group-hover:border-electric group-hover:bg-electric/[0.08] sm:justify-self-start lg:col-span-2 lg:justify-self-end">
        View & Apply
        <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
      </span>
    </Link>);

}