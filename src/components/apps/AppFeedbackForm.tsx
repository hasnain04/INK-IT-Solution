import React, { useRef } from 'react';
import { AlertTriangleIcon, CheckCircle2Icon, ChevronDownIcon, Loader2Icon, SendIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Field, controlClass } from '../ui/Field';
import { StarRatingInput } from '../reviews/StarRatingInput';
import { useAppFeedback } from '../../hooks/useAppFeedback';
import type { AppFeedbackValues } from '../../hooks/useAppFeedback';
import { apps } from '../../data/apps';
import { cn } from '../../utils/cn';

interface AppFeedbackFormProps {
  initialApp: string;
}

export function AppFeedbackForm({ initialApp }: AppFeedbackFormProps) {
  const form = useAppFeedback(initialApp);
  const { values, errors, status, setField } = form;
  const formRef = useRef<HTMLFormElement>(null);
  const app = apps.find((item) => item.slug === values.app);

  if (status === 'success') {
    return (
      <div className="py-8 text-center" role="status">
        <CheckCircle2Icon className="mx-auto h-12 w-12 text-cyan" aria-hidden="true" />
        <h3 className="mt-5 font-display text-2xl font-semibold text-cloud">Thank you for testing {app?.name}!</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-mist">
          Your feedback has been sent to our team. It goes straight into the next version of the app.
        </p>
        <Button variant="secondary" className="mt-8" onClick={form.reset}>
          Send more feedback
        </Button>
      </div>);

  }

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const firstInvalid = await form.submit();
    if (firstInvalid) formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
  };

  const text = (key: keyof AppFeedbackValues) => ({
    id: `feedback-${key}`,
    name: key,
    value: values[key] as string,
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `feedback-${key}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setField(key, event.target.value as never)
  });

  const submitting = status === 'submitting';

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-label="App feedback">
      {status === 'error' &&
      <p className="flex items-center gap-2.5 rounded-xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-4 py-3 text-[14.5px] text-cloud" role="alert">
          <AlertTriangleIcon className="h-4 w-4 shrink-0 text-[#FF8A8A]" aria-hidden="true" />
          We couldn't send your feedback — please check your connection and try again.
        </p>
      }

      {apps.length > 1 &&
      <Field label="App" htmlFor="feedback-app" required error={errors.app}>
          <div className="relative">
            <select {...text('app')} className={cn(controlClass(Boolean(errors.app)), 'h-12 appearance-none pr-10')}>
              {apps.map((item) =>
            <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
            )}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
          </div>
        </Field>
      }

      <div>
        <StarRatingInput
          value={values.rating}
          onChange={(rating) => setField('rating', rating)}
          invalid={Boolean(errors.rating)}
          describedBy={errors.rating ? 'feedback-rating-error' : undefined} />
        
        {errors.rating &&
        <p id="feedback-rating-error" className="mt-1 text-sm text-[#FF8A8A]">
            {errors.rating}
          </p>
        }
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Your name" htmlFor="feedback-name" required error={errors.name}>
          <input {...text('name')} autoComplete="name" placeholder="Full name" className={cn(controlClass(Boolean(errors.name)), 'h-12')} />
        </Field>
        <Field label="Email" htmlFor="feedback-email" error={errors.email} hint="So we can follow up on your feedback.">
          <input {...text('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className={cn(controlClass(Boolean(errors.email)), 'h-12')} />
        </Field>
      </div>

      <Field label="Phone model & Android version" htmlFor="feedback-device" hint="Helps us reproduce any issues, e.g. Samsung A15 · Android 14.">
        <input {...text('device')} placeholder="e.g. Xiaomi Redmi Note 13 · Android 14" className={cn(controlClass(), 'h-12')} />
      </Field>

      <Field label="How was your experience?" htmlFor="feedback-liked" required error={errors.liked}>
        <textarea {...text('liked')} rows={4} maxLength={1500} placeholder="What did you like? How easy was it to use?" className={cn(controlClass(Boolean(errors.liked)), 'resize-y py-3.5 leading-relaxed')} />
      </Field>

      <Field label="Bugs or suggestions" htmlFor="feedback-issues">
        <textarea {...text('issues')} rows={3} maxLength={1500} placeholder="Anything that broke, felt confusing, or that you'd like added." className={cn(controlClass(), 'resize-y py-3.5 leading-relaxed')} />
      </Field>

      <div className="flex justify-end border-t border-ink-line pt-6">
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto" trailingIcon={submitting ? undefined : <SendIcon className="h-4 w-4" />}>
          {submitting ?
          <>
              <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </> :

          'Send Feedback'
          }
        </Button>
      </div>
    </form>);

}