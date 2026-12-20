import { useMemo, useState } from 'react';
import { MIN_ENROLLMENT_PAYMENT, coursePackages, courses, paymentMethods } from '../data/training';
import type { PackageId, PaymentMethodId } from '../types/content';
import { GatewayError, isGatewayConfigured, startCheckout } from '../utils/paymentGateway';
import { paymentGateway } from '../data/paymentGateway';
import { sendEmail } from '../utils/sendEmail';

export type EnrollStep = 'course' | 'details' | 'payment' | 'done';

export interface EnrollmentValues {
  course: string;
  pack: PackageId | '';
  fullName: string;
  phone: string;
  email: string;
  address: string;
  method: PaymentMethodId | '';
  amount: string;
  senderNumber: string;
  trxId: string;
  agree: boolean;
}

export type EnrollmentErrors = Partial<Record<keyof EnrollmentValues, string>>;

const STORAGE_KEY = 'inkit-enrollments';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Bangladeshi mobile number: 01[3-9]XXXXXXXX, optional +88 / 88 prefix. */
export function normaliseBdMobile(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.startsWith('88') ? digits.slice(2) : digits;
}
const isBdMobile = (value: string) => /^01[3-9]\d{8}$/.test(normaliseBdMobile(value));

/** Blocks re-submitting the same Transaction ID twice from this device. */
function isTrxUsed(trx: string) {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]') as {trxId?: string;}[];
    return saved.some((item) => item.trxId === trx.toUpperCase());
  } catch {
    return false;
  }
}

function makeReference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.floor(Math.random() * 900 + 100);
  return `ENR-${stamp}${random}`;
}

/**
 * Direct checkout (official bKash / Nagad pages) is used when the payment
 * server is configured; otherwise the manual Send Money + TrxID flow.
 */
export const DIRECT_PAY = isGatewayConfigured();

const stepFields: Record<Exclude<EnrollStep, 'done'>, (keyof EnrollmentValues)[]> = {
  course: ['course', 'pack'],
  details: ['fullName', 'phone', 'email', 'address'],
  // Direct checkout: wallet number, OTP and PIN are entered on the provider's page only.
  payment: DIRECT_PAY ? ['method', 'amount'] : ['method', 'amount', 'senderNumber', 'trxId', 'agree']
};

export function useEnrollment(initial: {course?: string;pack?: string;}) {
  const validCourse = courses.some((item) => item.slug === initial.course) ? initial.course! : '';
  const validPack = coursePackages.some((item) => item.id === initial.pack) ? initial.pack as PackageId : '';

  const [step, setStep] = useState<EnrollStep>('course');
  const [values, setValues] = useState<EnrollmentValues>({
    course: validCourse,
    pack: validPack,
    fullName: '',
    phone: '',
    email: '',
    address: '',
    method: '',
    amount: String(MIN_ENROLLMENT_PAYMENT),
    senderNumber: '',
    trxId: '',
    agree: false
  });
  const [errors, setErrors] = useState<EnrollmentErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedAt, setSubmittedAt] = useState('');
  const [gatewayError, setGatewayError] = useState('');
  // Generated up front so students can use it as the payment reference.
  const [reference] = useState(makeReference);

  const course = courses.find((item) => item.slug === values.course);
  const pack = coursePackages.find((item) => item.id === values.pack);
  const method = paymentMethods.find((item) => item.id === values.method);
  const total = pack?.price ?? 0;
  const paid = Number(values.amount) || 0;
  const balance = Math.max(0, total - paid);

  const validate = (fields: (keyof EnrollmentValues)[], data = values): EnrollmentErrors => {
    const result: EnrollmentErrors = {};
    const total = coursePackages.find((item) => item.id === data.pack)?.price ?? 0;
    const selectedMethod = paymentMethods.find((item) => item.id === data.method);
    fields.forEach((field) => {
      switch (field) {
        case 'course':
          if (!data.course) result.course = 'Please choose a course.';
          break;
        case 'pack':
          if (!data.pack) result.pack = 'Please choose a package.';
          break;
        case 'fullName':
          if (data.fullName.trim().length < 3) result.fullName = 'Please enter your full name.';
          break;
        case 'phone':
          if (!isBdMobile(data.phone)) result.phone = 'Please enter a valid mobile number, e.g. 01712345678.';
          break;
        case 'email':
          if (data.email.trim() && !EMAIL_PATTERN.test(data.email.trim())) result.email = 'Please enter a valid email address.';
          break;
        case 'method':
          if (!data.method) result.method = 'Please choose bKash or Nagad.';
          break;
        case 'amount':{
            const amount = Number(data.amount);
            if (!data.amount || Number.isNaN(amount)) result.amount = 'Please enter the amount you paid.';else
            if (amount < MIN_ENROLLMENT_PAYMENT)
            result.amount = `The minimum payment to enroll is ৳${MIN_ENROLLMENT_PAYMENT.toLocaleString('en-US')}.`;else
            if (total && amount > total) result.amount = `The amount can't be more than the course fee (৳${total.toLocaleString('en-US')}).`;
            break;
          }
        case 'senderNumber':
          if (!isBdMobile(data.senderNumber))
          result.senderNumber = `Enter the ${selectedMethod?.name ?? 'wallet'} number you paid from.`;else
          if (selectedMethod && normaliseBdMobile(data.senderNumber) === selectedMethod.number)
          result.senderNumber = 'Enter your own number — the one you sent the money from, not ours.';
          break;
        case 'trxId':{
            const trx = data.trxId.trim();
            const [min, max] = selectedMethod?.trxLength ?? [8, 12];
            if (!trx) result.trxId = 'Please enter the Transaction ID from your payment SMS.';else
            if (!/^[A-Za-z0-9]+$/.test(trx) || trx.length < min || trx.length > max)
            result.trxId = `Transaction IDs are ${min}–${max} letters and numbers. Please check your SMS.`;else
            if (isTrxUsed(trx)) result.trxId = 'This Transaction ID has already been used for an enrollment.';
            break;
          }
        case 'agree':
          if (!data.agree) result.agree = 'Please confirm the payment details are correct.';
          break;
        default:
          break;
      }
    });
    return result;
  };

  const setField = <K extends keyof EnrollmentValues,>(key: K, value: EnrollmentValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (errors[key] || key === 'method' && errors.trxId) {
      const current = step === 'done' ? [] : stepFields[step];
      setErrors(validate(current, next));
    }
  };

  /** Validates the current step; returns the first invalid field or null when it moved on. */
  const next = (): keyof EnrollmentValues | null => {
    if (step === 'done') return null;
    const found = validate(stepFields[step]);
    setErrors(found);
    const firstInvalid = stepFields[step].find((field) => found[field]);
    if (firstInvalid) return firstInvalid;
    setStep(step === 'course' ? 'details' : 'payment');
    return null;
  };

  const back = () => {
    setErrors({});
    setStep((current) => current === 'payment' ? 'details' : 'course');
  };

  const goTo = (target: Exclude<EnrollStep, 'done'>) => {
    setErrors({});
    setStep(target);
  };

  const submit = async (): Promise<keyof EnrollmentValues | null> => {
    // Ignore repeat taps while a submission is in progress.
    if (submitting) return null;
    const found = validate(stepFields.payment);
    setErrors(found);
    const firstInvalid = stepFields.payment.find((field) => found[field]);
    if (firstInvalid) return firstInvalid;

    if (DIRECT_PAY) {
      setGatewayError('');
      setSubmitting(true);
      try {
        const { redirectTo } = await startCheckout({
          method: values.method as PaymentMethodId,
          course: values.course,
          package: values.pack as PackageId,
          amount: paid,
          reference,
          student: {
            fullName: values.fullName.trim(),
            phone: normaliseBdMobile(values.phone),
            email: values.email.trim(),
            address: values.address.trim()
          },
          returnUrl: `${window.location.origin}${paymentGateway.returnPath}`
        });
        // Leaves the site for the official bKash / Nagad page (button stays disabled).
        window.location.assign(redirectTo);
      } catch (error) {
        setGatewayError(error instanceof GatewayError ? error.message : 'Something went wrong. Please try again.');
        setSubmitting(false);
      }
      return null;
    }

    setSubmitting(true);
    const at = new Date().toISOString();
    // Email the enrollment to the official inbox. If it fails it is kept in the
    // outbox and re-sent automatically, so the student's confirmation isn't blocked.
    await sendEmail({
      type: 'Course Enrollment',
      subject: `${course?.title ?? values.course} (${pack?.name ?? values.pack}) — ${values.fullName.trim()} (${reference})`,
      replyTo: values.email.trim(),
      fields: {
        Reference: reference,
        Course: course?.title ?? values.course,
        Package: pack?.name ?? values.pack,
        'Course fee (BDT)': total,
        'Full name': values.fullName.trim(),
        Phone: normaliseBdMobile(values.phone),
        Email: values.email.trim(),
        Address: values.address.trim(),
        'Payment method': method?.name ?? values.method,
        'Amount paid (BDT)': paid,
        'Balance due (BDT)': balance,
        'Sender number': normaliseBdMobile(values.senderNumber),
        'Transaction ID': values.trxId.trim().toUpperCase(),
        Status: 'Pending verification — check against bKash/Nagad statement'
      }
    }).catch(() => undefined);
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]') as unknown[];
      saved.push({
        reference,
        course: values.course,
        package: values.pack,
        fee: total,
        fullName: values.fullName.trim(),
        phone: normaliseBdMobile(values.phone),
        email: values.email.trim(),
        address: values.address.trim(),
        method: values.method,
        amount: paid,
        balance,
        senderNumber: normaliseBdMobile(values.senderNumber),
        trxId: values.trxId.trim().toUpperCase(),
        status: 'pending-verification',
        submittedAt: at
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {

      // Storage unavailable — confirmation still shows.
    }setSubmittedAt(at);
    setSubmitting(false);
    setStep('done');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return null;
  };

  const summary = useMemo(() => ({ course, pack, method, total, paid, balance }), [course, pack, method, total, paid, balance]);

  return {
    step,
    values,
    errors,
    submitting,
    reference,
    submittedAt,
    summary,
    gatewayError,
    directPay: DIRECT_PAY,
    setField,
    next,
    back,
    goTo,
    submit
  };
}

export type Enrollment = ReturnType<typeof useEnrollment>;