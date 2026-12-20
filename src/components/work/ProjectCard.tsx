import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { Project } from '../../types/content';

interface ProjectCardProps {
  project: Project;
  large?: boolean;
}

export function ProjectCard({ project, large }: ProjectCardProps) {
  return (
    <Link to={`/work/${project.slug}`} className="group flex h-full flex-col">
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl border border-ink-line bg-ink-card',
          large ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[4/3]'
        )}>
        
        <img
          src={project.image}
          alt={`${project.title} — ${project.summary}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
        
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-[12px] font-medium text-cloud backdrop-blur-md">
          {project.type}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-4 md:pt-6">
        <p className="flex flex-wrap items-center gap-x-2.5 text-[13px] text-mist">
          <span>{project.industry}</span>
          <span className="h-1 w-1 rounded-full bg-ink-line" aria-hidden="true" />
          <span className="text-cyan">{project.category}</span>
        </p>
        <h3 className={cn('mt-2.5 font-display font-semibold tracking-[-0.02em] text-cloud', large ? 'text-2xl md:text-3xl' : 'text-[22px] md:text-2xl')}>
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 max-w-xl text-[15px] leading-relaxed text-mist md:mt-2.5 md:line-clamp-none md:text-base">{project.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14.5px] font-medium text-cloud transition-colors duration-200 ease-out group-hover:text-cyan">
          View Case Study
          <ArrowUpRightIcon
            className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true" />
          
        </span>
      </div>
    </Link>);

}