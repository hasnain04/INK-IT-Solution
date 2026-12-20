import { useEffect } from 'react';

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/** Unique title, description, and Open Graph tags for each page. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const fullTitle = title === 'Home' ? 'INK IT Solution — Innovation, Newness, Key to Success.' : `${title} | INK IT Solution`;
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', 'INK IT Solution');
    setMeta('name', 'twitter:card', 'summary_large_image');
  }, [title, description]);
}