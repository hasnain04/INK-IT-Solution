import type { NavItem } from '../types/content';

export const mainNav: NavItem[] = [
{ label: 'Home', to: '/' },
{ label: 'Services', to: '/services' },
{ label: 'AI Solutions', to: '/ai-solutions' },
{ label: 'Our Work', to: '/work' },
{ label: 'Our Team', to: '/team' },
{ label: 'Gallery', to: '/gallery' },
{ label: 'About Us', to: '/about' },
{ label: 'Insights', to: '/insights' }];


export const footerColumns: {title: string;links: NavItem[];}[] = [
{
  title: 'Company',
  links: [
  { label: 'About Us', to: '/about' },
  { label: 'Our Team', to: '/team' },
  { label: 'Our Work', to: '/work' },
  { label: 'Design Portfolio', to: '/portfolio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Careers', to: '/careers' },
  { label: 'Our Apps', to: '/apps' },
  { label: 'Contact', to: '/contact' }]

},
{
  title: 'Services',
  links: [
  { label: 'Social Media Marketing', to: '/services/social-media-marketing' },
  { label: 'SEO', to: '/services/seo' },
  { label: 'UX/UI Design', to: '/services/ux-ui-design' },
  { label: 'Graphic Design', to: '/services/graphic-design' },
  { label: 'Paid Advertising', to: '/services/paid-advertising' },
  { label: 'Web Development', to: '/services/web-development' },
  { label: 'App Development', to: '/services/app-development' },
  { label: 'AI Solutions', to: '/ai-solutions' },
  { label: 'IT Training', to: '/training' }]

},
{
  title: 'Resources',
  links: [
  { label: 'Insights', to: '/insights' },
  { label: 'Blog', to: '/insights' },
  { label: 'FAQs', to: '/services#faqs' },
  { label: 'Client Reviews', to: '/reviews' },
  { label: 'Get a Quote', to: '/quote' }]

}];