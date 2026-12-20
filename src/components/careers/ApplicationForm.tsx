import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangleIcon, CheckCircle2Icon, ChevronDownIcon, FileTextIcon, Loader2Icon, PaperclipIcon, SendIcon, XIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Field, controlClass } from '../ui/Field';
import { RESUME_MAX_MB, useApplicationForm } from '../../hooks/useApplicationForm';
import type { ApplicationValues } from '../../hooks/useApplicationForm';
import { experienceOptions, positions } from '../../data/careers';
import { company } from '../../data/company';
import { cn } from '../../utils/cn';

interface ApplicationFormProps {
  initialPosition: string;
}

export function ApplicationForm({ initialPosition }: ApplicationFormProps) {
  const form = useApplicationForm(initialPosition);
  const { values, errors, status, setField } = form;
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const role = positions.find((item) => item.slug === values.position);

  if (status === 'success') {
    return (
      <div className="py-6 text-center" role="status">
        <CheckCircle2Icon className="mx-auto h-12 w-12 text-cyan" aria-hidden="true" />
        <h3 className="mt-5 font-display text-2xl font-semibold text-cloud md:text-3xl">Application received.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-mist">
          Thank you, {values.fullName.split(' ')[0]}. Your application for <span className="text-cloud">{role?.title}</span>{' '}
          is in. We review every application and will reply to <span className="text-cloud">{values.email}</span> within 7
          working days.
        </p>
        <p className="mt-5 inline-flex rounded-full border border-ink-line px-4 py-2 text-[13.5px] text-mist">
          Reference <span className="ml-1.5 font-medium tabular-nums text-cloud">{form.reference}</span>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/careers" variant="secondary">
            See other positions
          </Button>
          <Button to="/team">Meet the team</Button>
        </div>
      </div>);

  }

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const firstInvalid = await form.submit();
    if (firstInvalid) {
      const target =
      firstInvalid === 'resume' ?
      fileRef.current :
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      target?.focus();
    }
  };

  const text = (key: keyof ApplicationValues) => ({
    id: `apply-${key}`,
    name: key,
    value: values[key] as string,
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `apply-${key}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setField(key, event.target.value as never)
  });

  const errorCount = Object.keys(errors).length;
  const submitting = status === 'submitting';
  const sizeLabel = values.resume ? `${(values.resume.size / 1024 / 1024).toFixed(1)} MB` : '';

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Job application">
      {errorCount > 0 &&
      <p className="flex items-center gap-2.5 rounded-xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-4 py-3 text-[14.5px] text-cloud" role="alert">
          <AlertTriangleIcon className="h-4 w-4 shrink-0 text-[#FF8A8A]" aria-hidden="true" />
          Please check the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`} below.
        </p>
      }
      {status === 'error' &&
      <p className="flex items-center gap-2.5 rounded-xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-4 py-3 text-[14.5px] text-cloud" role="alert">
          <AlertTriangleIcon className="h-4 w-4 shrink-0 text-[#FF8A8A]" aria-hidden="true" />
          {form.errorMessage || "We couldn't send your application — please check your connection and try again."}
        </p>
      }

      <Field label="Position" htmlFor="apply-position" required error={errors.position}>
        <div className="relative">
          <select {...text('position')} className={cn(controlClass(Boolean(errors.position)), 'h-12 appearance-none pr-10')}>
            <option value="">Select a position</option>
            {positions.map((item) =>
            <option key={item.slug} value={item.slug}>
                {item.general ? item.title : `${item.title} · ${item.type}`}
              </option>
            )}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
        </div>
      </Field>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full Name" htmlFor="apply-fullName" required error={errors.fullName}>
          <input {...text('fullName')} autoComplete="name" placeholder="Your full name" className={cn(controlClass(Boolean(errors.fullName)), 'h-12')} />
        </Field>
        <Field label="Email Address" htmlFor="apply-email" required error={errors.email}>
          <input {...text('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className={cn(controlClass(Boolean(errors.email)), 'h-12')} />
        </Field>
        <Field label="Phone / WhatsApp" htmlFor="apply-phone" required error={errors.phone}>
          <input {...text('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+880 1XXX-XXXXXX" className={cn(controlClass(Boolean(errors.phone)), 'h-12')} />
        </Field>
        <Field label="Experience" htmlFor="apply-experience" required error={errors.experience}>
          <div className="relative">
            <select {...text('experience')} className={cn(controlClass(Boolean(errors.experience)), 'h-12 appearance-none pr-10', !values.experience && 'text-mist/70')}>
              <option value="">Select your experience</option>
              {experienceOptions.map((option) =>
              <option key={option} value={option}>
                  {option}
                </option>
              )}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
          </div>
        </Field>
      </div>

      {/* Field only shows "(optional)" when the role doesn't need a portfolio. */}
      <Field
        label="Portfolio, GitHub, or Behance link"
        htmlFor="apply-portfolio"
        required={Boolean(role?.portfolioRequired)}
        error={errors.portfolio}>
        
        <input {...text('portfolio')} type="url" inputMode="url" autoComplete="url" placeholder="https://" className={cn(controlClass(Boolean(errors.portfolio)), 'h-12')} />
      </Field>

      <Field label="CV / Resume" htmlFor="apply-resume" required error={errors.resume} hint={`PDF or Word, up to ${RESUME_MAX_MB} MB.`}>
        <input
          ref={fileRef}
          id="apply-resume"
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="sr-only"
          aria-invalid={Boolean(errors.resume) || undefined}
          aria-describedby={errors.resume ? 'apply-resume-error' : undefined}
          onChange={(event) => setField('resume', event.target.files?.[0] ?? null)} />
        
        {values.resume ?
        <div className={cn('flex items-center gap-3 rounded-xl border bg-ink px-4 py-3', errors.resume ? 'border-[#FF8A8A]/70' : 'border-ink-line')}>
            <FileTextIcon className="h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] text-cloud">{values.resume.name}</span>
              <span className="block text-[12.5px] text-mist">{sizeLabel}</span>
            </span>
            <button
            type="button"
            onClick={() => {
              setField('resume', null);
              if (fileRef.current) fileRef.current.value = '';
            }}
            aria-label="Remove file"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-mist transition-colors duration-200 ease-out hover:bg-white/5 hover:text-cloud">
            
              <XIcon className="h-4 w-4" />
            </button>
          </div> :

        <label
          htmlFor="apply-resume"
          className={cn(
            'flex min-h-[56px] cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-dashed bg-ink px-4 py-4 text-[15px] text-cloud transition-colors duration-200 ease-out hover:border-electric/60',
            errors.resume ? 'border-[#FF8A8A]/70' : 'border-ink-line'
          )}>
          
            <PaperclipIcon className="h-4 w-4 text-cyan" aria-hidden="true" />
            Attach your CV
          </label>
        }
      </Field>

      <Field
        label="Why you'd be a great fit"
        htmlFor="apply-coverNote"
        required
        error={errors.coverNote}
        hint={role?.general ? 'Tell us the kind of role you are looking for and what you do best.' : 'A few lines about you, your work, and why this role.'}>
        
        <textarea {...text('coverNote')} rows={5} maxLength={1500} placeholder="Introduce yourself…" className={cn(controlClass(Boolean(errors.coverNote)), 'resize-y py-3.5 leading-relaxed')} />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[14.5px] leading-relaxed text-cloud/90">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(event) => setField('consent', event.target.checked)}
            aria-invalid={Boolean(errors.consent) || undefined}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-ink-line bg-ink accent-[#F26A21]" />
          
          <span>
            I agree that INK IT Solution may store my details to review this application, as described in the{' '}
            <Link to="/privacy" className="text-cyan underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent &&
        <p className="mt-2 text-sm text-[#FF8A8A]" role="alert">
            {errors.consent}
          </p>
        }
      </div>

      <div className="flex flex-col gap-4 border-t border-ink-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-mist">Your application and CV are sent directly to our hiring team at {company.email}.</p>
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto" trailingIcon={submitting ? undefined : <SendIcon className="h-4 w-4" />}>
          {submitting ?
          <>
              <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </> :

          'Submit Application'
          }
        </Button>
      </div>
    </form>);

}