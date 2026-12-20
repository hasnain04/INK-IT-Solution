import React from 'react';
import { Link } from 'react-router-dom';
import { company } from '../../data/company';
import { cn } from '../../utils/cn';

interface LogoProps {
  className?: string;
}

/**
 * The official logo file, shown as supplied: no recolouring or separate wordmark.
 * The artwork (iK mark + "INK IT Solution") sits inside a large black canvas with
 * decorative corner swooshes, so the frame shows only the artwork region of the
 * original file — the swooshes stay outside it.
 *
 * Artwork bounds in the 1672×941 source: x 140–1520, y 250–650.
 */
const SRC_W = 1672;
const SRC_H = 941;
const ART = { x: 140, y: 250, w: 1380, h: 400 };
const FRAME: React.CSSProperties = {
  aspectRatio: `${ART.w} / ${ART.h}`,
  backgroundImage: `url(${company.logo})`,
  backgroundSize: `${SRC_W / ART.w * 100}% auto`,
  backgroundPosition: `${ART.x / (SRC_W - ART.w) * 100}% ${ART.y / (SRC_H - ART.h) * 100}%`,
  backgroundRepeat: 'no-repeat'
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label={`${company.name} — home`}
      className={cn('inline-flex shrink-0 items-center', className)}>
      
      {/*
         The file's canvas is pure black, slightly darker than the site (#100D0B).
         Compositing with "lighten" over a site-coloured plate lets the site colour
         win wherever the canvas is darker, so the box disappears; the brighter
         logo artwork is untouched.
        */}
      <span className="isolate block bg-ink">
        <span
          role="img"
          aria-label={`${company.name} logo`}
          className="block h-10 mix-blend-lighten md:h-12"
          style={FRAME} />
        
      </span>
    </Link>);

}