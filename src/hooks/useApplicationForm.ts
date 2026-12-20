import { useState } from 'react';
import { positions } from '../data/careers';
import { EmailError, sendEmailWithAttachment } from '../utils/sendEmail';

export interface ApplicationValues {
  position: string;
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  portfolio: string;
  coverNote: string;
  resume: File | null;
  consent: boolean;
}

export type ApplicationErrors = Partial<Record<keyof ApplicationValues, string>>;
export type ApplicationStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_PATTERN = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i;
const RESUME_TYPES = ['pdf', 'doc', 'docx'];
export const RESUME_MAX_MB = 5;
const STORAGE_KEY = 'inkit-applications';

export const APPLICATION_FIELD_ORDER: (keyof ApplicationValues)[] = [
'position',
'fullName',
'email',
'phone',
'experience',
'portfolio',
'resume',
'coverNote',
'consent'];


export function validateResume(file: File | null): string | undefined {
  if (!file) return 'Please attach your CV.';
  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (!RESUME_TYPES.includes(extension)) return 'Please upload a PDF or Word document.';
  if (file.size > RESUME_MAX_MB * 1024 * 1024) return `Your CV must be smaller than ${RESUME_MAX_MB} MB.`;
  return undefined;
}

function validate(values: ApplicationValues): ApplicationErrors {
  const errors: ApplicationErrors = {};
  const role = positions.find((item) => item.slug === values.position);
  if (!role) errors.position = 'Please choose the position you are applying for.';
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';else
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.phone.replace(/\D/g, '').length < 7) errors.phone = 'Please enter a valid phone or WhatsApp number.';
  if (!values.experience) errors.experience = 'Please select your experience level.';
  if (role?.portfolioRequired && !values.portfolio.trim())
  errors.portfolio = 'This role needs a portfolio, GitHub, or Behance link.';else
  if (values.portfolio.trim() && !URL_PATTERN.test(values.portfolio.trim()))
  errors.portfolio = 'Please enter a valid link, e.g. behance.net/yourname';
  const resumeError = validateResume(values.resume);
  if (resumeError) errors.resume = resumeError;
  if (values.coverNote.trim().length < 40)
  errors.coverNote = 'Please write a little more about yourself — at least 40 characters.';
  if (!values.consent) errors.consent = 'Please confirm so we can review your application.';
  return errors;
}

function makeReference() {
  return `INK-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export function useApplicationForm(initialPosition: string) {
  const [values, setValues] = useState<ApplicationValues>({
    position: initialPosition,
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    portfolio: '',
    coverNote: '',
    resume: null,
    consent: false
  });
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [status, setStatus] = useState<ApplicationStatus>('idle');
  const [attempted, setAttempted] = useState(false);
  const [reference, setReference] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const setField = <K extends keyof ApplicationValues,>(key: K, value: ApplicationValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // Re-validate live once the applicant has tried to submit.
    if (attempted) setErrors(validate(next));
  };

  /** Returns the first invalid field, or null when the application was sent. */
  const submit = async (): Promise<keyof ApplicationValues | null> => {
    setAttempted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = APPLICATION_FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) return firstInvalid;

    setStatus('submitting');
    const ref = makeReference();
    const role = positions.find((item) => item.slug === values.position);
    try {
      await sendEmailWithAttachment({
        type: 'Job Application',
        subject: `Job application: ${role?.title ?? values.position}${role?.level ? ` [${role.level}]` : ''} — ${values.fullName.trim()} (${ref})`,
        replyTo: values.email.trim(),
        file: values.resume as File,
        fileField: 'CV',
        fields: {
          Reference: ref,
          Position: role?.title ?? values.position,
          'Opportunity type': role?.level ?? (role?.general ? 'Open application' : undefined),
          Team: role?.general ? undefined : role?.department,
          'Full name': values.fullName,
          Email: values.email,
          'Phone / WhatsApp': values.phone,
          Experience: values.experience,
          'Portfolio / profile': values.portfolio,
          'Cover note': values.coverNote,
          'CV file name': values.resume?.name
        }
      });
    } catch (error) {
      setErrorMessage(error instanceof EmailError ? error.message : '');
      setStatus('error');
      return null;
    }
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]') as unknown[];
      saved.push({
        reference: ref,
        position: values.position,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        experience: values.experience,
        portfolio: values.portfolio.trim(),
        coverNote: values.coverNote.trim(),
        resumeName: values.resume?.name,
        submittedAt: new Date().toISOString()
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {

      // Storage can be unavailable (private mode) — the confirmation still shows.
    }setReference(ref);
    setStatus('success');
    return null;
  };

  return { values, errors, status, reference, errorMessage, setField, submit, setStatus };
}