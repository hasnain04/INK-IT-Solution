import { team } from './team';
import { projects } from './projects';
import type { GalleryCategory, GalleryItem } from '../types/content';

export const galleryCategories: ('All' | GalleryCategory)[] = [
'All',
'Team & People',
'Office & Work Environment',
'Events & Activities',
'Behind the Scenes',
'Creative Work & Projects'];


/** Natural aspect ratios of the uploaded team photographs, in team order. */
const portraitRatios = [0.8, 1, 0.83, 0.75, 1, 1, 0.94];

/**
 * Gallery photos. Only real photography belongs here — office, event, and
 * behind-the-scenes categories stay empty until genuine photos are added.
 * Add an entry with `{ id, src, alt, caption, category, ratio }`.
 */
export const galleryItems: GalleryItem[] = [
...team.map((member, index) => ({
  id: `team-${member.slug}`,
  src: member.photo,
  alt: `${member.name}, ${member.role} at INK IT Solution`,
  caption: `${member.name} · ${member.roleShort}`,
  category: 'Team & People' as const,
  ratio: portraitRatios[index] ?? 0.8,
  objectPosition: member.photoPosition
})),
...projects.map((project, index) => ({
  id: `work-${project.slug}`,
  src: project.image,
  alt: `${project.title} — ${project.summary}`,
  caption: `${project.title} · ${project.type}`,
  category: 'Creative Work & Projects' as const,
  ratio: index % 3 === 1 ? 1 : 4 / 3
}))];