import React from 'react';
import { cn } from '../../utils/cn';

export const ASSISTANT_IMAGE = "/futuristic-robot-listening-music-headphones.jpg";


interface AssistantAvatarProps {
  className?: string;
  /** Show the saffron "online" dot. */
  online?: boolean;
}

/** Circular crop of the Ink AI portrait, framed on the face and headphones. */
export function AssistantAvatar({ className, online = false }: AssistantAvatarProps) {
  return (
    <span className={cn('relative block shrink-0 rounded-full bg-brand-gradient p-[2px]', className)} aria-hidden="true">
      <span
        className="block h-full w-full rounded-full bg-ink"
        style={{
          backgroundImage: `url(${ASSISTANT_IMAGE})`,
          backgroundSize: '210% auto',
          backgroundPosition: '62% 34%',
          backgroundRepeat: 'no-repeat'
        }} />
      
      {online &&
      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-ink-2 bg-cyan" />
      }
    </span>);

}