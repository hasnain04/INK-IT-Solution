import React, { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon, Loader2Icon, LockIcon } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/SectionHeading';
import { OrderSummary } from '../components/training/enroll/OrderSummary';
import { EnrollCourseStep } from '../components/training/enroll/EnrollCourseStep';
import { EnrollDetailsStep } from '../components/training/enroll/EnrollDetailsStep';
import { EnrollPaymentStep } from '../components/training/enroll/EnrollPaymentStep';
import { EnrollConfirmation } from '../components/training/enroll/EnrollConfirmation';
import { useEnrollment } from '../hooks/useEnrollment';
import type { EnrollStep } from '../hooks/useEnrollment';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';

const steps: {id: Exclude<EnrollStep, 'done'>;label: string;}[] = [
{ id: 'course', label: 'Course' },
{ id: 'details', label: 'Details' },
{ id: 'payment', label: 'Payment' }];


export function Enroll() {
  usePageMeta('Enroll — IT Training', 'Enroll in an INK IT Solution course online and pay with bKash or Nagad.');
  const [params] = useSearchParams();
  const enrollment = useEnrollment({ course: params.get('course') ?? undefined, pack: params.get('package') ?? undefined });
  const { step, submitting } = enrollment;
  const formRef = useRef<HTMLFormElement>(null);
  const currentIndex = steps.findIndex((item) => item.id === step);

  const focusField = (name: string) => {
    formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (step === 'payment') {
      const invalid = await enrollment.submit();
      if (invalid) focusField(invalid);
      return;
    }
    const invalid = enrollment.next();
    if (invalid) focusField(invalid);else
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      className="relative overflow-hidden pb-20 pt-24 md:pb-28 md:pt-40"
      style={{ backgroundImage: 'radial-gradient(ellipse 60% 45% at 85% 0%, rgba(242,106,33,0.12), transparent 70%)' }}>
      
      <Container className="relative">
        {step === 'done' ?
        <div className="mx-auto max-w-3xl rounded-[28px] border border-ink-line bg-ink-2 p-6 md:p-12">
            <EnrollConfirmation enrollment={enrollment} />
          </div> :

        <>
            <div className="max-w-3xl">
              <Eyebrow>IT Training · Enrollment</Eyebrow>
              <h1 className="mt-4 text-balance font-display text-[clamp(2rem,4vw_+_0.8rem,3.6rem)] font-semibold leading-[1.05] tracking-tightest text-cloud">
                Enroll in a Course.
              </h1>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-mist">
                Three short steps. Pay a minimum of ৳1,000 with bKash or Nagad to reserve your seat.
              </p>
            </div>

            <ol className="mt-8 flex items-center gap-2 md:mt-10" aria-label="Enrollment progress">
              {steps.map((item, index) => {
              const done = index < currentIndex;
              const active = index === currentIndex;
              return (
                <li key={item.id} className="flex flex-1 items-center gap-2">
                    <button
                    type="button"
                    disabled={!done}
                    onClick={() => enrollment.goTo(item.id)}
                    aria-current={active ? 'step' : undefined}
                    className={cn(
                      'flex min-h-[44px] items-center gap-2.5 whitespace-nowrap text-[14px] font-medium transition-colors duration-200 ease-out disabled:cursor-default',
                      active ? 'text-cloud' : done ? 'text-cloud/80 hover:text-cloud' : 'text-mist'
                    )}>
                    
                      <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] tabular-nums',
                        active || done ? 'bg-brand-gradient font-semibold text-umber' : 'border border-ink-line'
                      )}>
                      
                        {index + 1}
                      </span>
                      <span className={cn(!active && 'hidden sm:inline')}>{item.label}</span>
                    </button>
                    {index < steps.length - 1 &&
                  <span aria-hidden="true" className={cn('h-px flex-1', done ? 'bg-electric' : 'bg-ink-line')} />
                  }
                  </li>);

            })}
            </ol>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <form
              ref={formRef}
              onSubmit={onSubmit}
              noValidate
              aria-label="Course enrollment"
              className="scroll-mt-28 rounded-[24px] border border-ink-line bg-ink-2 p-5 sm:p-8 lg:col-span-8">
              
                {step === 'course' && <EnrollCourseStep enrollment={enrollment} />}
                {step === 'details' && <EnrollDetailsStep enrollment={enrollment} />}
                {step === 'payment' && <EnrollPaymentStep enrollment={enrollment} />}

                <div className="mt-10 flex flex-col-reverse gap-3 border-t border-ink-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {step !== 'course' ?
                <Button variant="secondary" onClick={enrollment.back} disabled={submitting} className="w-full sm:w-auto">
                      <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
                      Back
                    </Button> :

                <span className="hidden sm:block" />
                }
                  <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full sm:w-auto"
                  trailingIcon={step === 'payment' || submitting ? undefined : <ArrowRightIcon className="h-4 w-4" />}>
                  
                    {submitting ?
                  <>
                        <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
                        {enrollment.directPay ? 'Opening secure checkout…' : 'Submitting…'}
                      </> :
                  step === 'payment' ?
                  <>
                        <LockIcon className="h-4 w-4" aria-hidden="true" />
                        {enrollment.directPay && enrollment.summary.method ?
                    `Pay with ${enrollment.summary.method.name}` :
                    enrollment.directPay ?
                    'Continue to Payment' :
                    'Complete Enrollment'}
                      </> :

                  'Continue'
                  }
                  </Button>
                </div>
              </form>

              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <OrderSummary enrollment={enrollment} />
                </div>
              </aside>
            </div>
          </>
        }
      </Container>
    </section>);

}