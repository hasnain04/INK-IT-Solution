import type { TeamMember } from '../types/content';

/**
 * INK IT Solution team.
 *
 * Everyone is presented equally as a member of the team — no ownership or
 * executive titles. `role` / `roleShort` hold each person's designation.
 *
 * Every field is editable. To add a portfolio, put the link first in
 * `portfolio` — e.g. { platform: 'Behance', url: 'https://www.behance.net/username' } —
 * and the member's "View Portfolio" button will open it. Leave the array empty
 * and the button shows "Coming soon" instead of a broken link.
 *
 * Intros and expertise are drafted only from each designation;
 * replace them with each member's own words before launch.
 */
export const team: TeamMember[] = [
{
  slug: 'hasnain-jarir',
  name: 'Hasnain Jarir',
  role: 'UX/UI & Interface Developer',
  roleShort: 'UX/UI & Interface Developer',
  photo: "/IMS_Food__Stationary_-_2026-09-16_-_1_1.png",
  photoPosition: '50% 30%',
  intro:
  'UX/UI and interface developer at INK IT Solution, designing user-centred experiences and building the interfaces behind them.',
  expertise: ['UX/UI Design', 'Interface Development'],
  portfolio: [{ platform: 'Website', url: 'https://hasnainhj.vercel.app/' }],
  socials: []
},
{
  slug: 'km-aminul-islam-rayhan',
  name: 'KM Aminul Islam Rayhan',
  role: 'Social Media Manager',
  roleShort: 'Social Media Manager',
  photo: "/file_000000005c3481fa95e4da7b38d0f856.png",
  photoPosition: '50% 18%',
  intro: 'Social media manager at INK IT Solution, planning content and growing audiences for client brands.',
  expertise: ['Social Media Management', 'Content Planning'],
  portfolio: [],
  socials: []
},
{
  slug: 'assaduzzaman-plabon',
  name: 'Assaduzzaman Plabon',
  role: 'Sr. Social Media Manager',
  roleShort: 'Sr. Social Media Manager',
  photo: "/703844504_2690415224678302_378901162638976816_n.jpg",
  photoPosition: '50% 20%',
  intro:
  'Senior social media manager at INK IT Solution, shaping social strategy and campaigns that turn followers into customers.',
  expertise: ['Social Media Strategy', 'Campaign Management'],
  portfolio: [],
  socials: []
},
{
  slug: 'fardin-ahmed-siam',
  name: 'Fardin Ahmed Siam',
  role: 'UX/UI & Interface Developer',
  roleShort: 'UX/UI & Interface Developer',
  photo: "/ba087df3-69ae-415d-b6ef-0f6be253b4eb.jpg",
  photoPosition: '50% 20%',
  intro:
  'UX/UI and interface developer at INK IT Solution, turning research and ideas into clear, usable digital products.',
  expertise: ['UX/UI Design', 'Interface Development'],
  portfolio: [],
  socials: []
},
{
  slug: 'achut-chandra-sharkar-john',
  name: 'Achut Chandra Sharkar John',
  role: 'Backend Developer',
  roleShort: 'Backend Developer',
  photo: "/495357409_1459044101921185_3163361872483382035_n.jpg",
  photoPosition: '50% 25%',
  intro: 'Backend developer at INK IT Solution, building the servers, databases, and APIs behind our web and app projects.',
  expertise: ['Backend Development', 'APIs & Databases'],
  portfolio: [],
  socials: []
},
{
  slug: 'ashikul-islam',
  name: 'Ashikul Islam',
  role: 'Backend Developer',
  roleShort: 'Backend Developer',
  photo: "/764821363_122149021317070449_450947684188716114_n.jpg",
  photoPosition: '50% 25%',
  intro: 'Backend developer at INK IT Solution, working on the server-side logic and data that keep our products running.',
  expertise: ['Backend Development', 'APIs & Databases'],
  portfolio: [],
  socials: []
},
{
  slug: 'dipongkor-m-marak',
  name: 'Dipongkor M Marak',
  role: 'Graphic Designer',
  roleShort: 'Graphic Designer',
  photo: "/894209292_4682944692030729_2134219740151328829_n.jpg",
  photoPosition: '55% 22%',
  intro: 'Graphic designer at INK IT Solution, creating brand identities, social creatives, and marketing visuals for clients.',
  expertise: ['Graphic Design', 'Brand Identity'],
  portfolio: [],
  socials: []
},
{
  slug: 'nahid-sultana-bonna',
  name: 'Nahid Sultana Bonna',
  role: 'Account Manager',
  roleShort: 'Account Manager',
  photo: "/Professional_Corporate_Portrait_with_INK_Branding.png",
  photoPosition: '56% 24%',
  intro: 'Account manager at INK IT Solution, looking after client relationships and keeping every project on track.',
  expertise: ['Account Management', 'Client Relations'],
  portfolio: [],
  socials: []
}];