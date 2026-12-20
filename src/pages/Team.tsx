import React from 'react';
import { ArrowUpRightIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TeamCard } from '../components/team/TeamCard';
import { FinalCta } from '../components/sections/FinalCta';
import { team } from '../data/team';
import { usePageMeta } from '../hooks/usePageMeta';

export function Team() {
  usePageMeta(
    'Our Team',
    'Meet the team behind INK IT Solution — and explore each member’s expertise and portfolio.'
  );

  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The People Turning Ideas Into Impact."
        description="INK IT Solution is built by a team of designers, marketers, analysts, and builders. Get to know the people you'll work with — and explore their individual work."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Our Team', to: '/team' }]
        } />
      

      <section className="pb-20 md:pb-28" aria-labelledby="members-title">
        <Container>
          <h2 id="members-title" className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">
            The team
          </h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) =>
            <Reveal as="li" key={member.slug} delay={index * 0.05}>
                <TeamCard member={member} />
              </Reveal>
            )}
          </ul>
        </Container>
      </section>

      <section className="bg-ink-2 py-20 md:py-24" aria-labelledby="join-title">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="We're growing"
            title={<span id="join-title">Want to Build the Future With Us?</span>}
            description="We're expanding our design, marketing, and development team. If creative work and intelligent technology excite you, we'd like to hear from you." />
          
          <Button
            to="/careers"
            size="lg"
            className="shrink-0 self-start lg:self-end"
            trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
            
            View Open Positions
          </Button>
        </Container>
      </section>

      <FinalCta title="Work With Our Team." />
    </>);

}