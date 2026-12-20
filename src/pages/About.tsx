import React from 'react';
import { ArrowUpRightIcon, BriefcaseIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FinalCta } from '../components/sections/FinalCta';
import { ProcessSection } from '../components/sections/ProcessSection';
import { TeamPreview } from '../components/team/TeamPreview';
import { coreValues, ecosystem, mission, roadmap, vision } from '../data/about';
import { positions } from '../data/careers';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';

const openPositionCount = positions.filter((position) => !position.general).length;

const STUDIO_IMAGE = "/dc8b910c-f66b-464e-b79c-bd60482dd2dd.jpg";

export function About() {
  usePageMeta(
    'About Us',
    'The story, mission, vision, and values behind INK IT Solution — an AI-first digital growth and technology company.'
  );

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Where Creative Ideas Meet Intelligent Technology."
        description="INK IT Solution is an AI-first digital growth and technology company helping businesses build their brand, grow their presence, and create intelligent digital experiences."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'About Us', to: '/about' }]
        } />
      

      <section aria-hidden="true">
        <Container>
          <div className="overflow-hidden rounded-[24px] border border-ink-line">
            <img src={STUDIO_IMAGE} alt="" className="aspect-[21/9] w-full object-cover" />
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="story-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our story" title={<span id="story-title">What INK Stands For.</span>} />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-mist lg:col-span-7">
            <p>
              <span className="font-display text-cloud">Innovation, Newness, Key to Success.</span> Innovation is the
              courage to build what doesn't exist yet. Newness is our commitment to fresh thinking and modern
              technology. And every project is measured by one thing — whether it becomes a key to our client's
              success.
            </p>
            <p>
              Together, they describe what we do: transform creative ideas into practical, intelligent digital
              solutions. We start where most businesses need help first — marketing, search, and design — and
              we are building toward complete digital products powered by AI.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ink-2 py-20 md:py-28" aria-label="Mission and vision">
        <Container className="grid gap-px overflow-hidden rounded-[24px] border border-ink-line bg-ink-line md:grid-cols-2">
          {[
          { label: 'Mission', text: mission },
          { label: 'Vision', text: vision }].
          map((item) =>
          <div key={item.label} className="bg-ink-2 p-6 md:p-12">
              <h2 className="text-[12px] font-semibold uppercase tracking-eyebrow text-cyan">{item.label}</h2>
              <p className="mt-6 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-snug text-cloud">
                {item.text}
              </p>
            </div>
          )}
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="values-title">
        <Container>
          <SectionHeading eyebrow="Core values" title={<span id="values-title">What Guides Every Project.</span>} />
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, index) =>
            <Reveal as="li" key={value.title} delay={index * 0.05} className="border-t border-ink-line py-7">
                <h3 className="font-display text-2xl font-semibold text-cloud">{value.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{value.text}</p>
              </Reveal>
            )}
          </ul>
        </Container>
      </section>

      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="ecosystem-title">
        <Container>
          <SectionHeading
            eyebrow="The INK IT ecosystem"
            title={<span id="ecosystem-title">One Vision. Endless Possibilities.</span>}
            description="Four connected divisions, with AI as the intelligence layer behind each of them." />
          
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystem.map((division) => {
              const Icon = division.icon;
              const live = division.status === 'Available now';
              return (
                <li
                  key={division.verb}
                  className={cn(
                    'flex h-full flex-col rounded-2xl border p-7',
                    live ? 'border-electric/40 bg-ink-card' : 'border-dashed border-ink-line'
                  )}>
                  
                  <Icon className={cn('h-6 w-6', live ? 'text-cyan' : 'text-mist')} aria-hidden="true" />
                  <h3 className="mt-8 font-display text-3xl font-semibold uppercase tracking-[-0.01em] text-cloud">
                    {division.verb}
                  </h3>
                  <p className="mt-2 text-mist">{division.area}</p>
                  <span
                    className={cn(
                      'mt-auto self-start rounded-full px-3 py-1 text-[12px] font-medium',
                      live ? 'bg-cyan/10 text-cyan' : 'border border-ink-line text-mist'
                    )}>
                    
                    {division.status}
                  </span>
                </li>);

            })}
          </ul>
        </Container>
      </section>

      <ProcessSection eyebrow="Our approach" title="How We Turn Ideas Into Impact." />

      <TeamPreview />

      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="direction-title">
        <Container>
          <SectionHeading
            eyebrow="Future direction"
            title={<span id="direction-title">More Than an Agency — a Technology Company in the Making.</span>} />
          
          <ol className="mt-14 border-t border-ink-line">
            {roadmap.map((phase) =>
            <li key={phase.phase} className="grid gap-4 border-b border-ink-line py-8 md:grid-cols-12 md:items-baseline">
                <span className="font-display text-sm text-cyan md:col-span-2">{phase.phase}</span>
                <h3 className="font-display text-2xl font-semibold text-cloud md:col-span-4">{phase.title}</h3>
                <p className="text-mist md:col-span-5">{phase.items.join(' · ')}</p>
                <span className="text-[13px] text-mist md:col-span-1 md:text-right">{phase.status}</span>
              </li>
            )}
          </ol>
        </Container>
      </section>

      <section id="careers" className="py-20 md:py-28" aria-labelledby="careers-title">
        <Container>
          <div className="flex flex-col gap-8 rounded-[24px] border border-ink-line p-6 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 id="careers-title" className="font-display text-3xl font-semibold text-cloud md:text-4xl">
                Careers at INK IT Solution
              </h2>
              <p className="mt-3 leading-relaxed text-mist">
                We're growing our design, marketing, and development team.{' '}
                {openPositionCount > 0 ?
                `${openPositionCount} junior and paid internship ${openPositionCount === 1 ? 'role' : 'roles'} open right now — browse them and apply in a few minutes.` :
                'Send us an application in a few minutes — we keep strong candidates on file for upcoming roles.'}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button to="/careers" trailingIcon={<BriefcaseIcon className="h-4 w-4" />}>
                {openPositionCount > 0 ? 'View Open Positions' : 'Apply to Join'}
              </Button>
              <Button to="/contact" variant="secondary" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>);

}