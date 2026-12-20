import React from 'react';
import { ArrowUpRightIcon, ClockIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { TeamMember } from '../../types/content';

interface PortfolioButtonProps {
  member: TeamMember;
  size?: 'md' | 'lg';
  className?: string;
}

/** Opens the member's primary portfolio, or shows an honest "coming soon" state. */
export function PortfolioButton({ member, size = 'md', className }: PortfolioButtonProps) {
  const primary = member.portfolio[0];
  const sizing = size === 'lg' ? 'h-12 px-6 text-[15px]' : 'h-11 px-5 text-[14px]';

  if (!primary) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title={`${member.name}'s portfolio will be published soon`}
        className={cn(
          'inline-flex cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-full border border-dashed border-ink-line font-medium text-mist',
          sizing,
          className
        )}>
        
        <ClockIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span aria-hidden="true">Coming soon</span>
        <span className="sr-only">Portfolio coming soon</span>
      </span>);

  }

  return (
    <a
      href={primary.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`View ${member.name}'s portfolio on ${primary.platform} (opens in a new tab)`}
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-gradient font-semibold text-umber',
        'transition-[filter,transform] duration-150 ease-out hover:brightness-110 active:scale-[0.97]',
        sizing,
        className
      )}>
      
      View Portfolio
      <ArrowUpRightIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>);

}