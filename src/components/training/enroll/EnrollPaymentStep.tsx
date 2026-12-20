import React, { useState } from 'react';
import { AlertTriangleIcon, CheckIcon, CopyIcon, InfoIcon, ShieldCheckIcon } from 'lucide-react';
import { Field, controlClass } from '../../ui/Field';
import { PaymentLogo } from '../PaymentLogo';
import { MIN_ENROLLMENT_PAYMENT, formatBdPhone, formatBdt, paymentMethods } from '../../../data/training';
import type { Enrollment, EnrollmentValues } from '../../../hooks/useEnrollment';
import { cn } from '../../../utils/cn';

interface StepProps {
  enrollment: Enrollment;
}

function CopyButton({ value, label }: {value: string;label: string;}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-ink-line px-3.5 text-[13px] text-cloud transition-colors duration-200 ease-out hover:border-electric/60">
      
      {copied ? <CheckIcon className="h-3.5 w-3.5 text-cyan" aria-hidden="true" /> : <CopyIcon className="h-3.5 w-3.5" aria-hidden="true" />}
      {copied ? 'Copied' : 'Copy'}
    </button>);

}

/** A real 11-digit Bangladeshi mobile number (not the 01XXXXXXXXX placeholder). */
const isNumberConfigured = (number: string) => /^01[3-9]\d{8}$/.test(number.replace(/\D/g, ''));

export function EnrollPaymentStep({ enrollment }: StepProps) {
  const { values, errors, setField, summary, reference, directPay, gatewayError } = enrollment;
  const method = summary.method;
  const total = summary.total;
  const quickAmounts = Array.from(new Set([MIN_ENROLLMENT_PAYMENT, Math.round(total / 2 / 100) * 100, total])).filter(
    (amount) => amount >= MIN_ENROLLMENT_PAYMENT && amount <= total
  );

  const text = (key: keyof EnrollmentValues) => ({
    id: `enroll-${key}`,
    name: key,
    value: values[key] as string,
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `enroll-${key}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => setField(key, event.target.value as never)
  });

  return (
    <div className="space-y-8">
      <fieldset aria-describedby={errors.method ? 'enroll-method-error' : undefined}>
        <legend className="font-display text-xl font-semibold text-cloud">4. Pay with bKash or Nagad</legend>
        <p className="mt-1 text-[14.5px] text-mist">
          A minimum of {formatBdt(MIN_ENROLLMENT_PAYMENT)} confirms your seat. You can pay more — up to the full fee.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {paymentMethods.map((item) => {
            const active = values.method === item.id;
            return (
              <label
                key={item.id}
                className={cn(
                  'flex min-h-[64px] min-w-0 cursor-pointer items-center gap-2.5 rounded-2xl border p-3 sm:gap-3 sm:p-4 transition-[border-color,background-color] duration-200 ease-out has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-electric',
                  active ? 'border-electric bg-electric/[0.08]' : errors.method ? 'border-[#FF8A8A]/60' : 'border-ink-line bg-ink hover:border-electric/40'
                )}>
                
                <input type="radio" name="method" value={item.id} checked={active} onChange={() => setField('method', item.id)} className="sr-only" />
                <PaymentLogo src={item.logo} name={item.name} />
                <span className="min-w-0 truncate font-medium text-cloud">{item.name}</span>
                {active && <CheckIcon className="ml-auto h-4 w-4 text-cyan" aria-hidden="true" />}
              </label>);

          })}
        </div>
        {errors.method &&
        <p id="enroll-method-error" className="mt-2 text-sm text-[#FF8A8A]" role="alert">
            {errors.method}
          </p>
        }
      </fieldset>

      {directPay && method &&
      <div className="rounded-2xl border border-ink-line bg-ink p-5 md:p-6">
          <div className="flex items-center gap-3">
            <PaymentLogo src={method.logo} name={method.name} />
            <p className="font-medium text-cloud">Secure {method.name} checkout</p>
          </div>
          <ol className="mt-5 space-y-2.5">
            {[
          `You'll be taken to the official ${method.name} payment page.`,
          `Enter your ${method.name} number, the verification code (OTP), and your PIN there.`,
          'You come straight back here, and your enrollment is confirmed once the payment is verified.'].
          map((stepText, index) =>
          <li key={stepText} className="flex gap-3 text-[14.5px] leading-relaxed text-cloud/90">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-electric/15 text-[12px] font-semibold text-cyan">
                  {index + 1}
                </span>
                {stepText}
              </li>
          )}
          </ol>
          <p className="mt-5 flex gap-2.5 border-t border-ink-line pt-4 text-[13.5px] leading-relaxed text-mist">
            <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
            INK IT Solution never asks for your PIN or OTP. Enter them only on the official {method.name} page.
          </p>
        </div>
      }

      {!directPay && method &&
      <div className="rounded-2xl border border-ink-line bg-ink p-5 md:p-6">
          <div className="flex items-center gap-3">
            <PaymentLogo src={method.logo} name={method.name} />
            <p className="text-[13px] text-mist">Send money to this {method.name} number ({method.accountType})</p>
          </div>
          {!isNumberConfigured(method.number) &&
        <p className="mt-3 flex gap-2 rounded-xl border border-[#FFB547]/40 bg-[#FFB547]/10 px-3.5 py-2.5 text-[13px] leading-relaxed text-cloud" role="note">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB547]" aria-hidden="true" />
              Our {method.name} payment number is being set up. Please contact us before sending money.
            </p>
        }
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-electric/30 bg-electric/[0.06] px-4 py-3">
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-cyan">Official INK IT Solution number</p>
              <p
              className="mt-0.5 font-display text-[clamp(1.4rem,6vw,1.75rem)] font-semibold tabular-nums tracking-wide text-cloud"
              aria-label={`${method.name} number ${method.number.split('').join(' ')}`}>
              
                {formatBdPhone(method.number)}
              </p>
            </div>
            <CopyButton value={method.number} label={`${method.name} number`} />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink-line pt-4">
            <p className="text-[14px] text-mist">
              Reference: <span className="font-medium tabular-nums text-cloud">{reference}</span>
            </p>
            <CopyButton value={reference} label="enrollment reference" />
          </div>
          <ol className="mt-5 space-y-2.5">
            {method.steps.map((stepText, index) =>
          <li key={stepText} className="flex gap-3 text-[14.5px] leading-relaxed text-cloud/90">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-electric/15 text-[12px] font-semibold text-cyan">
                  {index + 1}
                </span>
                {stepText}
              </li>
          )}
          </ol>
        </div>
      }

      <Field
        label={directPay ? 'Amount to pay now (BDT)' : 'Amount paid (BDT)'}
        htmlFor="enroll-amount"
        required
        error={errors.amount}
        hint={`Minimum ${formatBdt(MIN_ENROLLMENT_PAYMENT)} · Course fee ${formatBdt(total)}`}>
        
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mist">৳</span>
          <input
            {...text('amount')}
            type="number"
            inputMode="numeric"
            min={MIN_ENROLLMENT_PAYMENT}
            max={total}
            step={1}
            className={cn(controlClass(Boolean(errors.amount)), 'h-12 pl-9 tabular-nums')} />
          
        </div>
        {quickAmounts.length > 1 &&
        <div className="flex flex-wrap gap-2" role="group" aria-label="Quick amounts">
            {quickAmounts.map((amount) =>
          <button
            key={amount}
            type="button"
            onClick={() => setField('amount', String(amount))}
            aria-pressed={Number(values.amount) === amount}
            className={cn(
              'h-10 rounded-full border px-4 text-[13.5px] tabular-nums transition-colors duration-200 ease-out',
              Number(values.amount) === amount ? 'border-electric bg-electric/10 text-cloud' : 'border-ink-line text-mist hover:text-cloud'
            )}>
            
                {amount === total ? `Full · ${formatBdt(amount)}` : formatBdt(amount)}
              </button>
          )}
          </div>
        }
      </Field>

      {directPay ?
      gatewayError &&
      <p className="flex gap-2.5 rounded-xl border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-4 py-3 text-[14px] leading-relaxed text-cloud" role="alert">
            <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A8A]" aria-hidden="true" />
            {gatewayError}
          </p> :


      <>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label={`Your ${method?.name ?? 'wallet'} number`} htmlFor="enroll-senderNumber" required error={errors.senderNumber}>
          <input {...text('senderNumber')} type="tel" inputMode="tel" placeholder="01XXXXXXXXX" className={cn(controlClass(Boolean(errors.senderNumber)), 'h-12 tabular-nums')} />
        </Field>
        <Field label="Transaction ID (TrxID)" htmlFor="enroll-trxId" required error={errors.trxId}>
          <input
              {...text('trxId')}
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              placeholder="e.g. 9BG7XK2LQP"
              className={cn(controlClass(Boolean(errors.trxId)), 'h-12 uppercase tabular-nums')} />
            
        </Field>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[14.5px] leading-relaxed text-cloud/90">
          <input
              type="checkbox"
              name="agree"
              checked={values.agree}
              onChange={(event) => setField('agree', event.target.checked)}
              aria-invalid={Boolean(errors.agree) || undefined}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#F26A21]" />
            
          I have sent the payment and the amount, number, and Transaction ID above are correct.
        </label>
        {errors.agree && <p className="mt-2 text-sm text-[#FF8A8A]">{errors.agree}</p>}
      </div>

      <p className="flex gap-2.5 rounded-xl border border-ink-line bg-ink-2 px-4 py-3 text-[13.5px] leading-relaxed text-mist">
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
        Our team verifies every payment against the Transaction ID, usually within 24 hours, before your seat is confirmed.
      </p>
      </>
      }
    </div>);

}