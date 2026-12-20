import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

type Variant = 'primary' | 'secondary' | 'secondaryLight' | 'white';
type Size = 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** Internal route. */
  to?: string;
  /** External URL — opens in a new tab. */
  href?: string;
  trailingIcon?: React.ReactNode;
}

const variants: Record<Variant, string> = {
  primary: 'bg-brand-gradient text-umber font-semibold shadow-glow hover:brightness-110',
  secondary: 'border border-electric/40 text-cloud hover:border-electric hover:bg-electric/[0.08]',
  secondaryLight: 'border border-electric-deep/40 text-umber hover:border-electric-deep hover:bg-white',
  white: 'bg-white text-ink hover:bg-cloud'
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-[52px] px-7 text-[15px]'
};

export function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  trailingIcon,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = cn(
    'group/button inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium',
    'transition-[background-color,border-color,color,transform,filter] duration-200 ease-out active:scale-[0.98]',
    'disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className
  );

  const content =
  <>
      {children}
      {trailingIcon &&
    <span className="transition-transform duration-200 ease-out group-hover/button:translate-x-0.5 group-hover/button:-translate-y-px">
          {trailingIcon}
        </span>
    }
    </>;


  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>);

  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {content}
      </a>);

  }
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>);

}