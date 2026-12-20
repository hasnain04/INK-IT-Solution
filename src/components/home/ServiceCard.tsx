import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { Service } from '../../types/content';

interface ServiceCardProps {
  service: Service;
  variant: 'feature' | 'compact' | 'wide';
  className?: string;
}

export function serviceHref(service: Service) {
  return service.slug === 'ai-solutions' ? '/ai-solutions' : `/services/${service.slug}`;
}

export function ServiceCard({ service, variant, className }: ServiceCardProps) {
  const Icon = service.icon;
  const wide = variant === 'wide';
  const shown = variant === 'compact' ? service.highlights.slice(0, 3) : service.highlights;
  const remaining = service.highlights.length - shown.length;

  return (
    <Link
      to={serviceHref(service)}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 md:p-8',
        'transition-[border-color,background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-glow-soft',
        wide ?
        'border-electric/30 bg-ink-card hover:border-electric/70' :
        'border-ink-line bg-ink-card/60 hover:border-electric/50 hover:bg-ink-card',
        className
      )}
      style={
      wide ?
      {
        backgroundImage:
        'radial-gradient(ellipse 50% 120% at 100% 50%, rgba(242,106,33,0.18), transparent 70%), radial-gradient(ellipse 30% 80% at 80% 100%, rgba(245,166,35,0.1), transparent 70%)'
      } :
      undefined
      }>
      
      <div className={cn('flex h-full flex-col', wide && 'lg:flex-row lg:items-center lg:gap-14')}>
        <div className={cn(wide && 'lg:max-w-md')}>
          <div className="flex items-center justify-between">
            <span
              className={cn(
                'flex h-12 w-12 items-center justify-center rounded-xl border transition-[transform,border-color,color] duration-300 ease-out group-hover:-rotate-6',
                wide ?
                'border-electric/40 bg-electric/15 text-cyan' :
                'border-ink-line bg-ink text-cyan group-hover:border-electric/50'
              )}>
              
              <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
            </span>
            {wide &&
            <span className="rounded-full border border-cyan/30 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-eyebrow text-cyan lg:hidden">
                The AI layer
              </span>
            }
          </div>
          <h3
            className={cn(
              'mt-7 font-display font-semibold tracking-[-0.02em] text-cloud',
              variant === 'compact' ? 'text-[22px]' : 'text-[26px] md:text-[30px]'
            )}>
            
            {service.title}
          </h3>
          <p className="mt-3 leading-relaxed text-mist">{service.description}</p>
        </div>

        <ul
          className={cn(
            'mt-6 text-[14px] text-cloud/85',
            variant === 'feature' && 'grid gap-x-6 gap-y-2.5 sm:grid-cols-2',
            variant === 'compact' && 'space-y-2.5',
            wide && 'flex flex-wrap gap-2 lg:mt-0 lg:flex-1'
          )}>
          
          {shown.map((highlight) =>
          wide ?
          <li key={highlight} className="rounded-full border border-ink-line bg-ink/60 px-3.5 py-2">
                {highlight}
              </li> :

          <li key={highlight} className="flex items-center gap-2.5">
                <span className="h-1 w-3 rounded-full bg-electric" aria-hidden="true" />
                {highlight}
              </li>

          )}
          {remaining > 0 && <li className="pl-[22px] text-mist">+ {remaining} more</li>}
        </ul>

        <span
          className={cn(
            'mt-auto inline-flex items-center gap-1.5 pt-8 text-[14.5px] font-medium text-cyan',
            wide && 'lg:mt-0 lg:pt-0'
          )}>
          
          Learn More
          <ArrowUpRightIcon
            className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true" />
          
        </span>
      </div>
    </Link>);

}