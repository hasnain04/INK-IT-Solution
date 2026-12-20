import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpIcon, XIcon } from 'lucide-react';
import { AssistantPanel } from '../assistant/AssistantPanel';
import { AssistantAvatar } from '../assistant/AssistantAvatar';
import { SoundToggle } from './SoundToggle';
import { useEditingFocus } from '../../hooks/useEditingFocus';
import { cn } from '../../utils/cn';

/** Back-to-top and the "Ask Ink AI" assistant launcher. */
export function FloatingDock() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const editing = useEditingFocus();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeAssistant = useCallback(() => setAssistantOpen(false), []);

  return (
    <>
      <AnimatePresence>{assistantOpen && <AssistantPanel onClose={closeAssistant} />}</AnimatePresence>

      {/* On phones the dock floats above the tab bar. */}
      <div
        className={cn(
          'fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 transition-opacity duration-200 ease-out sm:right-6 md:bottom-5',
          // Phones: get out of the way while a form field is being typed in.
          editing && !assistantOpen && 'max-md:pointer-events-none max-md:opacity-0'
        )}>
        
        <AnimatePresence>
          {showTop && !assistantOpen &&
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink-line bg-ink-2/90 md:flex text-cloud backdrop-blur transition-colors duration-200 ease-out hover:border-electric/60">
            
              <ArrowUpIcon className="h-[18px] w-[18px]" />
            </motion.button>
          }
        </AnimatePresence>

        {!assistantOpen && <SoundToggle />}

        {/* Gradient hairline frame around a dark glass pill. */}
        <button
          type="button"
          onClick={() => setAssistantOpen((current) => !current)}
          aria-expanded={assistantOpen}
          aria-label={assistantOpen ? 'Close Ink AI Assistant' : 'Ask Ink AI'}
          className={cn(
            'group rounded-full bg-brand-gradient p-[1.5px] shadow-glow',
            'transition-[transform,box-shadow] duration-150 ease-out hover:shadow-glow-soft active:scale-[0.97]'
          )}>
          
          <span
            className={cn(
              'flex h-[60px] items-center rounded-full bg-ink-2/95 backdrop-blur-xl',
              assistantOpen ? 'w-[60px] justify-center' : 'w-[60px] justify-center md:w-auto md:justify-start md:gap-3 md:py-1.5 md:pl-1.5 md:pr-5'
            )}>
            
            {assistantOpen ?
            <XIcon className="h-5 w-5 text-cloud" /> :

            <>
                <AssistantAvatar online className="h-[54px] w-[54px] md:h-12 md:w-12" />
                <span className="hidden text-left md:block">
                  <span className="block font-display text-[15px] font-semibold leading-tight text-cloud">
                    Ask <span className="text-gradient">Ink AI</span>
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-tight text-mist transition-colors duration-200 ease-out group-hover:text-cloud">
                    How can we help?
                  </span>
                </span>
              </>
            }
          </span>
        </button>
      </div>
    </>);

}