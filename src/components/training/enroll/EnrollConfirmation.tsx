import React from 'react';
import { CheckCircle2Icon, ClockIcon, PrinterIcon } from 'lucide-react';
import { Button } from '../../ui/Button';
import { formatBdPhone, formatBdt } from '../../../data/training';
import { normaliseBdMobile } from '../../../hooks/useEnrollment';
import type { Enrollment } from '../../../hooks/useEnrollment';

interface EnrollConfirmationProps {
  enrollment: Enrollment;
}

export function EnrollConfirmation({ enrollment }: EnrollConfirmationProps) {
  const { values, summary, reference, submittedAt } = enrollment;
  const { course, pack, method, total, paid, balance } = summary;
  const firstName = values.fullName.trim().split(' ')[0];

  const rows = [
  { label: 'Enrollment reference', value: reference },
  { label: 'Student', value: values.fullName.trim() },
  { label: 'Mobile', value: normaliseBdMobile(values.phone) },
  { label: 'Course', value: course?.title ?? '' },
  { label: 'Package', value: pack ? `${pack.name} · ${pack.duration}` : '' },
  { label: 'Course fee', value: formatBdt(total) },
  { label: 'Paid', value: `${formatBdt(paid)} via ${method?.name ?? ''}` },
  { label: 'Paid to', value: method ? formatBdPhone(method.number) : '' },
  { label: 'Transaction ID', value: values.trxId.trim().toUpperCase() },
  { label: 'Balance due', value: formatBdt(balance) },
  {
    label: 'Submitted',
    value: new Date(submittedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
  }];


  return (
    <div role="status">
      <div className="text-center">
        <CheckCircle2Icon className="mx-auto h-14 w-14 text-cyan" aria-hidden="true" />
        <h2 className="mt-5 font-display text-[28px] font-semibold leading-tight text-cloud md:text-4xl">Enrollment received, {firstName}!</h2>
        <p className="mx-auto mt-3 max-w-lg leading-relaxed text-mist">
          Your seat in <span className="text-cloud">{course?.title}</span> is reserved. We'll verify your {method?.name} payment and contact you on{' '}
          <span className="text-cloud">{normaliseBdMobile(values.phone)}</span> to confirm your class schedule.
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/10 px-4 py-2 text-[13.5px] text-cloud">
          <ClockIcon className="h-4 w-4 text-cyan" aria-hidden="true" />
          Status: payment verification pending · usually within 24 hours
        </p>
      </div>

      <dl className="mx-auto mt-10 max-w-xl divide-y divide-ink-line overflow-hidden rounded-2xl border border-ink-line bg-ink">
        {rows.map((row) =>
        <div key={row.label} className="flex justify-between gap-4 px-5 py-3.5 text-[14.5px]">
            <dt className="text-mist">{row.label}</dt>
            <dd className="text-right font-medium tabular-nums text-cloud">{row.value}</dd>
          </div>
        )}
      </dl>

      <p className="mx-auto mt-5 max-w-xl text-center text-[13.5px] leading-relaxed text-mist">
        Please keep your reference and Transaction ID. {balance > 0 ? `The remaining ${formatBdt(balance)} can be paid in instalments before the course ends.` : 'Your course fee is fully paid.'}
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row print:hidden">
        <Button variant="secondary" onClick={() => window.print()} trailingIcon={<PrinterIcon className="h-4 w-4" />}>
          Print / Save
        </Button>
        <Button to="/training">Back to Courses</Button>
      </div>
    </div>);

}