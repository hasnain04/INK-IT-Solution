import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRightIcon, SendIcon, XIcon } from 'lucide-react';
import { AssistantAvatar } from './AssistantAvatar';
import { useAssistant } from '../../hooks/useAssistant';
import { useIsPhone } from '../../hooks/useMediaQuery';
import { sheetStyle, useVisualViewport } from '../../hooks/useVisualViewport';
import { cn } from '../../utils/cn';

interface AssistantPanelProps {
  onClose: () => void;
}

export function AssistantPanel({ onClose }: AssistantPanelProps) {
  const { messages, suggestions, typing, send } = useAssistant();
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const phone = useIsPhone();
  const viewport = useVisualViewport();

  useEffect(() => {
    // On phones, don't pop the keyboard over the sheet before the visitor asks for it.
    if (!phone) input.current?.focus();
    const previous = document.body.style.overflow;
    if (phone) document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose, phone]);

  // Keep the latest message in view — including when the keyboard opens and the sheet shrinks.
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }, [messages, typing, reduce, viewport.height]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.trim() || typing) return;
    send(draft);
    setDraft('');
  };

  const ask = (text: string) => {
    send(text);
    input.current?.blur();
  };

  return (
    <>
      {phone &&
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-[60] touch-none bg-black/60 backdrop-blur-sm" />

      }
      <motion.div
        role="dialog"
        aria-modal={phone || undefined}
        aria-label="Ink AI Assistant"
        initial={phone ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 8 }}
        animate={phone ? { y: 0 } : { opacity: 1, scale: 1, y: 0 }}
        exit={phone ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: phone ? 0.28 : 0.2, ease: phone ? [0.32, 0.72, 0, 1] : [0.23, 1, 0.32, 1] }}
        style={{ transformOrigin: 'bottom right', ...(phone ? sheetStyle(viewport) : {}) }}
        className={cn(
          'fixed flex flex-col overflow-hidden bg-ink-2 shadow-panel',
          phone ?
          'inset-x-0 bottom-0 z-[61] h-[88dvh] rounded-t-[28px] border-t border-ink-line' :
          'bottom-24 right-4 z-50 h-[min(600px,calc(100dvh-8rem))] w-[min(390px,calc(100vw-2rem))] rounded-2xl border border-ink-line bg-ink-2/95 backdrop-blur-xl sm:right-6'
        )}>
        
        {phone && <span aria-hidden="true" className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-ink-line" />}
        <header className="flex shrink-0 items-center gap-3 border-b border-ink-line px-4 py-3.5">
          <AssistantAvatar online className="h-10 w-10" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-[15.5px] font-semibold text-cloud">Ink AI Assistant</p>
            <p className="flex items-center gap-1.5 text-[12.5px] text-mist">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
              Online · Demo with scripted replies
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant"
            className="flex h-11 w-11 items-center justify-center rounded-full text-mist transition-colors duration-200 ease-out hover:bg-white/5 hover:text-cloud">
            
            <XIcon className="h-[18px] w-[18px]" />
          </button>
        </header>

        {/* min-h-0 lets this area shrink and scroll; without it long chats push the input out of the panel. */}
        <div
          ref={scroller}
          className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5"
          aria-live="polite">
          
          {messages.map((message) =>
          <div
            key={message.id}
            className={cn('flex flex-col', message.from === 'visitor' ? 'items-end' : 'items-start')}>
            
              <p
              className={cn(
                'max-w-[85%] whitespace-pre-line break-words rounded-2xl px-4 py-2.5 text-[14.5px] leading-relaxed',
                message.from === 'visitor' ?
                'rounded-tr-md bg-electric text-umber' :
                'rounded-tl-md border border-ink-line bg-ink-card text-cloud'
              )}>
              
                {message.text}
              </p>
              {message.links &&
            <div className="mt-2 flex max-w-[85%] flex-wrap gap-1.5">
                  {message.links.map((link) =>
              <Link
                key={link.to}
                to={link.to}
                onClick={onClose}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-electric/40 px-3 py-1.5 text-[13px] font-medium text-cloud transition-colors duration-200 ease-out hover:border-cyan hover:text-cyan">
                
                      {link.label}
                      <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
              )}
                </div>
            }
            </div>
          )}

          {typing &&
          <div
            className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-md border border-ink-line bg-ink-card px-4 py-3.5"
            aria-label="Assistant is typing">
            
              {[0, 1, 2].map((dot) =>
            <motion.span
              key={dot}
              className="h-1.5 w-1.5 rounded-full bg-mist"
              animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: dot * 0.15, ease: 'linear' }} />

            )}
            </div>
          }

          {!typing && suggestions.length > 0 &&
          <div className="flex flex-wrap gap-2 pt-1">
              {suggestions.map((suggestion) =>
            <button
              key={suggestion}
              type="button"
              onClick={() => ask(suggestion)}
              className="min-h-[40px] rounded-full border border-ink-line bg-ink px-3.5 py-2 text-left text-[13px] text-cloud transition-colors duration-200 ease-out hover:border-electric/60 hover:bg-electric/10">
              
                  {suggestion}
                </button>
            )}
            </div>
          }
        </div>

        <form
          onSubmit={submit}
          className={cn('shrink-0 border-t border-ink-line p-3', phone && viewport.bottom < 1 && 'pb-[calc(0.75rem+env(safe-area-inset-bottom))]')}>
          
          <div className="flex items-center gap-2">
            <label htmlFor="assistant-input" className="sr-only">
              Message the assistant
            </label>
            <input
              ref={input}
              id="assistant-input"
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about services, pricing, AI…"
              autoComplete="off"
              autoCorrect="on"
              enterKeyHint="send"
              maxLength={300}
              className="h-11 min-w-0 flex-1 rounded-full border border-ink-line bg-ink px-4 text-[16px] text-cloud placeholder:text-mist/60 focus:border-electric focus:outline-none focus:ring-4 focus:ring-electric/20 md:text-[14.5px]" />
            
            <button
              type="submit"
              aria-label="Send message"
              disabled={!draft.trim() || typing}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-umber transition-[filter,transform,opacity] duration-150 ease-out hover:brightness-110 active:scale-95 disabled:opacity-40">
              
              <SendIcon className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 px-1 text-center text-[11.5px] text-mist">
            Illustrative demo — not a live AI. Our team answers everything else.
          </p>
        </form>
      </motion.div>
    </>);

}