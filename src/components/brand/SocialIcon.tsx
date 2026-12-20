import React from 'react';
import { cn } from '../../utils/cn';

interface SocialIconProps {
  label: string;
  className?: string;
}

/** Official brand colour for each network, tuned to stay visible on the dark background. */
const brandColor: Record<string, string> = {
  Facebook: 'text-[#1877F2]',
  Instagram: 'text-[#E4405F]',
  X: 'text-cloud',
  LinkedIn: 'text-[#0A66C2]',
  Behance: 'text-[#1769FF]',
  Dribbble: 'text-[#EA4C89]'
};

/** Brand mark for a social network, drawn in its official colour. Renders nothing for unknown networks. */
export function SocialIcon({ label, className = 'h-4 w-4' }: SocialIconProps) {
  const classes = cn('shrink-0', brandColor[label], className);

  switch (label) {
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" className={classes} fill="currentColor" aria-hidden="true">
          <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z" />
        </svg>);

    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" className={classes} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
        </svg>);

    case 'X':
      return (
        <svg viewBox="0 0 24 24" className={classes} fill="currentColor" aria-hidden="true">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>);

    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" className={classes} fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
        </svg>);

    case 'Behance':
      return (
        <svg viewBox="0 0 24 24" className={classes} fill="currentColor" aria-hidden="true">
          <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007Zm9.999 12.162c.44.428 1.073.643 1.894.643.59 0 1.1-.148 1.53-.447.424-.29.68-.61.78-.94h2.588c-.403 1.28-1.048 2.2-1.9 2.75-.85.56-1.884.83-3.08.83-.837 0-1.584-.13-2.272-.4-.673-.27-1.24-.65-1.72-1.14-.464-.49-.823-1.08-1.077-1.77-.253-.69-.373-1.45-.373-2.27 0-.803.135-1.54.403-2.23.27-.7.644-1.28 1.12-1.79.495-.51 1.063-.895 1.736-1.194s1.4-.433 2.22-.433c.91 0 1.69.164 2.38.523.67.34 1.22.82 1.66 1.4.44.586.75 1.26.94 2.02.19.75.25 1.54.21 2.38h-7.69c0 .84.28 1.632.71 2.065l-.08.03ZM6.7 16.715c.317 0 .62-.03.906-.093.29-.06.548-.165.763-.3.21-.135.39-.328.52-.583.13-.24.19-.57.19-.96 0-.75-.22-1.29-.64-1.62-.43-.32-.99-.48-1.69-.48H3.24v4.05H6.7v-.017Zm13.607-5.65c-.352-.385-.94-.592-1.657-.592-.468 0-.855.074-1.166.238-.302.157-.55.355-.74.59-.19.24-.317.49-.392.761-.075.26-.12.5-.135.71h4.762c-.07-.75-.33-1.3-.68-1.7l.008-.007ZM6.52 10.45c.574 0 1.05-.135 1.425-.41.374-.27.554-.72.554-1.338 0-.344-.06-.629-.18-.85-.13-.22-.3-.39-.5-.52-.21-.124-.45-.21-.72-.26-.27-.054-.56-.075-.84-.075H3.23v3.45h3.29Zm9.04-3.97h5.95v1.43h-5.95V6.48Z" />
        </svg>);

    case 'Dribbble':
      return (
        <svg viewBox="0 0 24 24" className={classes} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
          <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
          <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
        </svg>);

    default:
      return null;
  }
}