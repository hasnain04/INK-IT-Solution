import { useEffect, useState } from 'react';

export interface ViewportInset {
  /** Height of the area actually visible above the on-screen keyboard. */
  height: number;
  /** Distance from the layout viewport's bottom edge to the visible area's bottom (keyboard height). */
  bottom: number;
}

/**
 * Tracks the visual viewport so bottom sheets can sit above the phone keyboard
 * instead of being covered by it (iOS Safari does not resize fixed elements).
 */
export function useVisualViewport(): ViewportInset {
  const [inset, setInset] = useState<ViewportInset>(() => ({
    height: typeof window === 'undefined' ? 0 : window.visualViewport?.height ?? window.innerHeight,
    bottom: 0
  }));

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () =>
    setInset({
      height: viewport.height,
      bottom: Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
    });
    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
    };
  }, []);

  return inset;
}

/** Inline style for a phone bottom sheet that stays above the keyboard. */
export function sheetStyle(inset: ViewportInset, maxRatio = 0.88): React.CSSProperties {
  if (typeof window === 'undefined' || !inset.height) return {};
  return {
    bottom: inset.bottom,
    height: Math.min(inset.height - 12, window.innerHeight * maxRatio)
  };
}