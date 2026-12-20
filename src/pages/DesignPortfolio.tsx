import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { FinalCta } from '../components/sections/FinalCta';
import { FigmaProjectCard } from '../components/portfolio/FigmaProjectCard';
import { FigmaPreviewDialog } from '../components/portfolio/FigmaPreviewDialog';
import { figmaDesigner, figmaKinds, figmaProjects } from '../data/figmaProjects';
import type { FigmaProject } from '../data/figmaProjects';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';

export function DesignPortfolio() {
  usePageMeta(
    'Design Portfolio',
    'Explore INK IT Solution’s Figma design projects — mobile apps, websites and web platforms you can preview live.'
  );
  const [kind, setKind] = useState<(typeof figmaKinds)[number]>('All');
  const [preview, setPreview] = useState<FigmaProject | null>(null);
  const closePreview = useCallback(() => setPreview(null), []);

  const kinds = figmaKinds.filter((item) => item === 'All' || figmaProjects.some((project) => project.kind === item));
  const visible = kind === 'All' ? figmaProjects : figmaProjects.filter((project) => project.kind === kind);

  return (
    <>
      <PageHero
        eyebrow="Design portfolio"
        title="Explore Our Figma Designs."
        description={`${figmaProjects.length} real UX/UI design projects — mobile apps, websites and web platforms. Preview any design live, or open the original file in Figma.`}
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Our Work', to: '/work' },
        { label: 'Design Portfolio', to: '/portfolio' }]
        }>
        
        <p className="mt-8 text-[15px] text-mist">
          Designed by{' '}
          <Link to={`/team/${figmaDesigner.slug}`} className="text-cloud underline-offset-4 hover:text-cyan hover:underline">
            {figmaDesigner.name}
          </Link>
          , UX/UI &amp; Interface Developer
        </p>
      </PageHero>

      <section className="pb-20 md:pb-28" aria-labelledby="figma-grid-title">
        <Container>
          <h2 id="figma-grid-title" className="sr-only">
            Figma projects
          </h2>
          <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0" role="group" aria-label="Filter by project type">
            <ul className="flex w-max gap-2">
              {kinds.map((item) => {
                const active = kind === item;
                const count = item === 'All' ? figmaProjects.length : figmaProjects.filter((project) => project.kind === item).length;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setKind(item)}
                      aria-pressed={active}
                      className={cn(
                        'flex h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[14px] transition-colors duration-200 ease-out md:h-10',
                        active ? 'border-transparent bg-brand-gradient font-medium text-umber' : 'border-ink-line text-cloud hover:border-electric/50'
                      )}>
                      
                      {item === 'All' ? 'All projects' : item}
                      <span className={cn('text-[12px] tabular-nums', active ? 'text-umber/70' : 'text-mist')}>{count}</span>
                    </button>
                  </li>);

              })}
            </ul>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:mt-10">
            {visible.map((project) =>
            <li key={project.url}>
                <FigmaProjectCard project={project} onPreview={() => setPreview(project)} />
              </li>
            )}
          </ul>
        </Container>
      </section>

      <FigmaPreviewDialog project={preview} onClose={closePreview} />
      <FinalCta title="Want a Design Like These?" />
    </>);

}