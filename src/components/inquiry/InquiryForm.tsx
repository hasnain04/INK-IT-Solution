import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangleIcon, ChevronDownIcon, Loader2Icon, SendIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Field, controlClass } from '../ui/Field';
import { OptionChips } from './OptionChips';
import { InquirySuccess } from './InquirySuccess';
import { useInquiryForm } from '../../hooks/useInquiryForm';
import type { InquiryValues } from '../../hooks/useInquiryForm';
import {
  budgetOptions,
  buildPlatforms,
  designDeliverables,
  marketingChannels,
  serviceOptions } from
'../../data/inquiry';
import { company } from '../../data/company';
import { cn } from '../../utils/cn';

interface InquiryFormProps {
  initialService?: string;
}

const MARKETING = ['Social Media Marketing', 'Meta Ads & Google Ads'];
const BUILD = ['Web Development', 'App Development'];
const DESIGN = ['UX/UI Design', 'Graphic Design'];

export function InquiryForm({ initialService = '' }: InquiryFormProps) {
  const form = useInquiryForm(serviceOptions.includes(initialService) ? initialService : '');
  const { values, errors, status, setField, toggleInList } = form;
  const formRef = useRef<HTMLFormElement>(null);

  if (status === 'success') return <InquirySuccess values={values} onReset={form.reset} />;

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const firstInvalid = await form.submit();
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    }
  };

  const text = (key: keyof InquiryValues) => ({
    id: `inquiry-${key}`,
    name: key,
    value: values[key] as string,
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `inquiry-${key}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setField(key, event.target.value as never)
  });

  const errorCount = Object.keys(errors).length;
  const submitting = status === 'submitting';

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Project inquiry">
      {errorCount > 0 &&
      <p className="flex items-center gap-2.5 rounded-xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-4 py-3 text-[14.5px] text-cloud" role="alert">
          <AlertTriangleIcon className="h-4 w-4 shrink-0 text-[#FF8A8A]" aria-hidden="true" />
          Please check the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`} below.
        </p>
      }
      {status === 'error' &&
      <p className="flex items-center gap-2.5 rounded-xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-4 py-3 text-[14.5px] text-cloud" role="alert">
          <AlertTriangleIcon className="h-4 w-4 shrink-0 text-[#FF8A8A]" aria-hidden="true" />
          We couldn't send your inquiry — please try again, or reach us on WhatsApp ({company.whatsappDisplay}) or at {company.email}.
        </p>
      }

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full Name" htmlFor="inquiry-fullName" required error={errors.fullName}>
          <input {...text('fullName')} autoComplete="name" placeholder="Your full name" className={cn(controlClass(Boolean(errors.fullName)), 'h-12')} />
        </Field>
        <Field label="Company Name" htmlFor="inquiry-company">
          <input {...text('company')} autoComplete="organization" placeholder="Business or company" className={cn(controlClass(), 'h-12')} />
        </Field>
        <Field label="Email Address" htmlFor="inquiry-email" required error={errors.email}>
          <input {...text('email')} type="email" autoComplete="email" placeholder="you@company.com" className={cn(controlClass(Boolean(errors.email)), 'h-12')} />
        </Field>
        <Field label="Phone / WhatsApp" htmlFor="inquiry-phone" error={errors.phone}>
          <input {...text('phone')} type="tel" autoComplete="tel" placeholder="+1 555 000 0000" className={cn(controlClass(Boolean(errors.phone)), 'h-12')} />
        </Field>
        <Field label="Interested Service" htmlFor="inquiry-service" required error={errors.service}>
          <div className="relative">
            <select {...text('service')} className={cn(controlClass(Boolean(errors.service)), 'h-12 appearance-none pr-10', !values.service && 'text-mist/70')}>
              <option value="">Select a service</option>
              {serviceOptions.map((option) =>
              <option key={option} value={option}>
                  {option}
                </option>
              )}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
          </div>
        </Field>
        <Field label="Estimated Budget" htmlFor="inquiry-budget">
          <div className="relative">
            <select {...text('budget')} className={cn(controlClass(), 'h-12 appearance-none pr-10', !values.budget && 'text-mist/70')}>
              <option value="">Select a range</option>
              {budgetOptions.map((option) =>
              <option key={option} value={option}>
                  {option}
                </option>
              )}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
          </div>
        </Field>
      </div>

      {/* Conditional questions — only relevant to the chosen service. */}
      <AnimatePresence initial={false} mode="wait">
        {(MARKETING.includes(values.service) ||
        DESIGN.includes(values.service) ||
        BUILD.includes(values.service) ||
        values.service === 'SEO' ||
        values.service === 'AI Solutions') &&
        <motion.div
          key={values.service}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden">
          
            <div className="rounded-xl border border-dashed border-ink-line p-5">
              {MARKETING.includes(values.service) &&
            <OptionChips
              legend="Which channels should we focus on?"
              options={marketingChannels}
              selected={values.channels}
              onToggle={(option) => toggleInList('channels', option)} />

            }
              {DESIGN.includes(values.service) &&
            <OptionChips
              legend="What do you need designed?"
              options={designDeliverables}
              selected={values.designNeeds}
              onToggle={(option) => toggleInList('designNeeds', option)} />

            }
              {BUILD.includes(values.service) &&
            <Field label="Which platform?" htmlFor="inquiry-platform">
                  <div className="relative">
                    <select {...text('platform')} className={cn(controlClass(), 'h-12 appearance-none pr-10')}>
                      <option value="">Not sure yet</option>
                      {buildPlatforms.map((option) =>
                  <option key={option} value={option}>
                          {option}
                        </option>
                  )}
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
                  </div>
                </Field>
            }
              {values.service === 'SEO' &&
            <Field label="Current website URL" htmlFor="inquiry-website">
                  <input {...text('website')} type="url" placeholder="https://yourwebsite.com" className={cn(controlClass(), 'h-12')} />
                </Field>
            }
              {values.service === 'AI Solutions' &&
            <Field label="What would you like AI to help with?" htmlFor="inquiry-aiGoal">
                  <input {...text('aiGoal')} placeholder="e.g. answering customer questions, automating reports" className={cn(controlClass(), 'h-12')} />
                </Field>
            }
            </div>
          </motion.div>
        }
      </AnimatePresence>

      <Field
        label="Project Description"
        htmlFor="inquiry-details"
        required
        error={errors.details}
        hint="Goals, timeline, and anything we should know.">
        
        <textarea {...text('details')} rows={5} placeholder="Tell us about your project…" className={cn(controlClass(Boolean(errors.details)), 'resize-y py-3.5 leading-relaxed')} />
      </Field>

      <div className="flex flex-col gap-4 border-t border-ink-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-mist">Demo form — submissions are simulated until the inquiry system is connected.</p>
        <Button type="submit" size="lg" disabled={submitting} trailingIcon={submitting ? undefined : <SendIcon className="h-4 w-4" />}>
          {submitting ?
          <>
              <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </> :

          'Send Project Inquiry'
          }
        </Button>
      </div>
    </form>);

}