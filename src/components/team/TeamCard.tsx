import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { PortfolioButton } from './PortfolioButton';
import { cn } from '../../utils/cn';
import type { TeamMember } from '../../types/content';

interface TeamCardProps {
  member: TeamMember;
  feature?: boolean;
}

export function TeamCard({ member, feature }: TeamCardProps) {
  const profile = `/team/${member.slug}`;

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-card/60',
        'transition-[border-color,box-shadow] duration-300 ease-out hover:border-electric/50 hover:shadow-glow-soft',
        feature && 'md:flex-row'
      )}>
      
      <Link
        to={profile}
        tabIndex={-1}
        aria-hidden="true"
        className={cn('relative block shrink-0 overflow-hidden bg-ink-2', feature ? 'aspect-[4/5] md:w-[46%]' : 'aspect-[4/5]')}>
        
        <img
          src={member.photo}
          alt=""
          loading="lazy"
          style={{ objectPosition: member.photoPosition }}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
        
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/3"
          style={{ background: 'linear-gradient(180deg, transparent, rgba(16,13,11,0.55))' }} />
        
      </Link>

      <div className={cn('flex flex-1 flex-col p-6', feature && 'md:p-8 lg:p-10')}>
        <p className="text-[12px] font-semibold uppercase tracking-eyebrow text-cyan">{member.roleShort}</p>
        <h3
          className={cn(
            'mt-2.5 font-display font-semibold leading-tight tracking-[-0.02em] text-cloud',
            feature ? 'text-[28px] md:text-[34px]' : 'text-[22px]'
          )}>
          
          <Link to={profile} className="transition-colors duration-200 ease-out hover:text-cyan">
            {member.name}
          </Link>
        </h3>
        {member.designation && <p className="mt-1.5 text-[14.5px] text-mist">{member.designation}</p>}

        {feature && <p className="mt-6 max-w-md leading-relaxed text-cloud/85">{member.intro}</p>}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Areas of expertise">
          {member.expertise.map((skill) =>
          <li key={skill} className="rounded-full border border-ink-line px-3 py-1 text-[12.5px] text-cloud/85">
              {skill}
            </li>
          )}
        </ul>

        {/* Two equal pill buttons side by side; they only stack when the card is too narrow for both. */}
        <div className={cn('mt-auto flex flex-wrap gap-2.5 pt-7', feature && 'md:max-w-md')}>
          <PortfolioButton member={member} className="min-w-0 flex-1 basis-[8.5rem] px-4" />
          <Link
            to={profile}
            aria-label={`View ${member.name}'s profile`}
            className="inline-flex h-11 min-w-0 flex-1 basis-[8.5rem] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink-line px-4 text-[14px] font-medium text-cloud transition-[border-color,color,transform] duration-150 ease-out hover:border-electric/60 hover:text-cyan active:scale-[0.97]">
            
            View Profile
            <ArrowRightIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>);

}