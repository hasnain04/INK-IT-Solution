import { useState } from 'react';
import { useReviews } from '../contexts/ReviewsContext';
import type { NewReview } from '../contexts/ReviewsContext';
import type { Review } from '../types/content';
import { sendEmail } from '../utils/sendEmail';

export interface ReviewValues extends NewReview {
  /** Optional, private — only sent to INK IT Solution so we can follow up. Never published. */
  email: string;
  /** Optional, private — never published. */
  phone: string;
  consent: boolean;
}

export type ReviewErrors = Partial<Record<keyof ReviewValues, string>>;
export const REVIEW_MAX = 600;
const REVIEW_MIN = 30;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const REVIEW_FIELD_ORDER: (keyof ReviewValues)[] = [
'rating',
'clientName',
'company',
'email',
'phone',
'category',
'feedback',
'consent'];


const EMPTY: ReviewValues = {
  rating: 0,
  clientName: '',
  position: '',
  company: '',
  email: '',
  phone: '',
  category: '',
  feedback: '',
  consent: false
};

function validate(values: ReviewValues): ReviewErrors {
  const errors: ReviewErrors = {};
  if (!values.rating) errors.rating = 'Please choose a star rating.';
  if (!values.clientName.trim()) errors.clientName = 'Please enter your name.';
  if (!values.company.trim()) errors.company = 'Please enter your company or business name.';
  if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.phone.trim() && values.phone.replace(/\D/g, '').length < 7) errors.phone = 'Please enter a valid phone number.';
  if (!values.category) errors.category = 'Please choose the service we provided.';
  if (values.feedback.trim().length < REVIEW_MIN)
  errors.feedback = `Please write at least ${REVIEW_MIN} characters so others can learn from your experience.`;
  if (!values.consent) errors.consent = 'Please confirm we can publish your review.';
  return errors;
}

export function useReviewForm() {
  const { addReview } = useReviews();
  const [values, setValues] = useState<ReviewValues>(EMPTY);
  const [errors, setErrors] = useState<ReviewErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [published, setPublished] = useState<Review | null>(null);

  const setField = <K extends keyof ReviewValues,>(key: K, value: ReviewValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };

  const submit = async (): Promise<keyof ReviewValues | null> => {
    setAttempted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = REVIEW_FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) return firstInvalid;
    setStatus('submitting');
    try {
      await sendEmail({
        type: 'Client Review',
        subject: `New ${values.rating}★ review from ${values.clientName.trim()}`,
        replyTo: values.email.trim() || undefined,
        fields: {
          Rating: `${'★'.repeat(values.rating)}${'☆'.repeat(5 - values.rating)} (${values.rating} / 5)`,
          Name: values.clientName,
          Role: values.position,
          Company: values.company,
          Email: values.email,
          Phone: values.phone,
          Service: values.category,
          Review: values.feedback
        }
      });
    } catch {
      setStatus('error');
      return null;
    }
    const { email: _email, phone: _phone, consent: _consent, ...review } = values;
    setPublished(addReview(review));
    setStatus('success');
    return null;
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setAttempted(false);
    setStatus('idle');
    setPublished(null);
  };

  return { values, errors, status, published, setField, submit, reset };
}