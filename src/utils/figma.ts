/** Figma's official embed viewer — renders the real, live design file. */
export function figmaEmbedUrl(url: string) {
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
}