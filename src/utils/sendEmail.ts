import { company } from '../data/company';
import { emailConfig, type SubmissionType } from '../data/email';

/**
 * Delivers every website submission (inquiries, job applications, reviews,
 * app feedback, enrollments) to the official inbox. See `data/email.ts` for
 * the delivery setup.
 *
 * - Every email subject starts with the submission type, e.g. "[Job Application]".
 * - Every email includes the submission type, date/time (Dhaka) and page.
 * - Text submissions that fail to send are kept in a local outbox and retried
 *   automatically when the visitor is back online or next opens the site.
 */
const SERVER = emailConfig.apiUrl.trim();
const AJAX_ENDPOINT = `https://formsubmit.co/ajax/${emailConfig.to}`;
const FORM_ENDPOINT = `https://formsubmit.co/${emailConfig.to}`;
const OUTBOX_KEY = 'inkit-email-outbox';
const LAST_SENT_KEY = 'inkit-email-last-sent';

export type EmailFields = Record<string, string | number | undefined | null>;

interface EmailOptions {
  /** What kind of submission this is — prefixed to the subject. */
  type: SubmissionType;
  /** Email subject line (after the type prefix). */
  subject: string;
  /** Visitor's email, so "Reply" in the inbox answers them directly. */
  replyTo?: string;
  fields: EmailFields;
}

export class EmailError extends Error {}

/* ---------- sanitising ---------- */

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitise(value: string) {
  return value.replace(CONTROL_CHARS, '').trim().slice(0, emailConfig.maxFieldLength);
}

function clean(fields: EmailFields) {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined || value === null) continue;
    const text = sanitise(String(value));
    if (text) out[sanitise(key).slice(0, 80)] = text;
  }
  return out;
}

function submittedAt() {
  try {
    return `${new Date().toLocaleString('en-GB', {
      timeZone: 'Asia/Dhaka',
      dateStyle: 'medium',
      timeStyle: 'short'
    })} (Bangladesh time)`;
  } catch {
    return new Date().toISOString();
  }
}

function buildPayload({ type, subject, replyTo, fields }: EmailOptions) {
  const reply = replyTo && EMAIL_PATTERN.test(replyTo.trim()) ? replyTo.trim() : undefined;
  return {
    'Submission type': type,
    ...clean(fields),
    'Submitted at': submittedAt(),
    'Sent from': typeof window !== 'undefined' ? window.location.href : '',
    _subject: sanitise(`[${type}] ${subject} — ${company.displayName} website`).slice(0, 200),
    _template: 'table',
    _captcha: 'false',
    _honey: '',
    ...(reply ? { _replyto: reply } : {})
  } as Record<string, string>;
}

/* ---------- spam / duplicate protection ---------- */

function checkCooldown() {
  try {
    const last = Number(window.sessionStorage.getItem(LAST_SENT_KEY) ?? 0);
    const wait = emailConfig.cooldownSeconds * 1000 - (Date.now() - last);
    if (wait > 0) {
      throw new EmailError(`Please wait ${Math.ceil(wait / 1000)} seconds before sending again.`);
    }
  } catch (error) {
    if (error instanceof EmailError) throw error;
  }
}

function markSent() {
  try {
    window.sessionStorage.setItem(LAST_SENT_KEY, String(Date.now()));
  } catch {

    /* storage unavailable */}
}

function assertOnline() {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    throw new EmailError('You appear to be offline. Please check your connection and try again.');
  }
}

/* ---------- outbox (no lost submissions) ---------- */

interface OutboxItem {
  id: string;
  payload: Record<string, string>;
}

function payloadId(payload: Record<string, string>) {
  const { 'Submitted at': _at, ...stable } = payload;
  return JSON.stringify(stable);
}

function readOutbox(): OutboxItem[] {
  try {
    return JSON.parse(window.localStorage.getItem(OUTBOX_KEY) ?? '[]') as OutboxItem[];
  } catch {
    return [];
  }
}

function writeOutbox(items: OutboxItem[]) {
  try {
    if (items.length) window.localStorage.setItem(OUTBOX_KEY, JSON.stringify(items.slice(-20)));else
    window.localStorage.removeItem(OUTBOX_KEY);
  } catch {

    /* storage unavailable */}
}

function queue(payload: Record<string, string>) {
  const id = payloadId(payload);
  const items = readOutbox().filter((item) => item.id !== id);
  writeOutbox([...items, { id, payload }]);
}

function dequeue(payload: Record<string, string>) {
  const id = payloadId(payload);
  writeOutbox(readOutbox().filter((item) => item.id !== id));
}

/* ---------- transport ---------- */

async function deliver(payload: Record<string, string>, file?: {field: string;file: File;}) {
  let response: Response;
  try {
    if (SERVER) {
      const body = new FormData();
      for (const [key, value] of Object.entries(payload)) body.append(key, value);
      body.append('_to', emailConfig.to);
      if (file) body.append(file.field, file.file, file.file.name);
      response = await fetch(SERVER, { method: 'POST', body, headers: { Accept: 'application/json' } });
    } else {
      response = await fetch(AJAX_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
    }
  } catch {
    throw new EmailError('We could not reach our mail server. Please try again in a moment.');
  }
  const data = (await response.json().catch(() => null)) as
  {ok?: boolean;success?: string | boolean;message?: string;} |
  null;
  const ok = response.ok && (data?.ok === true || data?.success === true || data?.success === 'true');
  if (!ok) {
    throw new EmailError(data?.message || 'Your message could not be sent. Please try again or contact us on WhatsApp.');
  }
}

/** Sends a text-only submission. Throws EmailError when it could not be delivered. */
export async function sendEmail(options: EmailOptions): Promise<void> {
  checkCooldown();
  const payload = buildPayload(options);
  assertOnline();
  try {
    await deliver(payload);
  } catch (error) {
    // Keep a copy so it's delivered automatically later, even if the visitor gives up.
    queue(payload);
    throw error;
  }
  dequeue(payload);
  markSent();
}

/**
 * Sends a submission WITH a file attachment (e.g. a CV). With your own server
 * the file is uploaded directly; with FormSubmit it is posted as a standard
 * multipart form through a hidden frame (the visitor never leaves the page).
 */
export async function sendEmailWithAttachment(
options: EmailOptions & {file: File;fileField?: string;})
: Promise<void> {
  const { file, fileField = 'attachment' } = options;
  checkCooldown();
  assertOnline();
  const payload = buildPayload(options);

  if (SERVER) {
    await deliver(payload, { field: fileField, file });
    markSent();
    return;
  }

  await new Promise<void>((resolve, reject) => {
    const frameName = `inkit-mail-${Date.now()}`;
    const frame = document.createElement('iframe');
    frame.name = frameName;
    frame.title = 'Form submission';
    frame.setAttribute('aria-hidden', 'true');
    frame.style.display = 'none';

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = FORM_ENDPOINT;
    form.enctype = 'multipart/form-data';
    form.target = frameName;
    form.style.display = 'none';

    for (const [name, value] of Object.entries(payload)) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    }

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.name = fileField;
    try {
      const transfer = new DataTransfer();
      transfer.items.add(file);
      fileInput.files = transfer.files;
    } catch {
      reject(new EmailError('Your browser could not attach the file. Please try a different browser.'));
      return;
    }
    form.appendChild(fileInput);

    let settled = false;
    const cleanup = () => {
      window.setTimeout(() => {
        form.remove();
        frame.remove();
      }, 1000);
    };
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new EmailError('Sending took too long. Please check your connection and try again.'));
    }, 45000);

    frame.addEventListener('load', () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      cleanup();
      resolve();
    });

    document.body.appendChild(frame);
    document.body.appendChild(form);
    form.submit();
  });
  markSent();
}

/** Re-sends any submissions that failed earlier. Safe to call repeatedly. */
let flushing = false;
export async function flushOutbox() {
  if (flushing || typeof window === 'undefined' || !navigator.onLine) return;
  flushing = true;
  try {
    for (const item of readOutbox()) {
      try {
        await deliver(item.payload);
        dequeue(item.payload);
      } catch {
        break; // still failing — try again later
      }
    }
  } finally {
    flushing = false;
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => void flushOutbox());
  window.setTimeout(() => void flushOutbox(), 5000);
}