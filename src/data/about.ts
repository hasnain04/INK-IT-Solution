import {
  BrainCircuitIcon,
  CodeIcon,
  PenToolIcon,
  TrendingUpIcon } from
'lucide-react';
import type { TitledText } from '../types/content';

export const mission =
'To empower businesses with creative, intelligent, and effective digital solutions.';

export const vision =
'To become a trusted technology partner that transforms businesses through innovation, AI, and meaningful digital experiences.';

export const coreValues: TitledText[] = [
{ title: 'Curiosity', text: 'We keep learning, because the tools and the audience never stand still.' },
{ title: 'Clarity', text: 'We explain our work plainly and make decisions with evidence.' },
{ title: 'Craft', text: 'We care about the details that most people never notice — but always feel.' },
{ title: 'Integrity', text: 'We only show real work, real feedback, and results we can stand behind.' }];


/** The Ink Tech ecosystem — four divisions, one AI layer. */
export const ecosystem = [
{ verb: 'Grow', area: 'Digital Marketing & SEO', icon: TrendingUpIcon, status: 'Available now' },
{ verb: 'Create', area: 'UX/UI & Creative Design', icon: PenToolIcon, status: 'Available now' },
{ verb: 'Build', area: 'Web & App Development', icon: CodeIcon, status: 'Available now' },
{ verb: 'Innovate', area: 'AI & Intelligent Technology', icon: BrainCircuitIcon, status: 'Phase 03' }];


export const roadmap = [
{
  phase: 'Phase 01',
  title: 'Establish the Brand',
  status: 'Now',
  items: ['Social media marketing', 'SEO services', 'UX/UI design', 'Graphic design', 'Paid advertising']
},
{
  phase: 'Phase 02',
  title: 'Expand Digital Capabilities',
  status: 'Now',
  items: ['Website development', 'eCommerce development', 'Mobile applications', 'Custom web applications']
},
{
  phase: 'Phase 03',
  title: 'AI Innovation',
  status: 'Planned',
  items: ['AI-powered applications', 'AI business automation', 'AI integrations', 'Intelligent products']
},
{
  phase: 'Phase 04',
  title: 'Build Technology Products',
  status: 'Vision',
  items: ['Proprietary software', 'SaaS platforms', 'Industry solutions', 'Global partnerships']
}];


export const disciplines: TitledText[] = [
{ title: 'Strategy', text: 'Research, positioning, and growth planning.' },
{ title: 'Design', text: 'Brand identity, UX/UI, and creative production.' },
{ title: 'Marketing', text: 'Social, search, and paid media execution.' },
{ title: 'Technology', text: 'AI workflows, automation, and integrations.' }];