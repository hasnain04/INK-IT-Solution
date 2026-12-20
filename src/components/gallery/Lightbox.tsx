import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react';
import type { GalleryItem } from '../../types/content';

interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  onChange: (index: number | null) => void;
}

const ease = [0.23, 1, 0.32, 1] as [number, number, number, number];

export function Lightbox({ items, index, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const item = index !== null ? items[index] : undefined;
  const many = items.length > 1;

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onChange(null);
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, items.length, onChange]);

  return (
    <AnimatePresence>
      {open && item && index !== null &&
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={item.caption}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease }}
        className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md"
        onClick={() => onChange(null)}>
        
          <div
          className="flex items-center justify-between px-4 pb-4 pt-[calc(1rem+env(safe-area-inset-top))] sm:px-6"
          onClick={(event) => event.stopPropagation()}>
          
            <p className="text-[14px] tabular-nums text-mist">
              {index + 1} / {items.length}
            </p>
            <button
            ref={closeRef}
            type="button"
            onClick={() => onChange(null)}
            aria-label="Close preview"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-line text-cloud transition-colors duration-200 ease-out hover:border-mist/60">
            
              <XIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease }}
              className="flex max-h-full touch-pan-y flex-col items-center"
              onClick={(event) => event.stopPropagation()}
              drag={many ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                // Swipe to browse on touch screens.
                if (info.offset.x < -60) onChange((index + 1) % items.length);else
                if (info.offset.x > 60) onChange((index - 1 + items.length) % items.length);
              }}>
              
                <img
                src={item.src}
                alt={item.alt}
                draggable={false}
                className="max-h-[calc(100dvh-14rem)] max-w-full rounded-xl object-contain sm:max-h-[calc(100dvh-11rem)]" />
              
                <figcaption className="mt-4 text-center text-[15px] text-cloud">
                  {item.caption}
                  <span className="mt-1 block text-[13px] text-mist">{item.category}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {many &&
          <>
                <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onChange((index - 1 + items.length) % items.length);
              }}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 sm:flex items-center justify-center rounded-full border border-ink-line bg-ink-2/80 text-cloud transition-colors duration-200 ease-out hover:border-mist/60 sm:left-6">
              
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onChange((index + 1) % items.length);
              }}
              aria-label="Next image"
              className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 sm:flex items-center justify-center rounded-full border border-ink-line bg-ink-2/80 text-cloud transition-colors duration-200 ease-out hover:border-mist/60 sm:right-6">
              
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
              </>
          }
          </div>
          {/* Phones: thumb-reachable controls below the image (desktop uses side arrows). */}
          {many ?
        <div
          className="flex shrink-0 items-center justify-center gap-4 px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4 sm:hidden"
          onClick={(event) => event.stopPropagation()}>
          
              <button
            type="button"
            onClick={() => onChange((index - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-line bg-ink-2 text-cloud active:scale-95">
            
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <span className="text-[13px] text-mist">Swipe to browse</span>
              <button
            type="button"
            onClick={() => onChange((index + 1) % items.length)}
            aria-label="Next image"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-line bg-ink-2 text-cloud active:scale-95">
            
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div> :
        null}
          <div className="hidden h-6 shrink-0 sm:block" />
        </motion.div>
      }
    </AnimatePresence>);

}