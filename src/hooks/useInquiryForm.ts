import { useState } from 'react';
import { sendEmail } from '../utils/sendEmail';

export interface InquiryValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
  channels: string[];
  designNeeds: string[];
  platform: string;
  website: string;
  aiGoal: string;
}

export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;
export type InquiryStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Field order used to focus the first invalid control. */
export const FIELD_ORDER: (keyof InquiryValues)[] = ['fullName', 'email', 'phone', 'service', 'details'];

function validate(values: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';else
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.phone.trim() && values.phone.replace(/\D/g, '').length < 7)
  errors.phone = 'Please enter a valid phone or WhatsApp number.';
  if (!values.service) errors.service = 'Please choose the service you are interested in.';
  if (values.details.trim().length < 20)
  errors.details = 'Please tell us a little more — at least 20 characters.';
  return errors;
}

export function useInquiryForm(initialService = '') {
  const [values, setValues] = useState<InquiryValues>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    service: initialService,
    budget: '',
    details: '',
    channels: [],
    designNeeds: [],
    platform: '',
    website: '',
    aiGoal: ''
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<InquiryStatus>('idle');
  const [submitted, setSubmitted] = useState(false);

  const setField = <K extends keyof InquiryValues,>(key: K, value: InquiryValues[K]) => {
    setValues((current) => {
      const next = { ...current, [key]: value };
      // Re-validate live once the visitor has tried to submit.
      if (submitted) setErrors(validate(next));
      return next;
    });
  };

  const toggleInList = (key: 'channels' | 'designNeeds', option: string) => {
    const list = values[key];
    setField(key, list.includes(option) ? list.filter((item) => item !== option) : [...list, option]);
  };

  /** Returns the first invalid field, or null when the inquiry was accepted. */
  const submit = async (): Promise<keyof InquiryValues | null> => {
    setSubmitted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) return firstInvalid;

    setStatus('submitting');
    try {
      await sendEmail({
        type: 'Project Inquiry',
        subject: `New project inquiry: ${values.service} — ${values.fullName.trim()}`,
        replyTo: values.email.trim(),
        fields: {
          'Full name': values.fullName,
          Company: values.company,
          Email: values.email,
          'Phone / WhatsApp': values.phone,
          Service: values.service,
          Budget: values.budget,
          'Project details': values.details,
          'Marketing channels': values.channels.join(', '),
          'Design needs': values.designNeeds.join(', '),
          Platform: values.platform,
          'Current website': values.website,
          'AI goal': values.aiGoal
        }
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
    return null;
  };

  const reset = () => {
    setValues((current) => ({ ...current, details: '', channels: [], designNeeds: [], aiGoal: '' }));
    setErrors({});
    setSubmitted(false);
    setStatus('idle');
  };

  return { values, errors, status, setField, toggleInList, submit, reset, setStatus };
}