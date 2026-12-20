import React from 'react';
import { AlertCircleIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, required, error, hint, children, className }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-cloud">
        {label}
        {required ?
        <span className="text-cyan" aria-hidden="true">
            {' '}
            *
          </span> :

        <span className="font-normal text-mist"> (optional)</span>
        }
      </label>
      {children}
      {error ?
      <p id={`${htmlFor}-error`} className="flex items-center gap-1.5 text-sm text-[#FF8A8A]" role="alert">
          <AlertCircleIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p> :

      hint && <p className="text-sm text-mist">{hint}</p>
      }
    </div>);

}

export function controlClass(hasError?: boolean) {
  return cn(
    // 16px on phones prevents iOS from zooming into the field on focus.
    'w-full rounded-xl border bg-ink px-4 text-[16px] text-cloud placeholder:text-mist/60 md:text-[15px]',
    'transition-[border-color,box-shadow] duration-200 ease-out',
    'focus:outline-none focus:ring-4',
    hasError ?
    'border-[#FF8A8A]/70 focus:border-[#FF8A8A] focus:ring-[#FF8A8A]/15' :
    'border-ink-line hover:border-mist/40 focus:border-electric focus:ring-electric/20'
  );
}