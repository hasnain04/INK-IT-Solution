import type { Project, ProjectCategory } from '../types/content';

export const projectFilters: ('All Projects' | ProjectCategory)[] = [
'All Projects',
'Digital Marketing',
'UX/UI Design',
'Branding',
'Web Design',
'AI & Technology'];


/**
 * Portfolio. Every entry is a self-initiated concept until real client work is
 * published — concepts describe intended outcomes, never fabricated results.
 */
export const projects: Project[] = [
{
  slug: 'flowdesk-ai-automation',
  title: 'Flowdesk',
  industry: 'Startups & SaaS',
  category: 'AI & Technology',
  services: ['AI Workflows', 'Dashboard Design'],
  summary:
  'A visual workspace where operations teams design, run, and monitor AI-powered workflows without writing code.',
  image: "/3fdaa235-8b34-4637-ae48-16f8265ebb10.jpg",
  type: 'Concept project',
  challenge:
  'Small operations teams want to automate repetitive work with AI, but most tools assume engineering skills and hide what the automation is actually doing.',
  solution: [
  'A node-based canvas that shows every step of a workflow, including where AI is involved.',
  'Human review checkpoints that can be added to any step with one click.',
  'A run history that explains each decision in plain language.'],

  outcome:
  'Designed to make automation understandable and trustworthy for non-technical teams, so they can adopt AI with confidence.'
},
{
  slug: 'lumen-health-patient-app',
  title: 'Lumen Health',
  industry: 'Healthcare',
  category: 'UX/UI Design',
  services: ['Mobile App Design', 'Prototyping'],
  summary:
  'A calm, accessible patient app for booking appointments, managing prescriptions, and following a care timeline.',
  image: "/0fc970ae-672a-4264-9932-ff3a52a9e3c5.jpg",
  type: 'Concept project',
  challenge:
  'Patients juggle phone calls, paper reminders, and several portals to manage simple parts of their care.',
  solution: [
  'A single timeline that brings appointments, prescriptions, and results together.',
  'Large type, high contrast, and simple language designed with older patients in mind.',
  'Booking in three steps, with clear confirmation at every stage.'],

  outcome:
  'Intended to reduce booking friction and missed appointments while making care information easier to understand.'
},
{
  slug: 'northwind-market-social-campaign',
  title: 'Northwind Market',
  industry: 'eCommerce & Retail',
  category: 'Digital Marketing',
  services: ['Social Media Marketing', 'Content Strategy'],
  summary:
  'A social content system and launch campaign for a home goods store moving from marketplaces to its own online shop.',
  image: "/e5d5d0a9-ddd5-4e6c-8274-f886ec54ecbe.jpg",
  type: 'Concept project',
  challenge:
  'The brand relied on marketplaces and had no recognizable presence of its own on Instagram or Facebook.',
  solution: [
  'Three content pillars built around craft, home styling, and customer stories.',
  'A reusable grid of post and story templates for consistent publishing.',
  'A phased launch plan combining organic content with targeted Meta campaigns.'],

  outcome:
  'Designed to give the brand a recognizable voice and a repeatable content rhythm that drives visitors to its own store.'
},
{
  slug: 'atlas-realty-website',
  title: 'Atlas Realty',
  industry: 'Real Estate',
  category: 'Web Design',
  services: ['Website Design', 'UX/UI Design'],
  summary:
  'An editorial property website that lets architecture and photography lead, with search that stays out of the way.',
  image: "/23a50e3a-9432-40b1-b4c9-8dc5a8fabc9d.jpg",
  type: 'Concept project',
  challenge:
  'Premium properties were presented in the same cluttered listing format as every other agency, undermining their value.',
  solution: [
  'Full-bleed photography and generous typography for each property story.',
  'A focused search with only the filters buyers actually use.',
  'Viewing requests designed as a short, guided conversation.'],

  outcome:
  'Intended to position the agency as a premium specialist and turn browsing into qualified viewing requests.'
},
{
  slug: 'lumina-learning-brand-identity',
  title: 'Lumina Learning',
  industry: 'Education & EdTech',
  category: 'Branding',
  services: ['Brand Identity', 'Brand Guidelines'],
  summary:
  'A warm, confident identity for an online learning platform, from logo mark to app icon and printed materials.',
  image: "/e1fb4cdf-b166-4056-901a-2f1d9c4e5a2d.jpg",
  type: 'Concept project',
  challenge:
  'The platform needed to feel trustworthy to parents while still appealing to the students using it every day.',
  solution: [
  'An owl mark that reads as both wise and friendly at every size.',
  'Indigo and warm yellow palette balancing credibility with energy.',
  'A compact guideline covering digital, print, and merchandise.'],

  outcome:
  'Designed to give the platform a consistent, recognizable identity across its app, website, and classroom materials.'
},
{
  slug: 'orbit-saas-analytics',
  title: 'Orbit Analytics',
  industry: 'Startups & SaaS',
  category: 'UX/UI Design',
  services: ['SaaS Platform Design', 'Design Systems'],
  summary:
  'A clear analytics dashboard and component system for a SaaS product serving growing online businesses.',
  image: "/fa96e36c-ed01-4e1f-afab-5e77418f1a66.jpg",
  type: 'Concept project',
  challenge:
  'Customers were overwhelmed by dozens of equally weighted charts and could not find the few numbers that mattered.',
  solution: [
  'A dashboard hierarchy that leads with three key metrics and defers the rest.',
  'A responsive layout shared across desktop and tablet.',
  'A design system with documented components for the product team.'],

  outcome:
  'Intended to help customers understand their performance in seconds and give the product team a scalable foundation.'
}];