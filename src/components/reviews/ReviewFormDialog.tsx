import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangleIcon, CheckCircle2Icon, ChevronDownIcon, Loader2Icon, SendIcon, XIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Field, controlClass } from '../ui/Field';
import { StarRatingInput } from './StarRatingInput';
import { ReviewCard } from './ReviewCard';
import { REVIEW_MAX, useReviewForm } from '../../hooks/useReviewForm';
import type { ReviewValues } from '../../hooks/useReviewForm';
import { reviewCategories } from '../../data/reviews';
import { useIsPhone } from '../../hooks/useMediaQuery';
import { sheetStyle, useVisualViewport } from '../../hooks/useVisualViewport';
import { cn } from '../../utils/cn';

interface ReviewFormDialogProps {
  open: boolean;
  onClose: () => void;
}

/** "Write a review" — a centred dialog on larger screens, a keyboard-aware bottom sheet on phones. */
export function ReviewFormDialog({ open, onClose }: ReviewFormDialogProps) {
  const phone = useIsPhone();
  const viewport = useVisualViewport();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open &&
      <>
          <motion.div
          key="review-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm" />
        
          <div
          key="review-frame"
          className={cn('pointer-events-none fixed inset-0 z-[71] flex', phone ? 'items-end' : 'items-center justify-center p-6')}>
          
            <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-dialog-title"
            initial={phone ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={phone ? { y: 0 } : { opacity: 1, scale: 1, y: 0 }}
            exit={phone ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: phone ? 0.28 : 0.22, ease: phone ? [0.32, 0.72, 0, 1] : [0.23, 1, 0.32, 1] }}
            style={phone ? { ...sheetStyle(viewport, 0.92), position: 'absolute', left: 0, right: 0 } : undefined}
            className={cn(
              'pointer-events-auto flex flex-col overflow-hidden border-ink-line bg-ink-2 shadow-panel',
              phone ? 'h-[92dvh] w-full rounded-t-[28px] border-t' : 'max-h-[min(860px,calc(100dvh-3rem))] w-full max-w-[620px] rounded-[24px] border'
            )}>
            
              <ReviewFormBody onClose={onClose} phone={phone} />
            </motion.div>
          </div>
        </>
      }
    </AnimatePresence>);

}

function ReviewFormBody({ onClose, phone }: {onClose: () => void;phone: boolean;}) {
  const form = useReviewForm();
  const { values, errors, status, setField } = form;
  const formRef = useRef<HTMLFormElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const firstInvalid = await form.submit();
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    }
  };

  const text = (key: keyof ReviewValues) => ({
    id: `review-${key}`,
    name: key,
    value: values[key] as string,
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `review-${key}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setField(key, event.target.value as never)
  });

  const submitting = status === 'submitting';
  const remaining = REVIEW_MAX - values.feedback.length;

  return (
    <>
      {phone && <span aria-hidden="true" className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-ink-line" />}
      <header className="flex shrink-0 items-start justify-between gap-4 border-b border-ink-line px-5 py-4 md:px-7 md:py-5">
        <div>
          <h2 id="review-dialog-title" className="font-display text-[22px] font-semibold text-cloud md:text-2xl">
            {status === 'success' ? 'Thank you!' : 'Write a review'}
          </h2>
          <p className="mt-1 text-[14px] text-mist">
            {status === 'success' ? 'Your review is now live.' : 'Tell others what it was like to work with us.'}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-line text-cloud transition-colors duration-200 ease-out hover:border-electric/60">
          
          <XIcon className="h-5 w-5" />
        </button>
      </header>

      {status === 'success' && form.published ?
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-7">
          <p className="flex items-center gap-2.5 text-[15px] text-cloud" role="status">
            <CheckCircle2Icon className="h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
            Here's how it appears in our reviews:
          </p>
          <div className="mt-5">
            <ReviewCard review={form.published} highlight />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={form.reset}>
              Write another
            </Button>
            <Button onClick={onClose}>Done</Button>
          </div>
        </div> :

      <form ref={formRef} onSubmit={onSubmit} noValidate className="flex min-h-0 flex-1 flex-col" aria-label="Review form">
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-6 md:px-7">
            {Object.keys(errors).length > 0 &&
          <p className="flex items-center gap-2.5 rounded-xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-4 py-3 text-[14px] text-cloud" role="alert">
                <AlertTriangleIcon className="h-4 w-4 shrink-0 text-[#FF8A8A]" aria-hidden="true" />
                Please complete the highlighted fields.
              </p>
          }
            {status === 'error' &&
          <p className="flex items-center gap-2.5 rounded-xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-4 py-3 text-[14px] text-cloud" role="alert">
                <AlertTriangleIcon className="h-4 w-4 shrink-0 text-[#FF8A8A]" aria-hidden="true" />
                We couldn't send your review — please check your connection and try again.
              </p>
          }

            <div>
              <StarRatingInput
              value={values.rating}
              onChange={(rating) => setField('rating', rating)}
              invalid={Boolean(errors.rating)}
              describedBy={errors.rating ? 'review-rating-error' : undefined} />
            
              {errors.rating &&
            <p id="review-rating-error" className="mt-1 text-sm text-[#FF8A8A]">
                  {errors.rating}
                </p>
            }
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Your name" htmlFor="review-clientName" required error={errors.clientName}>
                <input {...text('clientName')} autoComplete="name" placeholder="Full name" className={cn(controlClass(Boolean(errors.clientName)), 'h-12')} />
              </Field>
              <Field label="Your role" htmlFor="review-position">
                <input {...text('position')} autoComplete="organization-title" placeholder="e.g. Founder" className={cn(controlClass(), 'h-12')} />
              </Field>
              <Field label="Company / business" htmlFor="review-company" required error={errors.company}>
                <input {...text('company')} autoComplete="organization" placeholder="Business name" className={cn(controlClass(Boolean(errors.company)), 'h-12')} />
              </Field>
              <Field label="Email" htmlFor="review-email" error={errors.email} hint="Private — only so we can follow up.">
                <input {...text('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className={cn(controlClass(Boolean(errors.email)), 'h-12')} />
              </Field>
              <Field label="Phone / WhatsApp" htmlFor="review-phone" error={errors.phone} hint="Private — never published.">
                <input {...text('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXX-XXXXXX" className={cn(controlClass(Boolean(errors.phone)), 'h-12')} />
              </Field>
              <Field label="Service" htmlFor="review-category" required error={errors.category}>
                <div className="relative">
                  <select {...text('category')} className={cn(controlClass(Boolean(errors.category)), 'h-12 appearance-none pr-10', !values.category && 'text-mist/70')}>
                    <option value="">Select a service</option>
                    {reviewCategories.map((option) =>
                  <option key={option} value={option}>
                        {option}
                      </option>
                  )}
                  </select>
                  <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
                </div>
              </Field>
            </div>

            <Field label="Your review" htmlFor="review-feedback" required error={errors.feedback}>
              <textarea
              {...text('feedback')}
              rows={5}
              maxLength={REVIEW_MAX}
              placeholder="What did we work on together, and how did it go?"
              className={cn(controlClass(Boolean(errors.feedback)), 'resize-none py-3.5 leading-relaxed')} />
            
              <span className={cn('-mt-1 self-end text-[12.5px] tabular-nums', remaining < 60 ? 'text-cyan' : 'text-mist')}>
                {remaining} characters left
              </span>
            </Field>

            <div>
              <label className="flex cursor-pointer items-start gap-3 text-[14.5px] leading-relaxed text-cloud/90">
                <input
                type="checkbox"
                name="consent"
                checked={values.consent}
                onChange={(event) => setField('consent', event.target.checked)}
                aria-invalid={Boolean(errors.consent) || undefined}
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#F26A21]" />
              
                I confirm this review is about my own experience and INK IT Solution may publish it with my name and company.
              </label>
              {errors.consent && <p className="mt-2 text-sm text-[#FF8A8A]">{errors.consent}</p>}
            </div>
          </div>

          <div className={cn('shrink-0 border-t border-ink-line px-5 py-4 md:px-7', phone && 'pb-[calc(1rem+env(safe-area-inset-bottom))]')}>
            <Button type="submit" size="lg" disabled={submitting} className="w-full" trailingIcon={submitting ? undefined : <SendIcon className="h-4 w-4" />}>
              {submitting ?
            <>
                  <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Publishing…
                </> :

            'Publish Review'
            }
            </Button>
          </div>
        </form>
      }
    </>);

}