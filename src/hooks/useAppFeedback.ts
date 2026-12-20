import { useState } from 'react';
import { apps } from '../data/apps';
import { sendEmail } from '../utils/sendEmail';

export interface AppFeedbackValues {
  app: string;
  rating: number;
  name: string;
  email: string;
  device: string;
  liked: string;
  issues: string;
}

export type AppFeedbackErrors = Partial<Record<keyof AppFeedbackValues, string>>;
export type AppFeedbackStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const FEEDBACK_FIELD_ORDER: (keyof AppFeedbackValues)[] = ['app', 'rating', 'name', 'email', 'liked'];

function validate(values: AppFeedbackValues): AppFeedbackErrors {
  const errors: AppFeedbackErrors = {};
  if (!apps.some((item) => item.slug === values.app)) errors.app = 'Please choose the app you used.';
  if (!values.rating) errors.rating = 'Please choose a star rating.';
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.liked.trim().length < 15) errors.liked = 'Please share a little more — at least 15 characters.';
  return errors;
}

export function useAppFeedback(initialApp: string) {
  const empty: AppFeedbackValues = { app: initialApp, rating: 0, name: '', email: '', device: '', liked: '', issues: '' };
  const [values, setValues] = useState<AppFeedbackValues>(empty);
  const [errors, setErrors] = useState<AppFeedbackErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<AppFeedbackStatus>('idle');

  const setField = <K extends keyof AppFeedbackValues,>(key: K, value: AppFeedbackValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };

  const submit = async (): Promise<keyof AppFeedbackValues | null> => {
    setAttempted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = FEEDBACK_FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) return firstInvalid;

    const app = apps.find((item) => item.slug === values.app);
    setStatus('submitting');
    try {
      await sendEmail({
        type: 'App Feedback',
        subject: `App feedback: ${app?.name} — ${values.rating}★ from ${values.name.trim()}`,
        replyTo: values.email.trim() || undefined,
        fields: {
          App: `${app?.name} (${app?.version})`,
          Rating: `${'★'.repeat(values.rating)}${'☆'.repeat(5 - values.rating)} (${values.rating} / 5)`,
          Name: values.name,
          Email: values.email,
          'Phone model / Android version': values.device,
          'What they liked / overall feedback': values.liked,
          'Bugs or suggestions': values.issues
        }
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
    return null;
  };

  const reset = () => {
    setValues({ ...empty, app: values.app, name: values.name, email: values.email, device: values.device });
    setErrors({});
    setAttempted(false);
    setStatus('idle');
  };

  return { values, errors, status, setField, submit, reset };
}