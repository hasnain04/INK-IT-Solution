import type { LucideIcon } from 'lucide-react';

export interface Faq {
  question: string;
  answer: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  title: string;
  icon: LucideIcon;
  description: string;
  highlights: string[];
  heroTitle: string;
  heroText: string;
  platforms?: string[];
  focusAreas: TitledText[];
  deliverables: string[];
  faqs: Faq[];
  ctaLabel: string;
  /** Matches an option in the inquiry form's service dropdown. */
  inquiryOption: string;
  /** Matches a portfolio filter so related work can be shown. */
  workCategory: ProjectCategory;
}

export interface ExpansionService {
  title: string;
  icon: LucideIcon;
  text: string;
}

export interface AiCapability {
  title: string;
  icon: LucideIcon;
  text: string;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export type ProjectCategory =
'Digital Marketing' |
'UX/UI Design' |
'Branding' |
'Web Design' |
'AI & Technology';

export interface Project {
  slug: string;
  title: string;
  industry: string;
  category: ProjectCategory;
  services: string[];
  summary: string;
  image: string;
  /** Concept work is clearly labelled so it is never mistaken for client results. */
  type: 'Concept project' | 'Client project';
  challenge: string;
  solution: string[];
  outcome: string;
}

export interface Reason {
  title: string;
  icon: LucideIcon;
  text: string;
}

export interface Industry {
  name: string;
  icon: LucideIcon;
}

export interface Review {
  id: string;
  clientName: string;
  position?: string;
  company: string;
  /** Project or service category. */
  category: string;
  feedback: string;
  /** 1–5 star rating. */
  rating?: number;
  /** Client photograph or company logo URL. */
  image?: string;
  /** ISO date the review was written. */
  date?: string;
  /** Placeholders are labelled on screen and must be replaced before launch. */
  placeholder: boolean;
  /** Submitted through the website's review form (stored in this browser until a backend exists). */
  submitted?: boolean;
}

export type Department = 'Design' | 'Marketing' | 'Development' | 'Operations';
export type EmploymentType = 'Full-time' | 'Part-time' | 'Internship' | 'Contract' | 'Open application';

/** Every listed role is entry-level: a Junior position or a Paid Internship. */
export type PositionLevel = 'Junior' | 'Paid Internship';

export interface Position {
  slug: string;
  title: string;
  department: Department;
  type: EmploymentType;
  /** Junior position or Paid Internship — shown as a badge everywhere the role appears. */
  level?: PositionLevel;
  /** e.g. "Monthly salary" or "Monthly stipend". */
  compensation?: string;
  /** Internship length, e.g. "3 months". */
  duration?: string;
  location: string;
  experience: string;
  /** ISO date the role was posted. */
  postedOn: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
  /** Ask applicants for a portfolio link (required) — design and development roles. */
  portfolioRequired?: boolean;
  /** The general "open application" entry, listed separately from specific roles. */
  general?: boolean;
}

export type PackageId = '3-month' | '6-month';

export interface CoursePackage {
  id: PackageId;
  name: string;
  duration: string;
  months: number;
  /** Price in BDT. */
  price: number;
  summary: string;
  includes: string[];
}

export interface CourseModule {
  title: string;
  topics: string[];
  /** Advanced modules are only part of the 6-month package. */
  advanced?: boolean;
}

export interface Course {
  slug: string;
  title: string;
  icon: LucideIcon;
  /** Cover photo used in the course explorer. */
  image: string;
  tagline: string;
  overview: string;
  level: string;
  audience: string[];
  modules: CourseModule[];
  skills: string[];
  tools: string[];
  outcomes: string[];
  expectations: string[];
}

export type PaymentMethodId = 'bkash' | 'nagad';

export interface PaymentMethod {
  id: PaymentMethodId;
  name: string;
  /** Brand colour used for the method's accents. */
  color: string;
  /** Official logo image. */
  logo: string;
  /** Personal / merchant number students send money to. */
  number: string;
  accountType: string;
  steps: string[];
  /** Expected transaction ID length range. */
  trxLength: [number, number];
}

export type PortfolioPlatform = 'Website' | 'Behance' | 'Dribbble' | 'LinkedIn' | 'GitHub' | 'Other';

export interface ProfileLink {
  platform: PortfolioPlatform | 'Facebook' | 'Instagram' | 'X';
  url: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  /** Designation, e.g. "Backend Developer". */
  role: string;
  /** Short form shown on compact surfaces. */
  roleShort: string;
  /** Official designation, when one has been provided. */
  designation?: string;
  photo: string;
  /** CSS object-position used to keep each face well framed in a 4:5 crop. */
  photoPosition: string;
  intro: string;
  expertise: string[];
  /** First link is the primary "View Portfolio" destination. Empty = coming soon. */
  portfolio: ProfileLink[];
  socials: ProfileLink[];
}

export type GalleryCategory =
'Team & People' |
'Office & Work Environment' |
'Events & Activities' |
'Behind the Scenes' |
'Creative Work & Projects';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  /** Natural aspect ratio (width / height) so the masonry grid reserves space. */
  ratio: number;
  objectPosition?: string;
}

export type InsightCategory =
'AI & Technology' |
'Digital Marketing' |
'SEO' |
'UX/UI Design' |
'Business Growth';

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: InsightCategory;
  readTime: string;
  date: string;
  image?: string;
  body: {heading?: string;paragraphs: string[];}[];
}

export interface AppRelease {
  slug: string;
  name: string;
  tagline: string;
  /** App category, e.g. "Islamic lifestyle". */
  type: string;
  description: string;
  /** Showcase / screenshot image. */
  image: string;
  /** Brand colours of the app, used for small accents. */
  colors: {primary: string;accent: string;};
  features: {title: string;text: string;}[];
  platform: string;
  version: string;
  /** Minimum Android version. */
  requires: string;
  /** ISO date the APK was published on the website. */
  releasedOn: string;
  /** Direct APK download link. */
  downloadUrl: string;
  /** Fallback page where the file can also be downloaded. */
  sourceUrl?: string;
}

export interface NavItem {
  label: string;
  to: string;
}