import React from 'react';
import { GraduationCapIcon, SproutIcon } from 'lucide-react';
import type { PositionLevel } from '../../types/content';
import { cn } from '../../utils/cn';

interface LevelBadgeProps {
  level: PositionLevel;
  className?: string;
}

/** Marks a role as a Junior position or a Paid Internship. */
export function LevelBadge({ level, className }: LevelBadgeProps) {
  const intern = level === 'Paid Internship';
  const Icon = intern ? GraduationCapIcon : SproutIcon;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12.5px] font-medium',
        intern ? 'bg-cyan/15 text-cyan' : 'border border-electric/50 text-cloud',
        className
      )}>
      
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {level}
    </span>);

}