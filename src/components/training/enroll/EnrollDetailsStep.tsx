import React from 'react';
import { Field, controlClass } from '../../ui/Field';
import type { Enrollment, EnrollmentValues } from '../../../hooks/useEnrollment';
import { cn } from '../../../utils/cn';

interface StepProps {
  enrollment: Enrollment;
}

export function EnrollDetailsStep({ enrollment }: StepProps) {
  const { values, errors, setField } = enrollment;

  const text = (key: keyof EnrollmentValues) => ({
    id: `enroll-${key}`,
    name: key,
    value: values[key] as string,
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `enroll-${key}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setField(key, event.target.value as never)
  });

  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-cloud">3. Your details</h2>
      <p className="mt-1 text-[14.5px] text-mist">We'll use these to confirm your seat and share your class schedule.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Field label="Full Name" htmlFor="enroll-fullName" required error={errors.fullName} className="md:col-span-2">
          <input {...text('fullName')} autoComplete="name" placeholder="As it should appear on your certificate" className={cn(controlClass(Boolean(errors.fullName)), 'h-12')} />
        </Field>
        <Field label="Mobile / WhatsApp" htmlFor="enroll-phone" required error={errors.phone}>
          <input {...text('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" className={cn(controlClass(Boolean(errors.phone)), 'h-12')} />
        </Field>
        <Field label="Email Address" htmlFor="enroll-email" error={errors.email}>
          <input {...text('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className={cn(controlClass(Boolean(errors.email)), 'h-12')} />
        </Field>
        <Field label="Address / City" htmlFor="enroll-address" className="md:col-span-2">
          <input {...text('address')} autoComplete="address-level2" placeholder="e.g. Mirpur, Dhaka" className={cn(controlClass(), 'h-12')} />
        </Field>
      </div>
    </div>);

}