import { company } from './company';

/**
 * Where every website submission is delivered.
 *
 * DELIVERY
 * - Today: submissions are relayed server-side by FormSubmit (formsubmit.co),
 *   a form-to-email service. No passwords or API keys live in this website.
 *   First submission after launch sends an "Activate Form" email to the inbox
 *   below — click it once and all later submissions arrive automatically.
 *
 * - Optional, your own server (SMTP / Resend / SendGrid): set `apiUrl` to an
 *   endpoint you host (e.g. a Vercel or Netlify function). The website then
 *   POSTs every submission there as multipart/form-data instead. That server
 *   keeps the SMTP credentials in its environment variables and must:
 *     1. Reject the request if the `_honey` field is not empty (spam bot).
 *     2. Validate + escape every field, check attachment type (PDF/DOC/DOCX)
 *        and size (≤ 5 MB).
 *     3. Email the fields to `to` with the `_subject` as subject, `_replyto`
 *        as Reply-To, and the `attachment` file attached.
 *     4. Respond `{ "ok": true }` on success, or a 4xx/5xx with
 *        `{ "ok": false, "message": "..." }` on failure.
 */
export const emailConfig = {
  to: company.email,
  /** Leave empty to use FormSubmit. */
  apiUrl: '',
  /** Minimum seconds between two submissions from the same browser. */
  cooldownSeconds: 8,
  /** Maximum characters kept per field. */
  maxFieldLength: 5000
};

export type SubmissionType =
'Project Inquiry' |
'General Contact' |
'Job Application' |
'Client Review' |
'App Feedback' |
'Course Enrollment';