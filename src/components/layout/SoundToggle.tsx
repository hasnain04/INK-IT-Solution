import React from 'react';
import { VolumeXIcon } from 'lucide-react';
import { useSound } from '../../contexts/SoundContext';
import { cn } from '../../utils/cn';

const bars = [0.55, 1, 0.7, 0.9];

/**
 * Small floating mute / unmute control for the background music.
 * Bars animate whenever music is on — from the moment the site loads.
 * Click sounds are independent and stay on.
 */
export function SoundToggle() {
  const { enabled, toggle } = useSound();
  const label = enabled ? 'Mute background music' : 'Unmute background music';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={label}
      title={label}
      data-sound-toggle
      className={cn(
        'flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border bg-ink-2/90 backdrop-blur',
        'transition-[border-color,color,transform] duration-150 ease-out active:scale-[0.95]',
        enabled ? 'border-electric/50 text-cyan hover:border-electric' : 'border-ink-line text-mist hover:border-electric/60 hover:text-cloud'
      )}>
      
      {enabled ?
      <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
          {bars.map((height, index) =>
        <span
          key={index}
          className="sound-bar sound-bar-live block w-[3px] rounded-full bg-current"
          style={{ height: `${height * 100}%`, animationDelay: `${index * 0.14}s` }} />

        )}
        </span> :

      <VolumeXIcon className="h-[18px] w-[18px]" aria-hidden="true" />
      }
    </button>);

}