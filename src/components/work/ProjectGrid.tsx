import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';
import { projectFilters, projects } from '../../data/projects';
import { cn } from '../../utils/cn';

interface ProjectGridProps {
  /** Show at most this many matching projects. */
  limit?: number;
}

export function ProjectGrid({ limit }: ProjectGridProps) {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>('All Projects');
  const matching = projects.filter((project) => filter === 'All Projects' || project.category === filter);
  const visible = limit ? matching.slice(0, limit) : matching;
  const carousel = Boolean(limit);

  return (
    <div>
      <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0" role="group" aria-label="Filter projects">
        <ul className="flex w-max gap-2 md:w-auto md:flex-wrap">
          {projectFilters.map((option) => {
            const active = option === filter;
            const count =
            option === 'All Projects' ?
            projects.length :
            projects.filter((project) => project.category === option).length;
            return (
              <li key={option}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option)}
                  className={cn(
                    'flex h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[14px] transition-colors duration-200 ease-out md:h-10',
                    active ?
                    'border-electric bg-brand-gradient font-medium text-umber' :
                    'border-ink-line text-mist hover:border-mist/50 hover:text-cloud'
                  )}>
                  
                  {option}
                  <span className={cn('text-[12px]', active ? 'text-graphite' : 'text-mist/70')}>{count}</span>
                </button>
              </li>);

          })}
        </ul>
      </div>

      {/* Homepage preview (limit) becomes a swipeable carousel on phones; the full Work page stacks. */}
      <motion.ul
        layout={!carousel}
        className={cn(
          'mt-8 md:mt-10',
          carousel ?
          'no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-14 md:overflow-visible md:px-0 md:pb-0' :
          'grid gap-y-12 md:grid-cols-2 md:gap-x-8 md:gap-y-14'
        )}>
        
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) =>
          <motion.li
            layout={!carousel}
            key={project.slug}
            className={cn(carousel && 'w-[84%] shrink-0 snap-start sm:w-[62%] md:w-auto')}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}>
            
              <ProjectCard project={project} />
            </motion.li>
          )}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 &&
      <p className="mt-10 rounded-2xl border border-dashed border-ink-line px-6 py-12 text-center text-mist">
          New {filter} projects are on the way. In the meantime, explore our other work.
        </p>
      }
    </div>);

}