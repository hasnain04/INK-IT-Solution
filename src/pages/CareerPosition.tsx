import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowDownIcon, BriefcaseIcon, CalendarIcon, CheckIcon, ClockIcon, HourglassIcon, MapPinIcon, SparklesIcon, WalletIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { ApplicationForm } from '../components/careers/ApplicationForm';
import { positions } from '../data/careers';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatDate } from '../utils/date';
import { NotFound } from './NotFound';

export function CareerPosition() {
  const { slug } = useParams();
  const position = positions.find((item) => item.slug === slug);
  usePageMeta(position ? `${position.title} — Careers` : 'Position not found', position?.summary ?? 'Careers at INK IT Solution.');

  if (!position) return <NotFound />;

  const sections = [
  { title: position.general ? 'How it works' : "What you'll do", items: position.responsibilities },
  { title: position.general ? "What we'll need" : "What we're looking for", items: position.requirements },
  ...(position.niceToHave ? [{ title: 'Nice to have', items: position.niceToHave }] : [])];


  return (
    <>
      <PageHero
        eyebrow={position.general ? 'Careers' : `${position.department} · ${position.level ?? position.type}`}
        title={position.title}
        description={position.summary}
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Careers', to: '/careers' },
        { label: position.title, to: `/careers/${position.slug}` }]
        }
        actions={
        <Button onClick={() => document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })} size="lg" trailingIcon={<ArrowDownIcon className="h-4 w-4" />}>
            Apply for this role
          </Button>
        } />
      

      <section className="pb-20 md:pb-28" aria-label="Role details and application">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line">
                {[
                ...(position.level ? [{ icon: SparklesIcon, label: 'Opportunity', value: position.level }] : []),
                position.duration ?
                { icon: HourglassIcon, label: 'Type & duration', value: `${position.type} · ${position.duration}` } :
                { icon: BriefcaseIcon, label: 'Type', value: position.type },
                ...(position.compensation ? [{ icon: WalletIcon, label: 'Pay', value: position.compensation }] : []),
                { icon: MapPinIcon, label: 'Location', value: position.location },
                { icon: ClockIcon, label: 'Experience', value: position.experience },
                { icon: CalendarIcon, label: 'Posted', value: position.general ? 'Always open' : formatDate(position.postedOn) }].
                map(({ icon: Icon, label, value }) =>
                <li key={label} className="bg-ink-2 p-4 sm:p-5">
                    <Icon className="h-4 w-4 text-cyan" aria-hidden="true" />
                    <p className="mt-3 text-[12.5px] text-mist">{label}</p>
                    <p className="mt-0.5 text-[15px] font-medium text-cloud">{value}</p>
                  </li>
                )}
              </ul>

              {sections.map((section) =>
              <div key={section.title} className="mt-10">
                  <h2 className="font-display text-xl font-semibold text-cloud">{section.title}</h2>
                  <ul className="mt-4 space-y-3">
                    {section.items.map((item) =>
                  <li key={item} className="flex gap-3 leading-relaxed text-cloud/90">
                        <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                        {item}
                      </li>
                  )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div id="apply" className="scroll-mt-28 lg:col-span-7">
            <div className="rounded-[24px] border border-ink-line bg-ink-2 p-5 sm:p-8 md:p-10">
              <h2 className="font-display text-2xl font-semibold text-cloud md:text-3xl">Apply now</h2>
              <p className="mb-8 mt-2 text-mist">Takes about five minutes. Fields marked * are required.</p>
              <ApplicationForm key={position.slug} initialPosition={position.slug} />
            </div>
          </div>
        </Container>
      </section>
    </>);

}