import type { PackageId, PaymentMethodId } from './content';

/** Final or in-progress state of a gateway payment, as reported by OUR server. */
export type GatewayPaymentStatus = 'completed' | 'pending' | 'failed' | 'cancelled';

/** Body the website sends to start a checkout. Prices are re-checked on the server. */
export interface CheckoutRequest {
  method: PaymentMethodId;
  course: string;
  package: PackageId;
  /** Amount the student chose to pay now (BDT). */
  amount: number;
  /** Enrollment reference — also the idempotency key (one enrollment per reference). */
  reference: string;
  student: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
  };
  /** Where the server should send the student after bKash / Nagad. */
  returnUrl: string;
}

export interface CheckoutResponse {
  paymentId: string;
  /** Official bKash / Nagad payment page to redirect to. */
  checkoutUrl?: string;
  /** True when this enrollment reference was already paid — no new charge is created. */
  alreadyPaid?: boolean;
}

export interface PaymentStatusResponse {
  paymentId: string;
  status: GatewayPaymentStatus;
  method: PaymentMethodId;
  amount: number;
  courseSlug: string;
  courseTitle: string;
  packageId: PackageId;
  packageName: string;
  reference: string;
  studentName?: string;
  /** Provider transaction ID — present only when the provider confirmed the payment. */
  trxId?: string;
  /** ISO time the provider confirmed the payment. */
  paidAt?: string;
  /** Short, student-safe reason for a failed / cancelled payment. */
  message?: string;
}