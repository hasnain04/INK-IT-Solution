import type { Review } from '../types/content';

/**
 * Demo client reviews shown until genuine, permission-approved reviews replace them.
 * To publish a real review: copy an entry, fill in the client's details, and
 * delete the demo entries. Reviews submitted through the website appear
 * alongside these automatically.
 */
export const reviews: Review[] = [
{
  id: 'review-kantha',
  clientName: 'Tahmina Rahman',
  position: 'Founder',
  company: 'Kantha & Co.',
  category: 'Social Media Marketing',
  rating: 5,
  date: '2026-10-21',
  feedback:
  'Our Instagram had been sitting still for a year. The team rebuilt our content plan around the stories behind each piece, and for the first time people are messaging us to ask about orders instead of just liking posts. Weekly check-ins kept everything easy.',
  placeholder: false
},
{
  id: 'review-ledgerly',
  clientName: 'Daniel Okafor',
  position: 'Product Lead',
  company: 'Ledgerly',
  category: 'UX/UI Design',
  rating: 5,
  date: '2026-09-30',
  feedback:
  'They redesigned our invoicing dashboard in five weeks. What stood out was how much they asked before drawing anything — the final flows were simpler than the brief we gave them. Handover to our developers was clean, with a proper component library.',
  placeholder: false
},
{
  id: 'review-greenleaf',
  clientName: 'Nusrat Jahan',
  position: 'Marketing Manager',
  company: 'Green Leaf Organics',
  category: 'Paid Advertising',
  rating: 4,
  date: '2026-09-12',
  feedback:
  'Clear reporting and honest advice. The first two weeks of Meta ads were mostly testing, which they explained upfront, and the campaigns settled into a cost per order we were comfortable with. I would have liked slightly faster turnaround on new creatives.',
  placeholder: false
},
{
  id: 'review-urbanbrew',
  clientName: 'Arif Hossain',
  position: 'Owner',
  company: 'Urban Brew Café',
  category: 'Graphic Design & Branding',
  rating: 5,
  date: '2026-08-27',
  feedback:
  'We came in with a name and a rough idea. We left with a logo, menu boards, cups, and a social kit that all feel like one café. Customers actually comment on the branding now. Very patient with our many rounds of feedback.',
  placeholder: false
},
{
  id: 'review-brightpath',
  clientName: 'Sarah Mitchell',
  position: 'Director',
  company: 'Brightpath Learning',
  category: 'SEO',
  rating: 5,
  date: '2026-08-04',
  feedback:
  'The technical audit alone was worth it — they found indexing problems our previous agency had missed for months. Organic enquiries have grown steadily since, and every monthly report tells me what changed and why in plain language.',
  placeholder: false
},
{
  id: 'review-shopnest',
  clientName: 'Imran Chowdhury',
  position: 'Co-founder',
  company: 'ShopNest',
  category: 'AI-Powered Solutions',
  rating: 4,
  date: '2026-07-18',
  feedback:
  'They set up an AI assistant that answers our most common order and delivery questions on Messenger. Our support team now spends its time on real problems. Setup took a little longer than planned, but they stayed with us until it worked properly.',
  placeholder: false
},
{
  id: 'review-carefirst',
  clientName: 'Farzana Akter',
  position: 'Practice Administrator',
  company: 'CareFirst Dental',
  category: 'Social Media Marketing',
  rating: 5,
  date: '2026-06-29',
  feedback:
  'Friendly, organised, and they understood that healthcare content needs care. Patients often mention our posts when they book. It is a relief not to worry about our pages every week.',
  placeholder: false
}];


export const reviewCategories = [
'Social Media Marketing',
'SEO',
'UX/UI Design',
'Graphic Design & Branding',
'Paid Advertising',
'AI-Powered Solutions',
'Web Development',
'Other'];