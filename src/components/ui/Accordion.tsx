import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { Faq } from '../../types/content';

interface AccordionProps {
  items: Faq[];
  tone?: 'dark' | 'light';
}

export function Accordion({ items, tone = 'dark' }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const light = tone === 'light';

  return (
    <div className={cn('border-t', light ? 'border-haze' : 'border-ink-line')}>
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.question} className={cn('border-b', light ? 'border-haze' : 'border-ink-line')}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className={cn(
                  'flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-medium',
                  'transition-colors duration-200 ease-out',
                  light ? 'text-umber hover:text-electric-press' : 'text-cloud hover:text-electric'
                )}>
                
                {item.question}
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,border-color] duration-200 ease-out',
                    light ? 'border-haze' : 'border-ink-line',
                    expanded && 'rotate-45 border-electric'
                  )}>
                  
                  <PlusIcon className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded &&
              <motion.div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="overflow-hidden">
                
                  <p className={cn('max-w-2xl pb-6 leading-relaxed', light ? 'text-graphite' : 'text-mist')}>
                    {item.answer}
                  </p>
                </motion.div>
              }
            </AnimatePresence>
          </div>);

      })}
    </div>);

}