import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  ClockIcon,
  Loader2Icon,
  PrinterIcon,
  RotateCcwIcon,
  XCircleIcon } from
'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { PaymentLogo } from '../components/training/PaymentLogo';
import { formatBdt, paymentMethods } from '../data/training';
import { paymentGateway } from '../data/paymentGateway';
import { usePageMeta } from '../hooks/usePageMeta';
import { GatewayError, getPaymentStatus, isGatewayConfigured, readLastCheckout } from '../utils/paymentGateway';
import type { PaymentStatusResponse } from '../types/payment';

type ViewState =
{kind: 'loading';} |
{kind: 'error';message: string;} |
{kind: 'result';payment: PaymentStatusResponse;};

/**
 * Where students land after the official bKash / Nagad page.
 * The outcome shown here comes ONLY from our payment server's verified record —
 * any status flags the provider adds to the URL are ignored.
 */
export function PaymentResult() {
  usePageMeta('Payment status — IT Training', 'Check the status of your INK IT Solution course payment.');
  const [params] = useSearchParams();
  const paymentId = params.get('paymentId') ?? '';
  const [view, setView] = useState<ViewState>({ kind: 'loading' });
  const [checking, setChecking] = useState(false);
  const polls = useRef(0);

  const load = useCallback(async () => {
    if (!paymentId || !isGatewayConfigured()) {
      setView({ kind: 'error', message: "We couldn't find a payment to check." });
      return;
    }
    setChecking(true);
    try {
      const payment = await getPaymentStatus(paymentId);
      setView({ kind: 'result', payment });
    } catch (error) {
      setView({
        kind: 'error',
        message: error instanceof GatewayError ? error.message : "We couldn't check your payment right now."
      });
    } finally {
      setChecking(false);
    }
  }, [paymentId]);

  useEffect(() => {
    load();
  }, [load]);

  // Keep checking a pending payment for a short while (provider confirmation can lag).
  const pending = view.kind === 'result' && view.payment.status === 'pending';
  useEffect(() => {
    if (!pending || polls.current >= paymentGateway.pendingPollLimit) return;
    const timer = window.setTimeout(() => {
      polls.current += 1;
      load();
    }, paymentGateway.pendingPollMs);
    return () => window.clearTimeout(timer);
  }, [pending, view, load]);

  const last = readLastCheckout();
  const retryCourse = view.kind === 'result' ? view.payment.courseSlug : last?.course;
  const retryPack = view.kind === 'result' ? view.payment.packageId : last?.package;
  const retryHref =
  retryCourse && retryPack ?
  `/training/enroll?course=${encodeURIComponent(retryCourse)}&package=${encodeURIComponent(retryPack)}` :
  '/training/enroll';

  return (
    <section
      className="relative overflow-hidden pb-20 pt-24 md:pb-28 md:pt-40"
      style={{ backgroundImage: 'radial-gradient(ellipse 60% 45% at 85% 0%, rgba(242,106,33,0.12), transparent 70%)' }}>
      
      <Container className="relative">
        <div className="mx-auto max-w-2xl rounded-[28px] border border-ink-line bg-ink-2 p-6 md:p-12" aria-live="polite">
          {view.kind === 'loading' &&
          <div className="py-10 text-center">
              <Loader2Icon className="mx-auto h-10 w-10 animate-spin text-cyan" aria-hidden="true" />
              <h1 className="mt-5 font-display text-2xl font-semibold text-cloud">Checking your payment…</h1>
              <p className="mt-2 text-mist">This only takes a moment. Please don't close this page.</p>
            </div>
          }

          {view.kind === 'error' &&
          <div className="py-6 text-center">
              <AlertTriangleIcon className="mx-auto h-12 w-12 text-[#FFB547]" aria-hidden="true" />
              <h1 className="mt-5 font-display text-2xl font-semibold text-cloud md:text-3xl">We couldn't confirm the status.</h1>
              <p className="mx-auto mt-3 max-w-md leading-relaxed text-mist">
                {view.message} If money left your wallet, don't pay again — contact us with your phone number and we'll check it for you.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                {paymentId &&
              <Button onClick={load} disabled={checking} trailingIcon={<RotateCcwIcon className="h-4 w-4" />}>
                    Check again
                  </Button>
              }
                <Button to="/contact" variant="secondary">
                  Contact us
                </Button>
              </div>
            </div>
          }

          {view.kind === 'result' &&
          <ResultView payment={view.payment} retryHref={retryHref} checking={checking} onRefresh={load} pollingDone={polls.current >= paymentGateway.pendingPollLimit} />
          }
        </div>
      </Container>
    </section>);

}

interface ResultViewProps {
  payment: PaymentStatusResponse;
  retryHref: string;
  checking: boolean;
  pollingDone: boolean;
  onRefresh: () => void;
}

function ResultView({ payment, retryHref, checking, pollingDone, onRefresh }: ResultViewProps) {
  const method = paymentMethods.find((item) => item.id === payment.method);
  const confirmed = payment.status === 'completed' && Boolean(payment.trxId);

  const heading = confirmed ?
  `Payment successful${payment.studentName ? `, ${payment.studentName.split(' ')[0]}` : ''}!` :
  payment.status === 'pending' || payment.status === 'completed' ?
  'Payment is being confirmed.' :
  payment.status === 'cancelled' ?
  'Payment cancelled.' :
  'Payment failed.';

  const Icon = confirmed ? CheckCircle2Icon : payment.status === 'pending' || payment.status === 'completed' ? ClockIcon : XCircleIcon;
  const iconClass = confirmed ? 'text-cyan' : payment.status === 'pending' || payment.status === 'completed' ? 'text-[#FFB547]' : 'text-[#FF8A8A]';

  const rows = [
  { label: 'Course', value: payment.courseTitle },
  { label: 'Package', value: payment.packageName },
  { label: 'Amount', value: formatBdt(payment.amount) },
  { label: 'Payment method', value: method?.name ?? payment.method },
  { label: 'Enrollment reference', value: payment.reference },
  ...(confirmed ? [{ label: 'Transaction ID', value: payment.trxId ?? '' }] : []),
  ...(confirmed && payment.paidAt ?
  [{ label: 'Paid on', value: new Date(payment.paidAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) }] :
  []),
  {
    label: 'Status',
    value: confirmed ? 'Paid · enrollment confirmed' : payment.status === 'cancelled' ? 'Cancelled' : payment.status === 'failed' ? 'Failed' : 'Pending verification'
  }];


  return (
    <div>
      <div className="text-center">
        <Icon className={`mx-auto h-14 w-14 ${iconClass}`} aria-hidden="true" />
        <h1 className="mt-5 font-display text-[28px] font-semibold leading-tight text-cloud md:text-4xl">{heading}</h1>
        <p className="mx-auto mt-3 max-w-lg leading-relaxed text-mist">
          {confirmed ?
          `Your seat in ${payment.courseTitle} is confirmed. We'll contact you shortly with your class schedule.` :
          payment.status === 'pending' || payment.status === 'completed' ?
          pollingDone ?
          "We haven't received confirmation yet. Please don't pay again — check again in a few minutes, or contact us." :
          `We're waiting for ${method?.name ?? 'the provider'} to confirm your payment. This page updates automatically.` :
          payment.status === 'cancelled' ?
          'No money was taken. You can try again whenever you are ready.' :
          payment.message || 'The payment did not go through and no money was taken. You can try again safely.'}
        </p>
      </div>

      <dl className="mx-auto mt-8 divide-y divide-ink-line overflow-hidden rounded-2xl border border-ink-line bg-ink">
        {method &&
        <div className="flex items-center justify-between gap-4 px-5 py-3">
            <dt className="sr-only">Payment provider</dt>
            <dd>
              <PaymentLogo src={method.logo} name={method.name} />
            </dd>
          </div>
        }
        {rows.map((row) =>
        <div key={row.label} className="flex justify-between gap-4 px-5 py-3.5 text-[14.5px]">
            <dt className="text-mist">{row.label}</dt>
            <dd className="break-all text-right font-medium tabular-nums text-cloud">{row.value}</dd>
          </div>
        )}
      </dl>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row print:hidden">
        {confirmed &&
        <>
            <Button variant="secondary" onClick={() => window.print()} trailingIcon={<PrinterIcon className="h-4 w-4" />}>
              Print / Save
            </Button>
            <Button to="/training">Back to Courses</Button>
          </>
        }
        {(payment.status === 'pending' || payment.status === 'completed' && !confirmed) &&
        <>
            <Button onClick={onRefresh} disabled={checking} trailingIcon={checking ? undefined : <RotateCcwIcon className="h-4 w-4" />}>
              {checking ? 'Checking…' : 'Check again'}
            </Button>
            <Button to="/contact" variant="secondary">
              Contact us
            </Button>
          </>
        }
        {(payment.status === 'failed' || payment.status === 'cancelled') &&
        <>
            <Button to={retryHref} trailingIcon={<RotateCcwIcon className="h-4 w-4" />}>
              Try again
            </Button>
            <Button to="/contact" variant="secondary">
              Get help
            </Button>
          </>
        }
      </div>
    </div>);

}