import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImageIcon, Maximize2Icon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { Lightbox } from '../components/gallery/Lightbox';
import { FinalCta } from '../components/sections/FinalCta';
import { galleryCategories, galleryItems } from '../data/gallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';

export function Gallery() {
  usePageMeta(
    'Gallery',
    'Inside INK IT Solution — our team, our work environment, events, behind-the-scenes moments, and creative projects.'
  );
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>('All');
  const [active, setActive] = useState<number | null>(null);

  const visible = galleryItems.filter((item) => category === 'All' || item.category === category);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Inside INK IT Solution."
        description="The people, places, and moments behind our work — from the team and our workspace to events, creative process, and finished projects."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Gallery', to: '/gallery' }]
        } />
      

      <section className="bg-cream py-16 text-umber md:py-24" aria-label="Photo gallery">
        <Container>
          <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter gallery">
            <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {galleryCategories.map((option) => {
                const count =
                option === 'All' ? galleryItems.length : galleryItems.filter((item) => item.category === option).length;
                const selected = option === category;
                return (
                  <li key={option}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setCategory(option)}
                      className={cn(
                        'flex h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[14px] transition-colors duration-200 ease-out md:h-10',
                        selected ?
                        'border-umber bg-umber text-cloud' :
                        'border-haze bg-cloud text-graphite hover:border-electric-deep/50 hover:text-electric-press'
                      )}>
                      
                      {option}
                      <span className={cn('text-[12px]', selected ? 'text-amber' : 'text-graphite/80')}>{count}</span>
                    </button>
                  </li>);

              })}
            </ul>
          </div>

          {visible.length > 0 ?
          <motion.ul layout className="mt-8 columns-2 gap-3 sm:gap-4 md:mt-10 lg:columns-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((item, index) =>
              <motion.li
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="mb-3 break-inside-avoid sm:mb-4">
                
                    <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Open ${item.caption} in full size`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-haze bg-haze text-left transition-[border-color,box-shadow] duration-300 ease-out hover:border-electric/60 hover:shadow-glow-soft">
                  
                      <span className="block" style={{ aspectRatio: String(item.ratio) }}>
                        <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]" />
                    
                      </span>
                      <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-end justify-between gap-3 p-3 transition-opacity duration-200 ease-out sm:p-5 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100"
                    style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(16,13,11,0.85))' }}>
                    
                        <span className="min-w-0">
                          <span className="block truncate font-display text-[14px] font-semibold text-white sm:text-[16px]">
                            {item.caption}
                          </span>
                          <span className="mt-0.5 hidden text-[12.5px] text-cloud/80 sm:block">{item.category}</span>
                        </span>
                        <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur sm:flex">
                          <Maximize2Icon className="h-4 w-4" />
                        </span>
                      </span>
                    </button>
                  </motion.li>
              )}
              </AnimatePresence>
            </motion.ul> :

          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-haze bg-cloud px-6 py-20 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-electric/15 text-electric-press">
                <ImageIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 font-display text-xl text-umber">{category} photos are coming soon.</p>
              <p className="mt-2 max-w-md text-graphite">
                We only share real moments from our team. New photos will appear here as they're captured.
              </p>
              <button
              type="button"
              onClick={() => setCategory('All')}
              className="mt-6 text-[14.5px] font-medium text-electric-press underline-offset-4 hover:underline">
              
                View all photos
              </button>
            </div>
          }

          <p className="mt-8 text-[13.5px] text-graphite">
            Creative work shown here includes concept projects, labelled as such in each caption.
          </p>
        </Container>
      </section>

      <Lightbox items={visible} index={active} onChange={setActive} />

      <FinalCta />
    </>);

}