import { MegaphoneIcon, MonitorIcon, PenToolIcon, PaletteIcon } from 'lucide-react';
import type { Course, CoursePackage, Faq, PaymentMethod } from '../types/content';

/** Minimum amount (BDT) a student must pay to confirm a seat. */
export const MIN_ENROLLMENT_PAYMENT = 1000;

/** The same two packages apply to every course. Edit prices here. */
export const coursePackages: CoursePackage[] = [
{
  id: '3-month',
  name: 'Foundation',
  duration: '3 months',
  months: 3,
  price: 3000,
  summary: 'The core curriculum — build solid fundamentals and finish with a practical project.',
  includes: [
  'All core modules of the course',
  'Live, instructor-led classes',
  'Hands-on assignments with feedback',
  'One guided final project',
  'Certificate of completion',
  'Career placement support on successful completion']

},
{
  id: '6-month',
  name: 'Professional',
  duration: '6 months',
  months: 6,
  price: 7000,
  summary: 'Everything in Foundation plus advanced modules, real-world projects, and deeper career support.',
  includes: [
  'Everything in the Foundation package',
  'Advanced modules and AI-powered workflows',
  'Three portfolio-ready projects, including a live brief',
  'One-to-one mentor reviews',
  'CV, portfolio, and mock-interview sessions',
  'Priority career placement support and internship consideration']

}];


export const courses: Course[] = [
{
  slug: 'basic-computer-skills',
  title: 'Basic Computer Skills',
  icon: MonitorIcon,
  image: "/cd5fef5f-c59a-4853-81d5-21a48dec6f9a.jpg",
  tagline: 'Use a computer confidently for study, office work, and everyday life.',
  overview:
  'A beginner-friendly course for anyone starting from zero. You will learn how a computer works, how to manage files, write documents, build spreadsheets, prepare presentations, and use the internet and email safely — the essential skills every office and online job expects.',
  level: 'Beginner · No experience needed',
  audience: ['Students and school leavers', 'Job seekers preparing for office roles', 'Small business owners', 'Anyone new to computers'],
  modules: [
  {
    title: 'Computer fundamentals',
    topics: ['Hardware, software, and operating systems', 'Windows basics, settings, and shortcuts', 'Files, folders, and storage', 'Keyboard and typing practice']
  },
  {
    title: 'Microsoft Word & Google Docs',
    topics: ['Formatting text and pages', 'Tables, images, and headers', 'CVs, letters, and applications', 'Printing and PDF export']
  },
  {
    title: 'Excel & Google Sheets',
    topics: ['Cells, rows, and formatting', 'Basic formulas (SUM, AVERAGE, IF)', 'Sorting, filtering, and simple charts', 'Budgets and attendance sheets']
  },
  {
    title: 'Internet, email & safety',
    topics: ['Browsing and searching effectively', 'Gmail and professional email', 'Google Drive and file sharing', 'Passwords, scams, and online safety']
  },
  {
    title: 'PowerPoint & presentations',
    topics: ['Slide design basics', 'Charts, images, and transitions', 'Presenting with confidence'],
    advanced: true
  },
  {
    title: 'Productivity with AI',
    topics: ['Using ChatGPT and Gemini for everyday tasks', 'Writing and summarising with AI', 'Advanced Excel: VLOOKUP, pivot tables', 'Freelancing basics and online job platforms'],
    advanced: true
  }],

  skills: ['Typing and file management', 'Professional documents and CVs', 'Spreadsheets and simple data work', 'Safe use of email and the internet'],
  tools: ['Windows', 'Microsoft Office', 'Google Workspace', 'ChatGPT'],
  outcomes: [
  'Operate a computer independently and confidently',
  'Create professional documents, spreadsheets, and presentations',
  'Communicate and collaborate online professionally',
  'Be ready for data-entry, office-assistant, and admin roles'],

  expectations: ['Small batches with personal attention', 'Practice tasks after every class', 'Lab access or your own laptop', 'A final practical test']
},
{
  slug: 'ux-ui-design-with-ai',
  title: 'UX/UI Design with AI',
  icon: PenToolIcon,
  image: "/92be536c-368f-499c-b351-1a1ca5eabaa7.jpg",
  tagline: 'Design websites and apps people love — faster, with AI in your workflow.',
  overview:
  'Learn to design user-centred websites and mobile apps from research to high-fidelity prototype. You will master Figma, understand how real users think, and use AI tools to speed up research, ideation, and UI exploration — then build a portfolio that shows how you solve problems.',
  level: 'Beginner to intermediate',
  audience: ['Aspiring UI/UX designers', 'Graphic designers moving into digital products', 'Developers who want design skills', 'Students and freelancers'],
  modules: [
  {
    title: 'UX foundations',
    topics: ['What UX and UI really mean', 'Design thinking process', 'User personas and journeys', 'Information architecture']
  },
  {
    title: 'Figma essentials',
    topics: ['Frames, layers, and constraints', 'Auto layout', 'Components and variants', 'Styles and design tokens']
  },
  {
    title: 'UI design principles',
    topics: ['Typography, colour, and spacing', 'Grids and layout', 'Visual hierarchy', 'Accessibility basics']
  },
  {
    title: 'Wireframes to prototypes',
    topics: ['Low- and high-fidelity wireframes', 'Interactive prototyping', 'Mobile app and website design', 'Usability testing basics']
  },
  {
    title: 'AI-powered design workflow',
    topics: ['AI for user research and personas', 'Generating UI ideas and copy with AI', 'Figma AI and plugin workflows', 'Using AI responsibly as a designer'],
    advanced: true
  },
  {
    title: 'Design systems & portfolio',
    topics: ['Building a reusable design system', 'Dashboard and SaaS interfaces', 'Developer handoff', 'Case-study writing and portfolio on Behance'],
    advanced: true
  }],

  skills: ['User research and personas', 'Wireframing and prototyping', 'Responsive web and mobile UI', 'AI-assisted ideation'],
  tools: ['Figma', 'FigJam', 'ChatGPT', 'Midjourney', 'Behance'],
  outcomes: [
  'Design complete website and mobile app interfaces in Figma',
  'Run simple user research and turn it into design decisions',
  'Use AI tools to work faster without losing quality',
  'Present your work as portfolio-ready case studies'],

  expectations: ['Weekly design challenges', 'Feedback on every project', 'Real briefs inspired by client work', 'A portfolio you can share with employers']
},
{
  slug: 'digital-marketing',
  title: 'Digital Marketing',
  icon: MegaphoneIcon,
  image: "/4e5b756b-1e9c-49e7-a363-01cb6e00bae6.jpg",
  tagline: 'Grow brands online with social media, SEO, and paid advertising.',
  overview:
  'A practical, job-focused course covering the channels businesses rely on today. You will plan content, manage Facebook and Instagram pages, run Meta and Google ad campaigns, understand SEO, and read analytics — learning the way our own marketing team works on live client accounts.',
  level: 'Beginner to intermediate',
  audience: ['Aspiring digital marketers', 'Business and e-commerce owners', 'Freelancers', 'Students of business and marketing'],
  modules: [
  {
    title: 'Marketing fundamentals',
    topics: ['How digital marketing works', 'Audiences, funnels, and goals', 'Brand voice and positioning', 'Content strategy basics']
  },
  {
    title: 'Social media marketing',
    topics: ['Facebook and Instagram page setup', 'Content calendars and captions', 'Community management', 'Organic growth tactics']
  },
  {
    title: 'Meta Ads',
    topics: ['Business Manager and ad accounts', 'Campaign objectives and audiences', 'Budgets, boosting vs. ads', 'Reading ad results']
  },
  {
    title: 'SEO basics',
    topics: ['How search engines work', 'Keyword research', 'On-page SEO', 'Google Business Profile']
  },
  {
    title: 'Google Ads & analytics',
    topics: ['Search and display campaigns', 'Pixel and conversion tracking', 'Google Analytics 4', 'Retargeting'],
    advanced: true
  },
  {
    title: 'AI marketing & client work',
    topics: ['AI for content, research, and ad copy', 'Reporting and client communication', 'Running a live campaign brief', 'Freelancing and agency workflows'],
    advanced: true
  }],

  skills: ['Content planning and copywriting', 'Page management and growth', 'Ad campaign setup and optimisation', 'Performance reporting'],
  tools: ['Meta Business Suite', 'Ads Manager', 'Google Ads', 'Google Analytics', 'Canva', 'ChatGPT'],
  outcomes: [
  'Plan and run social media for a real business',
  'Launch and optimise Meta and Google ad campaigns',
  'Apply core SEO to improve visibility',
  'Report results clearly to a manager or client'],

  expectations: ['Practice on real or sample business pages', 'Weekly campaign tasks', 'Guidance from working marketers', 'A final campaign presentation']
},
{
  slug: 'graphic-design-with-ai',
  title: 'Graphic Design with AI',
  icon: PaletteIcon,
  image: "/30a1a604-0417-4a18-a3b0-8a5ec54ea52d.jpg",
  tagline: 'Create striking brand and social media visuals with design tools and AI.',
  overview:
  'Go from design basics to professional brand work. You will learn Photoshop, Illustrator, and Canva, understand colour, typography, and layout, and combine traditional skills with AI image tools to create logos, social media creatives, banners, and complete brand identities.',
  level: 'Beginner to intermediate',
  audience: ['Aspiring graphic designers', 'Content creators', 'Small business owners', 'Freelancers'],
  modules: [
  {
    title: 'Design principles',
    topics: ['Colour theory', 'Typography', 'Layout and composition', 'Visual balance and hierarchy']
  },
  {
    title: 'Adobe Photoshop',
    topics: ['Layers, masks, and selections', 'Photo editing and retouching', 'Social media post design', 'Exporting for web and print']
  },
  {
    title: 'Adobe Illustrator',
    topics: ['Vector tools and the pen tool', 'Icons and illustrations', 'Logo design basics', 'Print layouts']
  },
  {
    title: 'Social media creatives',
    topics: ['Post, story, and cover designs', 'Ad creatives that convert', 'Canva for fast production', 'Designing to a brief']
  },
  {
    title: 'AI-powered design',
    topics: ['Midjourney and Firefly prompting', 'Generative Fill in Photoshop', 'Combining AI imagery with design', 'Ethics and licensing of AI art'],
    advanced: true
  },
  {
    title: 'Branding & portfolio',
    topics: ['Complete brand identity projects', 'Brand guidelines', 'Mockups and presentation', 'Building a Behance portfolio and freelancing'],
    advanced: true
  }],

  skills: ['Photo editing and compositing', 'Vector graphics and logos', 'Social media and ad creatives', 'AI image generation'],
  tools: ['Photoshop', 'Illustrator', 'Canva', 'Adobe Firefly', 'Midjourney'],
  outcomes: [
  'Design professional social media posts and banners',
  'Create logos and simple brand identities',
  'Use AI tools to speed up and expand your creative work',
  'Build a portfolio for jobs and freelance platforms'],

  expectations: ['Creative tasks every week', 'Portfolio reviews', 'Briefs modelled on client work', 'A final branding project']
}];


/** Career support — described honestly: assistance, not a guaranteed job. */
export const placementSupport = {
  title: 'Career Placement Support',
  text: 'Students who successfully complete their course — attendance, assignments, and final project — receive our career placement support to help them take the next step.',
  items: [
  'CV and portfolio review',
  'Interview preparation and mock interviews',
  'Referrals to suitable openings from our client and partner network',
  'Consideration for internships and roles at INK IT Solution when available',
  'Guidance on starting as a freelancer'],

  disclaimer:
  'Placement support helps you prepare and connects you with opportunities. Job offers depend on your performance and employer requirements, so a job is not guaranteed.'
};

/** Official INK IT Solution receiving number for both bKash and Nagad. */
export const OFFICIAL_PAYMENT_NUMBER = '01913274991';

/** 01913274991 → "01913-274991" for easier reading (copying always uses the raw number). */
export const formatBdPhone = (number: string) => number.replace(/^(\d{5})(\d{6})$/, '$1-$2');

/** Payment accounts — both wallets receive on the official number. */
export const paymentMethods: PaymentMethod[] = [
{
  id: 'bkash',
  name: 'bKash',
  color: '#E2136E',
  logo: "/VP_1706094096.jpg",
  number: OFFICIAL_PAYMENT_NUMBER,
  accountType: 'Personal',
  steps: [
  'Open the bKash app or dial *247#',
  'Choose "Send Money"',
  'Enter the bKash number shown above',
  'Enter the amount you want to pay',
  'Use your Enrollment Reference as the reference',
  'Confirm with your PIN and copy the Transaction ID (TrxID)'],

  trxLength: [8, 12]
},
{
  id: 'nagad',
  name: 'Nagad',
  color: '#EC1C24',
  logo: "/unnamed.jpg",
  number: OFFICIAL_PAYMENT_NUMBER,
  accountType: 'Personal',
  steps: [
  'Open the Nagad app or dial *167#',
  'Choose "Send Money"',
  'Enter the Nagad number shown above',
  'Enter the amount you want to pay',
  'Use your Enrollment Reference as the reference',
  'Confirm with your PIN and copy the Transaction ID'],

  trxLength: [8, 12]
}];


export const trainingFaqs: Faq[] = [
{
  question: 'Do I need to pay the full course fee to enroll?',
  answer: `No. You can confirm your seat with a minimum payment of ${MIN_ENROLLMENT_PAYMENT.toLocaleString('en-US')} BDT. The remaining balance can be paid in instalments before the course ends.`
},
{
  question: 'How do I pay with bKash or Nagad?',
  answer:
  'Choose your course and package, then use "Send Money" to send your payment to our official bKash or Nagad number, 01913-274991, with your enrollment reference. Enter your sender number and Transaction ID in the form — our team verifies it and confirms your seat.'
},
{
  question: 'How long does payment verification take?',
  answer: 'We usually verify payments within 24 hours and confirm your class schedule by phone or WhatsApp.'
},
{
  question: 'What is the difference between the 3-month and 6-month packages?',
  answer:
  'The 3-month Foundation package covers the core curriculum with one final project. The 6-month Professional package adds advanced and AI-focused modules, three portfolio projects, mentor reviews, and priority career support.'
},
{
  question: 'Is job placement guaranteed?',
  answer:
  'No. Students who complete their course successfully receive placement support — CV and portfolio review, interview preparation, and referrals to suitable opportunities — but job offers depend on each student and employer.'
},
{
  question: 'Will I get a certificate?',
  answer: 'Yes. Every student who completes the course requirements receives a certificate of completion from INK IT Solution.'
}];


export function formatBdt(amount: number) {
  return `৳${amount.toLocaleString('en-US')}`;
}