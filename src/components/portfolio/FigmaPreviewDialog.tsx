import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRightIcon, Loader2Icon, XIcon } from 'lucide-react';
import { figmaEmbedUrl } from '../../utils/figma';
import type { FigmaProject } from '../../data/figmaProjects';

interface FigmaPreviewDialogProps {
  project: FigmaProject | null;
  onClose: () => void;
}

const ease = [0.23, 1, 0.32, 1] as [number, number, number, number];

/** Shows the real Figma file through Figma's official embed viewer. */
export function FigmaPreviewDialog({ project, onClose }: FigmaPreviewDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const open = project !== null;

  useEffect(() => {
    setLoaded(false);
  }, [project]);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {project &&
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} — Figma preview`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease }}
        className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md"
        onClick={onClose}>
        
          <div
          className="flex shrink-0 items-center justify-between gap-3 px-4 pb-3 pt-[calc(1rem+env(safe-area-inset-top))] sm:px-6"
          onClick={(event) => event.stopPropagation()}>
          
            <div className="min-w-0">
              <p className="truncate font-display text-[17px] font-semibold text-cloud sm:text-xl">{project.title}</p>
              <p className="text-[13px] text-mist">{project.kind} · Figma</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="hidden h-11 items-center gap-1.5 rounded-full bg-brand-gradient px-4 text-[14px] font-medium text-umber sm:inline-flex">
              
                Open in Figma
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-line text-cloud transition-colors duration-200 ease-out hover:border-mist/60">
              
                <XIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease }}
          className="relative mx-4 min-h-0 flex-1 overflow-hidden rounded-2xl border border-ink-line bg-ink-2 sm:mx-6"
          onClick={(event) => event.stopPropagation()}>
          
            {!loaded &&
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-mist" role="status">
                <Loader2Icon className="h-6 w-6 animate-spin text-cyan" aria-hidden="true" />
                <span className="text-[14px]">Loading the design from Figma…</span>
              </div>
          }
            <iframe
            key={project.url}
            src={figmaEmbedUrl(project.url)}
            title={`${project.title} Figma design`}
            allowFullScreen
            onLoad={() => setLoaded(true)}
            className="h-full w-full border-0" />
          
          </motion.div>

          <div
          className="flex shrink-0 flex-col items-center gap-3 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 sm:flex-row sm:justify-center sm:px-6"
          onClick={(event) => event.stopPropagation()}>
          
            <p className="text-center text-[13px] text-mist">
              Drag to pan and scroll to zoom. If the design doesn't appear, open it directly in Figma.
            </p>
            <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-full bg-brand-gradient px-5 text-[15px] font-medium text-umber sm:hidden">
            
              Open in Figma
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      }
    </AnimatePresence>);

}