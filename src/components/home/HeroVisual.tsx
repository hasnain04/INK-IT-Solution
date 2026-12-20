import React from 'react';
import { cn } from '../../utils/cn';

const HERO_IMAGE = "/portrait-futuristic-female-humanoid-with-advanced-technology.jpg";


interface HeroVisualProps {
  /**
   * bleed  — desktop: fills the right side of the hero and dissolves leftwards behind the headline.
   * inline — phones/tablets: an edge-to-edge band beneath the hero copy.
   */
  layout: 'bleed' | 'inline';
  className?: string;
}

/**
 * Edges are faded with alpha masks (to transparent), not with colour overlays.
 * The hero background carries warm radial glows and a grid, so fading to a flat
 * colour leaves a visible seam; fading to transparency lets whatever is behind
 * show through, so the photo has no edge anywhere.
 *
 * Two nested masks (horizontal on the outer layer, vertical on the inner) multiply,
 * giving soft corners without needing mask-composite support.
 */
const MASKS = {
  bleed: {
    x: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.25) 8%, rgba(0,0,0,0.75) 18%, #000 28%, #000 88%, transparent 100%)',
    y: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 10%, #000 24%, #000 62%, rgba(0,0,0,0.45) 82%, transparent 100%)'
  },
  inline: {
    x: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.6) 8%, #000 22%, #000 78%, rgba(0,0,0,0.6) 92%, transparent 100%)',
    y: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.35) 12%, #000 32%, #000 54%, rgba(0,0,0,0.4) 78%, transparent 100%)'
  }
} as const;

function mask(value: string): React.CSSProperties {
  return { maskImage: value, WebkitMaskImage: value };
}

export function HeroVisual({ layout, className }: HeroVisualProps) {
  const m = MASKS[layout];

  return (
    <div className={cn('pointer-events-none', className)} style={mask(m.x)} aria-hidden="true">
      <div className="absolute inset-0" style={mask(m.y)}>
        <img
          src={HERO_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: layout === 'bleed' ? '30% 22%' : '40% 24%' }} />
        
        {/* Tone the photo's grey bokeh down to the site's warm near-black so it reads as one surface. */}
        <div
          className="absolute inset-0"
          style={{ background: layout === 'bleed' ? 'rgba(16,13,11,0.32)' : 'rgba(16,13,11,0.4)' }} />
        
        <div className="absolute inset-0 mix-blend-soft-light" style={{ background: 'rgba(242,106,33,0.18)' }} />
      </div>
    </div>);

}