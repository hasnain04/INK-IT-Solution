import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { team } from '../../data/team';

interface TeamPreviewProps {
  className?: string;
}

/** Compact introduction to the team, linking through to /team. */
export function TeamPreview({ className = 'py-20 md:py-28' }: TeamPreviewProps) {
  return (
    <section className={className} aria-labelledby="team-preview-title">
      <Container>
        <SectionHeading
          eyebrow="Our team"
          title={<span id="team-preview-title">The People Behind the Ideas.</span>}
          description="Designers, marketers, analysts, and builders — the team turning ideas into impact."
          aside={
          <Button
            to="/team"
            variant="secondary"
            className="self-start lg:self-end"
            trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
            
              Meet the team
            </Button>
          } />
        
        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {team.map((member) =>
          <li key={member.slug} className="w-[44%] shrink-0 snap-start sm:w-auto">
              <Link to={`/team/${member.slug}`} className="group block">
                <span className="block aspect-[4/5] overflow-hidden rounded-2xl border border-ink-line bg-ink-2">
                  <img
                  src={member.photo}
                  alt={`${member.name}, ${member.roleShort}`}
                  loading="lazy"
                  style={{ objectPosition: member.photoPosition }}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]" />
                
                </span>
                <span className="mt-4 block font-display text-[16px] font-semibold leading-snug text-cloud transition-colors duration-200 ease-out group-hover:text-cyan">
                  {member.name}
                </span>
                <span className="mt-1 block text-[13px] text-mist">{member.roleShort}</span>
              </Link>
            </li>
          )}
        </ul>
      </Container>
    </section>);

}