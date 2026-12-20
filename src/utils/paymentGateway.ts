import { paymentGateway } from '../data/paymentGateway';
import type { CheckoutRequest, CheckoutResponse, PaymentStatusResponse } from '../types/payment';

const LAST_CHECKOUT_KEY = 'inkit-last-checkout';

export class GatewayError extends Error {}

export const isGatewayConfigured = () => paymentGateway.apiBaseUrl.trim().length > 0;

const apiUrl = (path: string) => `${paymentGateway.apiBaseUrl.replace(/\/+$/, '')}${path}`;

export const paymentResultPath = (paymentId: string) =>
`${paymentGateway.returnPath}?paymentId=${encodeURIComponent(paymentId)}`;

/** Only ever redirect to official bKash / Nagad pages over HTTPS. */
function isOfficialCheckoutUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      paymentGateway.allowedCheckoutHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`)));

  } catch {
    return false;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!isGatewayConfigured()) throw new GatewayError('Online payment is not available right now.');
  let response: Response;
  try {
    response = await fetch(apiUrl(path), {
      ...init,
      credentials: 'omit',
      headers: { Accept: 'application/json', ...(init?.body ? { 'Content-Type': 'application/json' } : {}), ...init?.headers }
    });
  } catch {
    throw new GatewayError("We couldn't reach the payment service. Please check your connection and try again.");
  }
  const data = (await response.json().catch(() => null)) as (T & {message?: string;}) | null;
  if (!response.ok || !data) {
    throw new GatewayError(data?.message || 'The payment service could not process this request. Please try again.');
  }
  return data;
}

/** Creates a checkout on our server; returns the official provider page to open. */
export async function startCheckout(body: CheckoutRequest): Promise<{redirectTo: string;paymentId: string;}> {
  const data = await request<CheckoutResponse>('/checkout', {
    method: 'POST',
    headers: { 'Idempotency-Key': body.reference },
    body: JSON.stringify(body)
  });
  if (!data.paymentId) throw new GatewayError('The payment service returned an incomplete response. Please try again.');

  try {
    window.sessionStorage.setItem(
      LAST_CHECKOUT_KEY,
      JSON.stringify({ paymentId: data.paymentId, course: body.course, package: body.package })
    );
  } catch {

    // Not essential — the result page reads everything from the server.
  }
  if (data.alreadyPaid) return { paymentId: data.paymentId, redirectTo: paymentResultPath(data.paymentId) };
  if (!data.checkoutUrl || !isOfficialCheckoutUrl(data.checkoutUrl)) {
    throw new GatewayError('The payment page could not be opened safely. Please try again or contact us.');
  }
  return { paymentId: data.paymentId, redirectTo: data.checkoutUrl };
}

/** Server-verified payment status. The only source used to show a payment as paid. */
export function getPaymentStatus(paymentId: string) {
  return request<PaymentStatusResponse>(`/payments/${encodeURIComponent(paymentId)}`);
}

/** Course + package of the last checkout in this tab, used to offer a retry. */
export function readLastCheckout(): {paymentId: string;course: string;package: string;} | null {
  try {
    const raw = window.sessionStorage.getItem(LAST_CHECKOUT_KEY);
    return raw ? JSON.parse(raw) as {paymentId: string;course: string;package: string;} : null;
  } catch {
    return null;
  }
}