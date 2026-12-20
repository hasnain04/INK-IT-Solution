import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, InfoIcon } from 'lucide-react';
import { figmaProjects } from '../data/figmaProjects';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { ProjectGrid } from '../components/work/ProjectGrid';
import { FinalCta } from '../components/sections/FinalCta';
import { usePageMeta } from '../hooks/usePageMeta';

export function Work() {
  usePageMeta(
    'Our Work',
    'Selected projects and concept studies from INK IT Solution across digital marketing, UX/UI design, branding, web design, and AI.'
  );

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Ideas We've Turned Into Experiences."
        description="Selected creative projects, digital experiences, and solutions that show how we approach real-world challenges."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Our Work', to: '/work' }]
        }>
        
        <p className="mt-10 inline-flex max-w-2xl items-start gap-2.5 rounded-xl border border-ink-line bg-ink-2/60 px-4 py-3 text-[14px] text-mist">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
          Concept projects are self-initiated studies that demonstrate our process. Commercial client work is
          labelled separately and published with permission.
        </p>
      </PageHero>

      <section className="pb-20 md:pb-28" aria-label="Projects">
        <Container>
          <Link
            to="/portfolio"
            className="group mb-10 flex flex-col gap-4 rounded-[24px] border border-electric/40 bg-ink-card p-6 transition-colors duration-200 ease-out hover:border-electric sm:flex-row sm:items-center sm:justify-between md:p-8">
            
            <span>
              <span className="block text-[13px] font-medium text-cyan">Design portfolio</span>
              <span className="mt-1 block font-display text-2xl font-semibold text-cloud">
                {figmaProjects.length} real Figma design projects
              </span>
              <span className="mt-1.5 block text-[15px] text-mist">Mobile apps, websites and web platforms — preview them live.</span>
            </span>
            <span className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 text-[15px] font-medium text-umber">
              View Design Portfolio
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
          <ProjectGrid />
        </Container>
      </section>

      <FinalCta title="Your Project Could Be Next." />
    </>);

}