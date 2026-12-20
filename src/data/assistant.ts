import type { NavItem } from '../types/content';

export interface AssistantReply {
  text: string;
  links?: NavItem[];
  suggestions?: string[];
}

export const assistantWelcome =
'Hi! Welcome to INK IT SOLUTION. How can we help you grow your business today?';

export const quickQuestions = [
'Explore Our Services',
'I Need Digital Marketing',
'I Need a Website or App',
'I Want AI Solutions',
'Get a Project Quote'];


/** Scripted replies for the demo assistant — no AI backend is connected. */
export const scriptedReplies: Record<string, AssistantReply> = {
  services: {
    text: 'We help businesses grow, create, and innovate: social media marketing, SEO, paid advertising, UX/UI design, graphic design and branding, and AI-powered solutions.',
    links: [{ label: 'View all services', to: '/services' }],
    suggestions: ['I Need Digital Marketing', 'Get a Project Quote']
  },
  marketing: {
    text: 'Absolutely. We can help with social media marketing, SEO, and Meta & Google advertising. Most growth plans combine two of these. Where would you like to start?',
    links: [
    { label: 'Social Media Marketing', to: '/services/social-media-marketing' },
    { label: 'SEO & Organic Growth', to: '/services/seo' },
    { label: 'Paid Advertising', to: '/services/paid-advertising' }],

    suggestions: ['Get a Project Quote']
  },
  build: {
    text: 'We design websites and apps today — UX/UI, prototypes, and design systems. Full web and app development is part of our next expansion phase, and we are happy to scope your project now.',
    links: [
    { label: 'UX/UI Design', to: '/services/ux-ui-design' },
    { label: 'Request a quote', to: '/quote?service=Website%20Development' }],

    suggestions: ['Get a Project Quote']
  },
  ai: {
    text: 'AI is the technology layer behind everything we do. We help businesses introduce AI-powered workflows, integrations, and automation — one practical step at a time.',
    links: [
    { label: 'Explore AI Solutions', to: '/ai-solutions' },
    { label: 'Book an AI consultation', to: '/quote?service=AI%20Solutions' }]

  },
  quote: {
    text: 'Great! Our project inquiry form takes about two minutes. Tell us about your goals and budget, and the team will reply within one business day.',
    links: [{ label: 'Open the quote form', to: '/quote' }]
  },
  design: {
    text: 'Our creative team handles brand identity, logos, social media creatives, and marketing graphics — all designed as one consistent system.',
    links: [{ label: 'Graphic Design & Branding', to: '/services/graphic-design' }],
    suggestions: ['Get a Project Quote']
  },
  pricing: {
    text: 'Pricing depends on scope. Share your goals and an estimated budget in the quote form, and we will recommend the best-fit plan.',
    links: [{ label: 'Get a quote', to: '/quote' }]
  },
  human: {
    text: 'Of course — you can reach the team directly through the contact page or WhatsApp.',
    links: [{ label: 'Contact the team', to: '/contact' }]
  },
  fallback: {
    text: 'I am a scripted demo assistant, so I can only answer common questions. Our team can help with anything else.',
    links: [{ label: 'Contact the team', to: '/contact' }],
    suggestions: ['Explore Our Services', 'Get a Project Quote']
  }
};

/** Keyword routing for typed messages. Order matters: first match wins. */
export const replyKeywords: {key: keyof typeof scriptedReplies;words: string[];}[] = [
{ key: 'quote', words: ['quote', 'proposal', 'start a project', 'hire'] },
{ key: 'pricing', words: ['price', 'pricing', 'cost', 'budget', 'how much'] },
{ key: 'human', words: ['human', 'person', 'call', 'talk', 'contact', 'whatsapp', 'email'] },
{ key: 'ai', words: ['ai', 'automation', 'automate', 'artificial', 'chatbot', 'intelligent'] },
{ key: 'build', words: ['website', 'web', 'app', 'develop', 'platform', 'software'] },
{ key: 'design', words: ['logo', 'brand', 'graphic', 'design', 'creative'] },
{ key: 'marketing', words: ['marketing', 'social', 'seo', 'ads', 'facebook', 'instagram', 'google', 'grow', 'growth'] },
{ key: 'services', words: ['service', 'what do you do', 'offer'] }];


export const quickQuestionKeys: Record<string, keyof typeof scriptedReplies> = {
  'Explore Our Services': 'services',
  'I Need Digital Marketing': 'marketing',
  'I Need a Website or App': 'build',
  'I Want AI Solutions': 'ai',
  'Get a Project Quote': 'quote'
};