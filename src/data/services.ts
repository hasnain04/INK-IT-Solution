import {
  BrainCircuitIcon,
  CodeIcon,
  LayoutTemplateIcon,
  MegaphoneIcon,
  PenToolIcon,
  SearchIcon,
  SmartphoneIcon,
  TargetIcon,
  WorkflowIcon } from
'lucide-react';
import type { ExpansionService, Service } from '../types/content';

export const services: Service[] = [
{
  slug: 'social-media-marketing',
  title: 'Social Media Marketing',
  icon: MegaphoneIcon,
  description:
  'Build your brand, connect with your audience, and grow your digital presence through strategic social media marketing.',
  highlights: [
  'Social Media Strategy',
  'Facebook & Instagram Management',
  'Content Planning',
  'Social Media Campaigns',
  'Audience Engagement',
  'Page Growth'],

  heroTitle: 'Turn Your Social Presence Into Business Growth.',
  heroText:
  'Strategy, content, and campaigns that turn followers into customers — planned with research and refined with AI-assisted audience insights.',
  platforms: ['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'YouTube', 'X'],
  focusAreas: [
  {
    title: 'Content & Creative Strategy',
    text: 'A content system built around your audience: pillars, formats, tone of voice, and a calendar your team can actually keep up with.'
  },
  {
    title: 'Paid Campaign Management',
    text: 'Boosts and campaigns planned around clear goals — reach, engagement, or leads — with budgets that are monitored and adjusted.'
  },
  {
    title: 'Reporting & Performance Tracking',
    text: 'Plain-language monthly reports that explain what moved, why it moved, and what we will change next.'
  }],

  deliverables: [
  'Monthly content calendar',
  'Platform-ready post and story creatives',
  'Community and inbox management',
  'Campaign setup and monitoring',
  'Monthly performance report'],

  faqs: [
  {
    question: 'Which platforms do you manage?',
    answer:
    'We focus on Facebook and Instagram, and also plan content for LinkedIn, TikTok, and YouTube depending on where your audience spends time.'
  },
  {
    question: 'Do you create the content as well?',
    answer:
    'Yes. Strategy, copywriting, and design are handled in-house, so posts stay consistent with your brand.'
  },
  {
    question: 'How soon should I expect to see progress?',
    answer:
    'Engagement usually responds within the first month; sustainable audience growth is built over three to six months of consistent publishing.'
  }],

  ctaLabel: 'Get a Marketing Strategy',
  inquiryOption: 'Social Media Marketing',
  workCategory: 'Digital Marketing'
},
{
  slug: 'seo',
  title: 'SEO & Organic Growth',
  icon: SearchIcon,
  description:
  'Improve your online visibility, attract relevant visitors, and establish long-term organic growth.',
  highlights: [
  'Keyword Research',
  'On-Page SEO',
  'Technical SEO',
  'Off-Page SEO',
  'Website SEO Audits',
  'Content Optimization'],

  heroTitle: 'Be Found by the People Already Searching for You.',
  heroText:
  'Technical foundations, content, and authority-building that compound over time — guided by AI-powered search and competitor analysis.',
  focusAreas: [
  {
    title: 'Technical Foundations',
    text: 'Site speed, indexing, structured data, and crawl health fixed first, so every piece of content has a fair chance to rank.'
  },
  {
    title: 'Search-Led Content',
    text: 'Topics chosen from real search demand and intent, then written and optimized to answer what people are actually asking.'
  },
  {
    title: 'Reporting & Visibility Tracking',
    text: 'Rankings, organic traffic, and conversions tracked together so progress is measured in business terms, not just positions.'
  }],

  deliverables: [
  'Full website SEO audit',
  'Keyword and competitor research',
  'On-page optimization plan',
  'Technical fixes checklist',
  'Monthly visibility report'],

  faqs: [
  {
    question: 'How long does SEO take to work?',
    answer:
    'Technical fixes can show impact within weeks. Meaningful organic growth typically builds over three to six months.'
  },
  {
    question: 'Do you guarantee first-page rankings?',
    answer:
    'No honest agency can. We commit to a transparent process and report clearly on what is improving.'
  },
  {
    question: 'Can you work on an existing website?',
    answer:
    'Yes. Most engagements start with an audit of your current site before any new content is created.'
  }],

  ctaLabel: 'Get an SEO Audit',
  inquiryOption: 'SEO',
  workCategory: 'Digital Marketing'
},
{
  slug: 'ux-ui-design',
  title: 'UX/UI Design',
  icon: LayoutTemplateIcon,
  description:
  'Transform complex ideas into intuitive, beautiful, and user-centered digital experiences.',
  highlights: [
  'Website UI/UX Design',
  'Mobile App Design',
  'SaaS Platform Design',
  'Dashboard Design',
  'Wireframing',
  'Prototyping',
  'Design Systems'],

  heroTitle: 'Design That Makes Complex Things Feel Simple.',
  heroText:
  'Research-led interface design for websites, apps, and SaaS platforms — from first wireframe to a design system your developers can build from.',
  focusAreas: [
  {
    title: 'Research & Structure',
    text: 'User flows, information architecture, and wireframes that solve the problem before any visual polish is applied.'
  },
  {
    title: 'Interface & Prototyping',
    text: 'High-fidelity screens and clickable prototypes you can test with real users and share with stakeholders.'
  },
  {
    title: 'Design Systems & Handoff',
    text: 'Reusable components, tokens, and documentation so the product stays consistent as it grows.'
  }],

  deliverables: [
  'User flows and wireframes',
  'High-fidelity UI in Figma',
  'Interactive prototype',
  'Component library and design tokens',
  'Developer handoff documentation'],

  faqs: [
  {
    question: 'Which tools do you design in?',
    answer: 'Figma for design and prototyping, with AI-assisted tools used for research synthesis and ideation.'
  },
  {
    question: 'Can you redesign an existing product?',
    answer:
    'Yes. We start by reviewing how the current product is used, then prioritize the changes with the most impact.'
  },
  {
    question: 'Do you also build what you design?',
    answer:
    'Development is part of our next phase. Today we deliver build-ready files and can work alongside your developers.'
  }],

  ctaLabel: 'Start a Design Project',
  inquiryOption: 'UX/UI Design',
  workCategory: 'UX/UI Design'
},
{
  slug: 'graphic-design',
  title: 'Graphic Design & Branding',
  icon: PenToolIcon,
  description:
  'Build a recognizable visual identity and create compelling designs that make your brand stand out.',
  highlights: [
  'Brand Identity',
  'Logo Design',
  'Social Media Creatives',
  'Marketing Banners',
  'Promotional Graphics',
  'Brand Guidelines'],

  heroTitle: 'A Brand People Recognize Before They Read the Name.',
  heroText:
  'Identity systems and marketing design that stay consistent from your logo to your last social post.',
  focusAreas: [
  {
    title: 'Brand Identity',
    text: 'Logo, color, typography, and visual language developed from your positioning — not from a template.'
  },
  {
    title: 'Marketing Creatives',
    text: 'Social posts, banners, and campaign graphics designed as a family, so every touchpoint reinforces the brand.'
  },
  {
    title: 'Brand Guidelines',
    text: 'A clear guide that lets your team and partners use the brand correctly without guesswork.'
  }],

  deliverables: [
  'Logo and identity system',
  'Color and typography palette',
  'Social media templates',
  'Marketing and print assets',
  'Brand guidelines document'],

  faqs: [
  {
    question: 'How many logo concepts will I see?',
    answer: 'Typically two or three distinct directions, then refinement rounds on the one you choose.'
  },
  {
    question: 'Can you refresh an existing brand?',
    answer: 'Yes — we often evolve an existing identity rather than replacing it, to protect recognition.'
  },
  {
    question: 'Will I own the final files?',
    answer: 'Yes. You receive all source and export files with full ownership once the project is complete.'
  }],

  ctaLabel: 'Start a Branding Project',
  inquiryOption: 'Graphic Design',
  workCategory: 'Branding'
},
{
  slug: 'paid-advertising',
  title: 'Paid Advertising',
  icon: TargetIcon,
  description:
  'Reach the right audience, generate qualified leads, and improve campaign performance through strategic advertising.',
  highlights: [
  'Meta Ads',
  'Facebook & Instagram Ads',
  'Google Ads',
  'Campaign Management',
  'Audience Targeting',
  'Retargeting',
  'Performance Optimization'],

  heroTitle: 'Advertising That Earns Its Budget.',
  heroText:
  'Meta and Google campaigns built around a clear goal, targeted with care, and optimized with AI-powered performance insights.',
  platforms: ['Meta Ads', 'Facebook', 'Instagram', 'Google Search', 'Google Display', 'YouTube'],
  focusAreas: [
  {
    title: 'Campaign Strategy',
    text: 'Objectives, audiences, and budgets planned before launch so every campaign has a measurable purpose.'
  },
  {
    title: 'Creative & Targeting',
    text: 'Ad creatives and audience segments tested side by side to find the combinations that perform.'
  },
  {
    title: 'Optimization & Reporting',
    text: 'Ongoing bid, budget, and creative adjustments, reported clearly against the goals we agreed.'
  }],

  deliverables: [
  'Campaign strategy and structure',
  'Ad creatives and copy variations',
  'Audience and retargeting setup',
  'Conversion tracking setup',
  'Weekly optimization and monthly report'],

  faqs: [
  {
    question: 'What budget do I need to start?',
    answer:
    'Campaigns can start small. We recommend a budget that allows enough data to learn from, and scale once results are clear.'
  },
  {
    question: 'Is the ad spend included in your fee?',
    answer: 'No. Ad spend is paid directly to Meta or Google; our fee covers strategy, creative, and management.'
  },
  {
    question: 'Can you take over existing ad accounts?',
    answer: 'Yes. We start with an account review and keep anything that is already working.'
  }],

  ctaLabel: 'Plan a Campaign',
  inquiryOption: 'Meta Ads & Google Ads',
  workCategory: 'Digital Marketing'
},
{
  slug: 'web-development',
  title: 'Web Development',
  icon: CodeIcon,
  description:
  'Fast, secure, and responsive websites and web applications — built to represent your brand and grow your business.',
  highlights: [
  'Business & Corporate Websites',
  'eCommerce Stores',
  'Web Applications',
  'Landing Pages',
  'CMS & Admin Panels',
  'Speed & SEO Optimisation'],

  heroTitle: 'Websites That Work as Hard as You Do.',
  heroText:
  'From business websites to full web applications — designed around your users, built with modern technology, and optimised for speed, search, and every screen size.',
  platforms: ['React', 'Next.js', 'Node.js', 'Laravel', 'WordPress', 'Shopify'],
  focusAreas: [
  {
    title: 'Planning & Architecture',
    text: 'We map your pages, features, and content first, then choose the right technology for your budget and growth plans.'
  },
  {
    title: 'Design & Development',
    text: 'Pixel-accurate, responsive front ends connected to secure back ends, admin panels, and the integrations your business needs.'
  },
  {
    title: 'Launch & Support',
    text: 'Testing, hosting setup, domain and SSL, analytics, and ongoing maintenance so your site stays fast and secure.'
  }],

  deliverables: [
  'Sitemap and feature scope',
  'Responsive website or web app',
  'Admin panel / content management',
  'Speed, SEO, and security setup',
  'Launch, training, and support'],

  faqs: [
  {
    question: 'How long does a website take?',
    answer:
    'A business website usually takes 2–4 weeks. eCommerce stores and custom web applications are scoped individually, typically 4–12 weeks.'
  },
  {
    question: 'Will I be able to update the website myself?',
    answer: 'Yes. We set up an easy admin panel or CMS and show your team how to update content, products, and pages.'
  },
  {
    question: 'Do you provide hosting and domain?',
    answer: 'We can set up hosting, domain, and email for you, or deploy to accounts you already own.'
  }],

  ctaLabel: 'Start Your Website',
  inquiryOption: 'Web Development',
  workCategory: 'Web Design'
},
{
  slug: 'app-development',
  title: 'App Development',
  icon: SmartphoneIcon,
  description:
  'Android, iOS, and cross-platform mobile apps — designed for real users and built to perform.',
  highlights: [
  'Android Apps',
  'iOS Apps',
  'Cross-Platform (Flutter / React Native)',
  'App UI/UX Design',
  'API & Backend Integration',
  'Play Store & App Store Publishing'],

  heroTitle: 'Put Your Business in Your Customers’ Pockets.',
  heroText:
  'Mobile apps planned around your users, designed with care, and engineered for speed and reliability — from first prototype to store launch.',
  platforms: ['Android', 'iOS', 'Flutter', 'React Native', 'Firebase'],
  focusAreas: [
  {
    title: 'Product & UX Planning',
    text: 'User flows, features, and clickable prototypes so you can see and test the app before development begins.'
  },
  {
    title: 'Development & Integration',
    text: 'Native-quality apps connected to secure back ends, payments, notifications, and the services your product needs.'
  },
  {
    title: 'Testing & Publishing',
    text: 'Device testing, performance tuning, and full support publishing to Google Play and the App Store.'
  }],

  deliverables: [
  'App flows and clickable prototype',
  'Android / iOS / cross-platform app',
  'Backend, API, and admin integration',
  'Testing on real devices',
  'Store publishing and post-launch support'],

  faqs: [
  {
    question: 'Should I build for Android, iOS, or both?',
    answer:
    'Most businesses start with a cross-platform app that runs on both. We recommend the best option based on your audience and budget.'
  },
  {
    question: 'Can I try the app before it is published?',
    answer: 'Yes. We share test builds (APK for Android) during development so you can use the app and give feedback.'
  },
  {
    question: 'Do you maintain the app after launch?',
    answer: 'Yes. We offer maintenance plans for updates, bug fixes, and new features.'
  }],

  ctaLabel: 'Plan Your App',
  inquiryOption: 'App Development',
  workCategory: 'AI & Technology'
},
{
  slug: 'ai-solutions',
  title: 'AI-Powered Solutions',
  icon: BrainCircuitIcon,
  description:
  'Explore intelligent technologies and AI-powered workflows that help businesses operate smarter and grow faster.',
  highlights: [
  'AI-Powered Workflows',
  'AI Integration',
  'Intelligent Automation',
  'AI-Assisted Creative Solutions',
  'Business Process Optimization'],

  heroTitle: 'Put Intelligence to Work Inside Your Business.',
  heroText:
  'Practical AI — workflows, integrations, and automation that save time and improve decisions, introduced one useful step at a time.',
  focusAreas: [
  {
    title: 'Opportunity Mapping',
    text: 'We review how your team works today and identify where AI can remove repetitive effort or improve quality.'
  },
  {
    title: 'Workflows & Integration',
    text: 'AI tools connected to the software you already use, with clear human checkpoints where judgement matters.'
  },
  {
    title: 'Adoption & Improvement',
    text: 'Team guidance and ongoing refinement, so the solution keeps delivering value after launch.'
  }],

  deliverables: [
  'AI opportunity assessment',
  'Workflow design and prototypes',
  'Tool and API integration plan',
  'Automation setup',
  'Team onboarding guide'],

  faqs: [
  {
    question: 'Do we need technical staff to use AI?',
    answer: 'No. We design workflows around the tools your team already knows and document every step.'
  },
  {
    question: 'Is our business data safe?',
    answer: 'We choose tools and configurations that respect your data policies, and never train public models on your data.'
  },
  {
    question: 'Can you build a custom AI application?',
    answer:
    'Custom AI products are part of our upcoming expansion. Today we start with integrations and automation, and scope larger builds with you.'
  }],

  ctaLabel: 'Book an AI Consultation',
  inquiryOption: 'AI Solutions',
  workCategory: 'AI & Technology'
}];


/** Phase 02 capabilities — shown as upcoming, never as current offerings. */
export const expansionServices: ExpansionService[] = [
{
  title: 'Business Automation',
  icon: WorkflowIcon,
  text: 'Workflow automation, intelligent systems, and process optimization.'
}];


export const serviceFaqs = [
{
  question: 'How does a project with INK IT Solution start?',
  answer:
  'With a free consultation. We learn about your business and goals, then send a proposal with scope, timeline, and pricing.'
},
{
  question: 'Do you work with small and growing businesses?',
  answer:
  'Yes. Many of our services are designed for businesses building their digital presence for the first time.'
},
{
  question: 'How do you use AI in your work?',
  answer:
  'AI supports research, analysis, and creative exploration. Strategy, creative judgement, and final quality always stay with our team.'
},
{
  question: 'Can I combine several services?',
  answer:
  'Absolutely. Branding, design, and marketing work best together, and we can plan them as one connected engagement.'
}];