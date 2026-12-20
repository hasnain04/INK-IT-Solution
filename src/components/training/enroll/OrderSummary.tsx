import React from 'react';
import { MIN_ENROLLMENT_PAYMENT, formatBdt } from '../../../data/training';
import type { Enrollment } from '../../../hooks/useEnrollment';

interface OrderSummaryProps {
  enrollment: Enrollment;
}

export function OrderSummary({ enrollment }: OrderSummaryProps) {
  const { summary, reference, step } = enrollment;
  const { course, pack, total, paid, balance } = summary;
  const showPayment = step === 'payment' && paid > 0;

  return (
    <div className="rounded-[22px] border border-ink-line bg-ink-2 p-5 md:p-6">
      <h2 className="font-display text-lg font-semibold text-cloud">Enrollment summary</h2>
      <dl className="mt-4 space-y-3 text-[14.5px]">
        <div className="flex justify-between gap-4">
          <dt className="text-mist">Course</dt>
          <dd className="text-right font-medium text-cloud">{course?.title ?? '—'}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-mist">Package</dt>
          <dd className="text-right font-medium text-cloud">{pack ? `${pack.name} · ${pack.duration}` : '—'}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-mist">Reference</dt>
          <dd className="text-right font-medium tabular-nums text-cloud">{reference}</dd>
        </div>
      </dl>
      <dl className="mt-5 space-y-3 border-t border-ink-line pt-5 text-[14.5px]">
        <div className="flex justify-between gap-4">
          <dt className="text-mist">Course fee</dt>
          <dd className="font-medium tabular-nums text-cloud">{total ? formatBdt(total) : '—'}</dd>
        </div>
        {showPayment ?
        <>
            <div className="flex justify-between gap-4">
              <dt className="text-mist">Paying now</dt>
              <dd className="font-medium tabular-nums text-cyan">{formatBdt(paid)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-mist">Balance later</dt>
              <dd className="font-medium tabular-nums text-cloud">{formatBdt(balance)}</dd>
            </div>
          </> :

        <div className="flex justify-between gap-4">
            <dt className="text-mist">Due to enroll</dt>
            <dd className="font-medium tabular-nums text-cyan">from {formatBdt(MIN_ENROLLMENT_PAYMENT)}</dd>
          </div>
        }
      </dl>
    </div>);

}