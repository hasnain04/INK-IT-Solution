/**
 * Direct bKash / Nagad checkout — website settings.
 *
 * The website NEVER talks to bKash or Nagad directly and holds NO secrets.
 * All gateway calls (token, create, execute/verify, callbacks) run on your
 * own payment server, which keeps the merchant credentials.
 *
 * While `apiBaseUrl` is empty, direct checkout stays switched off and the
 * enrollment form keeps the current manual "Send Money + Transaction ID" flow.
 * Set it to your payment server (e.g. 'https://pay.inkitsolution.com/api')
 * once that server is live with approved merchant credentials.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * Server API the website expects (types in types/payment.ts)
 * ─────────────────────────────────────────────────────────────────────────
 * POST {apiBaseUrl}/checkout
 *   Header  Idempotency-Key: <enrollment reference>
 *   Body    CheckoutRequest
 *   Server  1. Re-calculates the fee from its own price list; rejects amounts
 *              below ৳1,000 or above the course fee.
 *           2. If this reference already has a COMPLETED payment, returns
 *              { paymentId, alreadyPaid: true } and creates nothing new.
 *           3. bKash: Tokenized Checkout — grant token, then Create Payment
 *              (mode 0011, intent sale, merchantInvoiceNumber = reference,
 *              callbackURL = your SERVER's /callback/bkash).
 *              Nagad: Payment Gateway — Initialize (RSA-signed, orderId =
 *              reference-attempt), then Complete; callback = SERVER's
 *              /callback/nagad.
 *           4. Stores the attempt as 'pending'.
 *   Returns CheckoutResponse { paymentId, checkoutUrl } — checkoutUrl is the
 *           official bkashURL / Nagad callBackUrl page.
 *
 * GET  {apiBaseUrl}/callback/bkash   and   GET {apiBaseUrl}/callback/nagad
 *   Server-only. Verifies the payment with the PROVIDER (bKash Execute +
 *   Query Payment; Nagad Verify Payment with signature check), confirms the
 *   amount and invoice match, ignores replays, marks the payment
 *   completed / failed / cancelled, confirms the enrollment, then redirects
 *   the student to:  {site}{returnPath}?paymentId=<paymentId>
 *
 * GET  {apiBaseUrl}/payments/:paymentId
 *   Returns PaymentStatusResponse — the ONLY source the website uses to show
 *   a payment as successful. Query-string flags from providers are ignored.
 */
export const paymentGateway = {
  /** Your payment server. Empty = direct checkout off (manual flow is used). */
  apiBaseUrl: '',
  /** Page the server redirects students back to after bKash / Nagad. */
  returnPath: '/training/payment',
  /** Checkout pages the website is allowed to redirect to (official providers only). */
  allowedCheckoutHosts: ['bka.sh', 'bkash.com', 'mynagad.com'],
  /** How long the result page keeps checking a pending payment. */
  pendingPollMs: 3000,
  pendingPollLimit: 20
};