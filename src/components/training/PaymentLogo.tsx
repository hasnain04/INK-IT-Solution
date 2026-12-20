import React from 'react';
import { cn } from '../../utils/cn';

interface PaymentLogoProps {
  src: string;
  name: string;
  className?: string;
}

/** Official wallet logo on a white plate so both marks read clearly on the dark UI. */
export function PaymentLogo({ src, name, className }: PaymentLogoProps) {
  return (
    <span className={cn('flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white sm:w-16', className)}>
      <img src={src} alt={`${name} logo`} className="h-full w-full object-contain" loading="lazy" decoding="async" />
    </span>);

}