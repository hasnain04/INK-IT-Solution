import { useEffect, useState } from 'react';

/** Subscribes to a CSS media query. Returns false during the first render on the server. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
  typeof window === 'undefined' ? false : window.matchMedia(query).matches
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);

  return matches;
}

/** Phone layout — matches Tailwind's below-`md` range. */
export function useIsPhone() {
  return useMediaQuery('(max-width: 767px)');
}