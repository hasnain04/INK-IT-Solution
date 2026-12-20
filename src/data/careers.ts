import type { Department, Position, PositionLevel } from '../types/content';

/**
 * Open positions — managed by hand. All roles are entry-level:
 * a Junior position or a Paid Internship.
 *
 * To ADD a role, copy an entry below, give it a unique `slug`, and place it
 * ABOVE the Open Application (which must stay last).
 * To CLOSE a role, delete its entry. The Careers page, the About page and the
 * application form's position list all update automatically.
 *
 * Applications (with the CV attached) are emailed to company.email, with the
 * position and opportunity type in the subject line.
 */
const LOCATION = 'Remote / Hybrid';
const POSTED = '2026-12-18';

const junior = {
  type: 'Full-time',
  level: 'Junior',
  location: LOCATION,
  experience: '0–1 year',
  compensation: 'Monthly salary',
  postedOn: POSTED
} as const;

const intern = {
  type: 'Internship',
  level: 'Paid Internship',
  location: LOCATION,
  experience: 'Students & fresh graduates',
  compensation: 'Monthly stipend',
  duration: '3 months',
  postedOn: POSTED
} as const;

export const positions: Position[] = [
{
  ...junior,
  slug: 'junior-ux-ui-designer',
  title: 'Junior UX/UI Designer',
  department: 'Design',
  summary:
  'Design clear, user-centred screens for websites, mobile apps and dashboards alongside our UX/UI team.',
  responsibilities: [
  'Create wireframes, user flows and high-fidelity screens in Figma',
  'Turn feedback from the team and clients into improved designs',
  'Build and maintain reusable components and simple design systems',
  'Prepare clean, organised design files for developers'],

  requirements: [
  'A portfolio with at least 2–3 UX/UI projects (personal or academic projects are fine)',
  'Working knowledge of Figma',
  'Understanding of layout, typography, colour and basic usability',
  'Good communication in Bangla and English'],

  niceToHave: ['Basic prototyping or micro-interaction skills', 'Experience using AI tools in your design workflow'],
  portfolioRequired: true
},
{
  ...intern,
  slug: 'ux-ui-design-intern',
  title: 'UX/UI Design Intern',
  department: 'Design',
  summary:
  'Learn real product design by working on live projects with guidance from our UX/UI designers.',
  responsibilities: [
  'Support the team with wireframes, screen variations and research',
  'Recreate and improve existing screens to build your skills',
  'Join design reviews and apply feedback',
  'Help document components and design decisions'],

  requirements: [
  'Basic knowledge of Figma, or a willingness to learn it quickly',
  'Interest in apps, websites and how people use them',
  'At least a few design samples (class work or practice projects are welcome)',
  'Able to commit regular hours for the internship period'],

  portfolioRequired: true
},
{
  ...junior,
  slug: 'junior-frontend-developer',
  title: 'Junior Frontend Developer',
  department: 'Development',
  summary: 'Turn our designs into fast, responsive websites and web apps using modern frontend tools.',
  responsibilities: [
  'Build responsive pages and components from Figma designs',
  'Write clean HTML, CSS and JavaScript/TypeScript with React',
  'Connect interfaces to APIs and handle loading and error states',
  'Test across browsers and devices and fix layout issues'],

  requirements: [
  'Solid basics in HTML, CSS and JavaScript',
  'Some hands-on experience with React (projects or coursework)',
  'Familiarity with Git and GitHub',
  'A GitHub profile or live project links to share'],

  niceToHave: ['Tailwind CSS', 'TypeScript', 'Next.js or Vite'],
  portfolioRequired: true
},
{
  ...intern,
  slug: 'frontend-development-intern',
  title: 'Frontend Development Intern',
  department: 'Development',
  summary: 'Build real interface features with mentoring from our developers while you learn modern React.',
  responsibilities: [
  'Build small components and pages under guidance',
  'Fix layout and responsiveness issues',
  'Learn our code review process and Git workflow',
  'Help test features on desktop and mobile'],

  requirements: [
  'Basic HTML, CSS and JavaScript',
  'Some practice projects you can share (GitHub or live links)',
  'Eagerness to learn React',
  'Able to commit regular hours for the internship period'],

  portfolioRequired: true
},
{
  ...junior,
  slug: 'junior-backend-developer',
  title: 'Junior Backend Developer',
  department: 'Development',
  summary: 'Build the APIs, databases and server logic that power our websites and apps.',
  responsibilities: [
  'Build and maintain REST APIs',
  'Design and work with databases',
  'Implement authentication, validation and error handling',
  'Write clear documentation and help with deployments'],

  requirements: [
  'Knowledge of at least one backend stack (Node.js, PHP/Laravel, Python or similar)',
  'Understanding of SQL or NoSQL databases',
  'Familiarity with Git and GitHub',
  'A GitHub profile or project you can walk us through'],

  niceToHave: ['Experience with cloud hosting or deployment', 'Basic knowledge of API security'],
  portfolioRequired: true
},
{
  ...intern,
  slug: 'backend-development-intern',
  title: 'Backend Development Intern',
  department: 'Development',
  summary: 'Learn how production backends are built by contributing to real APIs with mentor support.',
  responsibilities: [
  'Build small API endpoints under guidance',
  'Write and test database queries',
  'Help debug issues and improve documentation',
  'Learn our code review and deployment workflow'],

  requirements: [
  'Basic programming knowledge in any backend language',
  'Understanding of how databases store data',
  'Some practice projects you can share',
  'Able to commit regular hours for the internship period'],

  portfolioRequired: true
},
{
  ...junior,
  slug: 'junior-graphic-designer',
  title: 'Junior Graphic Designer',
  department: 'Design',
  summary: 'Create social media creatives, brand assets and marketing materials for our clients and our own brand.',
  responsibilities: [
  'Design social media posts, banners and ad creatives',
  'Follow brand guidelines and keep visuals consistent',
  'Prepare print and digital files in the right formats',
  'Use AI tools to speed up ideas and variations'],

  requirements: [
  'A portfolio of graphic design work',
  'Working knowledge of Adobe Photoshop and Illustrator, or similar tools',
  'A good eye for layout, colour and typography',
  'Able to meet deadlines and take feedback well'],

  niceToHave: ['Basic motion graphics or video editing', 'Canva and AI image tools'],
  portfolioRequired: true
},
{
  ...intern,
  slug: 'graphic-design-intern',
  title: 'Graphic Design Intern',
  department: 'Design',
  summary: 'Design real creatives for live campaigns while learning from our graphic design team.',
  responsibilities: [
  'Create social media post variations and simple banners',
  'Adapt existing designs to new sizes and formats',
  'Help prepare mood boards and visual references',
  'Join reviews and apply feedback'],

  requirements: [
  'Basic Photoshop, Illustrator or Canva skills',
  'A few design samples (practice work is welcome)',
  'Creative thinking and attention to detail',
  'Able to commit regular hours for the internship period'],

  portfolioRequired: true
},
{
  ...junior,
  slug: 'junior-social-media-manager',
  title: 'Junior Social Media Manager',
  department: 'Marketing',
  summary: 'Plan, publish and grow social media pages for our clients and INK IT Solution.',
  responsibilities: [
  'Plan monthly content calendars',
  'Write captions and coordinate creatives with the design team',
  'Publish posts and reply to comments and messages',
  'Track page performance and prepare simple reports'],

  requirements: [
  'Good understanding of Facebook, Instagram and other major platforms',
  'Strong writing skills in Bangla and English',
  'Basic knowledge of Meta Business Suite',
  'Organised and comfortable with deadlines'],

  niceToHave: ['Experience running Meta ads', 'Basic Canva skills']
},
{
  ...intern,
  slug: 'social-media-marketing-intern',
  title: 'Social Media Marketing Intern',
  department: 'Marketing',
  summary: 'Learn hands-on social media marketing by supporting live client pages and campaigns.',
  responsibilities: [
  'Help draft captions and post ideas',
  'Research trends, competitors and audiences',
  'Schedule posts and monitor comments',
  'Help collect data for performance reports'],

  requirements: [
  'Active interest in social media and digital marketing',
  'Good writing skills in Bangla and English',
  'Willingness to learn tools like Meta Business Suite',
  'Able to commit regular hours for the internship period']

},
{
  slug: 'open-application',
  title: 'Open Application',
  department: 'Operations',
  type: 'Open application',
  location: LOCATION,
  experience: 'Junior & intern level',
  postedOn: '2026-01-01',
  summary:
  "Don't see the right role? Tell us what you do best — we keep strong applications on file for future junior and internship openings.",
  responsibilities: ['Tell us which kind of role you are looking for in your cover note'],
  requirements: ['A short introduction and your CV'],
  general: true
}];


export const departments: ('All' | Department)[] = ['All', 'Design', 'Development', 'Marketing'];

export const levels: ('All' | PositionLevel)[] = ['All', 'Junior', 'Paid Internship'];

export const experienceOptions = [
'Student / no work experience',
'Fresh graduate',
'Less than 6 months',
'6–12 months',
'1–2 years'];


export const hiringSteps = [
{ title: 'Apply', text: 'Pick a role and send your application with your CV — it takes about five minutes.' },
{ title: 'Review', text: 'We read every application and reply within 7 working days.' },
{ title: 'Conversation', text: 'A friendly call about your work, your goals and what you want to learn.' },
{ title: 'Task & offer', text: 'A short practical task for most roles, then a decision.' }];