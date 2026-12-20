import React from 'react';
import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: 'dark' | 'light';
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
  /** Optional element shown on the right of the heading on wide screens. */
  aside?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'dark',
  align = 'left',
  as: Heading = 'h2',
  className,
  aside
}: SectionHeadingProps) {
  const light = tone === 'light';
  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        aside && 'lg:flex-row lg:items-end lg:justify-between',
        align === 'center' && 'items-center text-center',
        className
      )}>
      
      <div className={cn('max-w-3xl', align === 'center' && 'mx-auto')}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <Heading
          className={cn(
            'mt-4 text-balance font-display text-[clamp(1.85rem,3.4vw_+_1rem,3.4rem)] font-semibold leading-[1.06] tracking-tightest',
            light ? 'text-umber' : 'text-cloud',
            !eyebrow && 'mt-0'
          )}>
          
          {title}
        </Heading>
        {description &&
        <p
          className={cn(
            'mt-4 max-w-2xl text-[16px] leading-relaxed md:mt-5 md:text-[17px]',
            light ? 'text-graphite' : 'text-mist',
            align === 'center' && 'mx-auto'
          )}>
          
            {description}
          </p>
        }
      </div>
      {aside}
    </div>);

}

export function Eyebrow({ children, tone = 'dark' }: {children: React.ReactNode;tone?: 'dark' | 'light';}) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-eyebrow',
        tone === 'light' ? 'text-electric-press' : 'text-cyan'
      )}>
      
      <span
        aria-hidden="true"
        className={cn('h-px w-6', tone === 'light' ? 'bg-electric-deep' : 'bg-brand-gradient')} />
      
      {children}
    </p>);

}