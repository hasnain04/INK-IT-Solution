import React from 'react';
import { ArrowUpRightIcon, EyeIcon } from 'lucide-react';
import type { FigmaProject } from '../../data/figmaProjects';

interface FigmaProjectCardProps {
  project: FigmaProject;
  onPreview: () => void;
}

export function FigmaProjectCard({ project, onPreview }: FigmaProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-2 transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-electric/50">
      <button
        type="button"
        onClick={onPreview}
        aria-label={`Live preview of ${project.title}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-ink-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric">
        
        <img
          src={project.image}
          alt={`${project.title} — design preview`}
          loading="lazy"
          decoding="async"
          width={1200}
          height={900}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
        
        <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[12px] font-medium text-cloud backdrop-blur-sm">
          {project.kind}
        </span>
        <span className="absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:hidden">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-4 py-2 text-[14px] font-medium text-umber">
            <EyeIcon className="h-4 w-4" aria-hidden="true" />
            Live preview
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[18px] font-semibold leading-snug text-cloud">{project.title}</h3>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <button
            type="button"
            onClick={onPreview}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-mist transition-colors duration-200 ease-out hover:text-cloud">
            
            <EyeIcon className="h-4 w-4" aria-hidden="true" />
            Preview
          </button>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} in Figma (opens in a new tab)`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-electric/40 px-4 text-[14px] font-medium text-cloud transition-colors duration-200 ease-out hover:border-electric hover:bg-electric/[0.08]">
            
            Open in Figma
            <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>);

}