import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRightIcon, CheckIcon, InfoIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { FinalCta } from '../components/sections/FinalCta';
import { projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

export function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];

  usePageMeta(project ? `${project.title} Case Study` : 'Case Study', project?.summary ?? 'INK IT Solution case study.');

  if (!project) return <Navigate to="/work" replace />;

  const next = projects[(index + 1) % projects.length];
  const concept = project.type === 'Concept project';

  const meta = [
  { label: 'Industry', value: project.industry },
  { label: 'Category', value: project.category },
  { label: 'Services', value: project.services.join(', ') },
  { label: 'Type', value: project.type }];


  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Our Work', to: '/work' },
        { label: project.title, to: `/work/${project.slug}` }]
        } />
      

      <section aria-label="Project overview">
        <Container>
          <div className="overflow-hidden rounded-[24px] border border-ink-line">
            <img src={project.image} alt={`${project.title} project presentation`} className="aspect-[16/9] w-full object-cover" />
          </div>
          <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) =>
            <div key={item.label} className="bg-ink px-6 py-5">
                <dt className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">{item.label}</dt>
                <dd className="mt-2 text-cloud">{item.value}</dd>
              </div>
            )}
          </dl>
          {concept &&
          <p className="mt-6 flex items-start gap-2.5 text-[14px] text-mist">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              This is a self-initiated concept project. The outcome describes design goals, not measured client results.
            </p>
          }
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-label="Case study">
        <Container className="space-y-16">
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-semibold text-cloud lg:col-span-4">The Challenge</h2>
            <p className="text-lg leading-relaxed text-mist lg:col-span-8">{project.challenge}</p>
          </Reveal>
          <Reveal className="grid gap-6 border-t border-ink-line pt-16 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-semibold text-cloud lg:col-span-4">The Solution</h2>
            <ul className="space-y-4 lg:col-span-8">
              {project.solution.map((point) =>
              <li key={point} className="flex gap-4 text-lg leading-relaxed text-cloud/90">
                  <CheckIcon className="mt-1.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                  {point}
                </li>
              )}
            </ul>
          </Reveal>
          <Reveal className="grid gap-6 border-t border-ink-line pt-16 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-semibold text-cloud lg:col-span-4">
              {concept ? 'Intended Outcome' : 'The Outcome'}
            </h2>
            <p className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium leading-snug text-cloud lg:col-span-8">
              {project.outcome}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ink-line" aria-label="Next project">
        <Link to={`/work/${next.slug}`} className="group block py-14 transition-colors duration-200 ease-out hover:bg-ink-2">
          <Container className="flex items-center justify-between gap-6">
            <span>
              <span className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Next project</span>
              <span className="mt-2 block font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold tracking-tightest text-cloud">
                {next.title}
              </span>
            </span>
            <ArrowRightIcon className="h-8 w-8 shrink-0 text-cyan transition-transform duration-200 ease-out group-hover:translate-x-1" aria-hidden="true" />
          </Container>
        </Link>
      </section>

      <FinalCta />
    </>);

}