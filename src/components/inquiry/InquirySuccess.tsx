import React from 'react';
import { motion } from 'framer-motion';
import { CheckIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import type { InquiryValues } from '../../hooks/useInquiryForm';

interface InquirySuccessProps {
  values: InquiryValues;
  onReset: () => void;
}

const nextSteps = [
'We review your inquiry and requirements.',
'A team member replies within one business day.',
'We schedule a free consultation to plan your project.'];


export function InquirySuccess({ values, onReset }: InquirySuccessProps) {
  const firstName = values.fullName.trim().split(' ')[0];
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      role="status"
      className="rounded-2xl border border-ink-line bg-ink-card/70 p-8 md:p-10">
      
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan/15 text-cyan">
        <CheckIcon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.02em] text-cloud">
        Thank you, {firstName}. Your inquiry is in.
      </h2>
      <p className="mt-3 max-w-lg leading-relaxed text-mist">
        We've received your request for <span className="text-cloud">{values.service}</span>
        {values.budget &&
        <>
            {' '}
            with an estimated budget of <span className="text-cloud">{values.budget}</span>
          </>
        }
        . A confirmation will be sent to <span className="text-cloud">{values.email}</span>.
      </p>

      <ol className="mt-8 space-y-4 border-t border-ink-line pt-8">
        {nextSteps.map((step, index) =>
        <li key={step} className="flex gap-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-line font-display text-[13px] text-cyan">
              {index + 1}
            </span>
            <span className="pt-0.5 text-cloud/90">{step}</span>
          </li>
        )}
      </ol>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button onClick={onReset}>Send another inquiry</Button>
        <Button to="/work" variant="secondary">
          Explore our work
        </Button>
      </div>
      <p className="mt-6 text-[12.5px] text-mist">
        Demo note: submissions are simulated in this preview — no data has been sent.
      </p>
    </motion.div>);

}