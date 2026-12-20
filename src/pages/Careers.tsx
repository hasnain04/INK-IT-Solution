import React, { useState } from 'react';
import { ArrowUpRightIcon, GraduationCapIcon, SproutIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { PositionRow } from '../components/careers/PositionRow';
import { departments, hiringSteps, levels, positions } from '../data/careers';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';

const roles = positions.filter((position) => !position.general);
const openApplication = positions.find((position) => position.general);

const tracks = [
{
  icon: SproutIcon,
  title: 'Junior positions',
  text: 'Full-time, salaried roles for fresh graduates and early-career candidates with up to a year of experience.'
},
{
  icon: GraduationCapIcon,
  title: 'Paid internships',
  text: 'Three-month, paid programmes for students and new graduates to learn on real client projects with mentoring.'
}];


function FilterChip({ active, onClick, label, count }: {active: boolean;onClick: () => void;label: string;count: number;}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'flex h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[14px] transition-colors duration-200 ease-out md:h-10',
        active ? 'border-transparent bg-brand-gradient font-medium text-umber' : 'border-ink-line text-cloud hover:border-electric/50'
      )}>
      
      {label}
      <span className={cn('text-[12px] tabular-nums', active ? 'text-umber/70' : 'text-mist')}>{count}</span>
    </button>);

}

export function Careers() {
  usePageMeta(
    'Careers',
    'Junior positions and paid internships at INK IT Solution in design, development and marketing. Browse open roles and apply online.'
  );
  const [department, setDepartment] = useState<(typeof departments)[number]>('All');
  const [level, setLevel] = useState<(typeof levels)[number]>('All');

  const byLevel = level === 'All' ? roles : roles.filter((role) => role.level === level);
  const visible = department === 'All' ? byLevel : byLevel.filter((role) => role.department === department);
  const levelCount = (item: (typeof levels)[number]) => item === 'All' ? roles.length : roles.filter((role) => role.level === item).length;
  const departmentCount = (item: (typeof departments)[number]) =>
  item === 'All' ? byLevel.length : byLevel.filter((role) => role.department === item).length;

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Start Your Career With Us."
        description="Junior positions and paid internships for fresh graduates, students and early-career talent in design, development and marketing. Find your role and apply in a few minutes."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Careers', to: '/careers' }]
        }
        actions={
        <Button size="lg" onClick={() => document.getElementById('positions')?.scrollIntoView({ behavior: 'smooth' })} trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
            View Open Positions
          </Button>
        } />
      

      <section className="pb-12 md:pb-16" aria-label="Opportunity types">
        <Container>
          <ul className="grid gap-4 md:grid-cols-2">
            {tracks.map(({ icon: Icon, title, text }) =>
            <li key={title} className="flex gap-4 border-t border-ink-line pt-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-cloud">{title}</h2>
                  <p className="mt-1.5 leading-relaxed text-mist">{text}</p>
                </div>
              </li>
            )}
          </ul>
        </Container>
      </section>

      <section id="positions" className="scroll-mt-24 pb-20 md:pb-28" aria-labelledby="positions-title">
        <Container>
          <h2 id="positions-title" className="font-display text-2xl font-semibold text-cloud md:text-3xl">
            Open positions <span className="text-mist">· {roles.length}</span>
          </h2>

          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0" role="group" aria-label="Filter by opportunity type">
              <ul className="flex w-max gap-2">
                {levels.map((item) =>
                <li key={item}>
                    <FilterChip active={level === item} onClick={() => setLevel(item)} label={item === 'All' ? 'All types' : item} count={levelCount(item)} />
                  </li>
                )}
              </ul>
            </div>
            <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0" role="group" aria-label="Filter by team">
              <ul className="flex w-max gap-2">
                {departments.map((item) =>
                <li key={item}>
                    <FilterChip active={department === item} onClick={() => setDepartment(item)} label={item === 'All' ? 'All teams' : item} count={departmentCount(item)} />
                  </li>
                )}
              </ul>
            </div>
          </div>

          {visible.length > 0 ?
          <ul className="mt-8 space-y-3 md:mt-10">
              {visible.map((position) =>
            <li key={position.slug}>
                  <PositionRow position={position} />
                </li>
            )}
            </ul> :

          <p className="mt-10 rounded-2xl border border-dashed border-ink-line px-6 py-12 text-center text-mist">
              No matching roles right now — an open application is always welcome.
            </p>
          }

          {openApplication &&
          <div className="mt-10 flex flex-col gap-6 rounded-[24px] border border-dashed border-electric/40 p-6 md:flex-row md:items-center md:justify-between md:p-10">
              <div className="max-w-xl">
                <h3 className="font-display text-2xl font-semibold text-cloud">Don't see your role?</h3>
                <p className="mt-2 leading-relaxed text-mist">{openApplication.summary}</p>
              </div>
              <Button
              to={`/careers/${openApplication.slug}`}
              variant="secondary"
              size="lg"
              className="w-full md:w-auto"
              trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              
                Send an Open Application
              </Button>
            </div>
          }
        </Container>
      </section>

      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="hiring-title">
        <Container>
          <SectionHeading eyebrow="How we hire" title={<span id="hiring-title">A Simple, Respectful Process.</span>} />
          <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((step, index) =>
            <li key={step.title} className="border-t border-ink-line py-7">
                <span className="font-display text-sm tabular-nums text-cyan">0{index + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-cloud">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{step.text}</p>
              </li>
            )}
          </ol>
        </Container>
      </section>
    </>);

}