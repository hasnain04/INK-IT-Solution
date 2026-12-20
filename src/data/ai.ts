import {
  LayersIcon,
  NetworkIcon,
  RocketIcon,
  SparklesIcon,
  TrendingUpIcon,
  WorkflowIcon } from
'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { AiCapability, TitledText } from '../types/content';

const LineChartIcon = TrendingUpIcon;

export const aiCapabilities: AiCapability[] = [
{
  title: 'AI-Powered Marketing',
  icon: LineChartIcon,
  text: 'Smarter research, content strategies, audience insights, and campaign optimization.'
},
{
  title: 'Intelligent Design',
  icon: SparklesIcon,
  text: 'AI-assisted creative workflows, ideation, and digital product design.'
},
{
  title: 'Business Automation',
  icon: WorkflowIcon,
  text: 'Streamlined processes, intelligent workflows, and operational efficiency.'
},
{
  title: 'AI Product Innovation',
  icon: RocketIcon,
  text: 'Exploring intelligent applications, custom integrations, and next-generation digital products.'
}];


/** The AI layer that sits behind every division of the company. */
export const aiLayer = [
{ division: 'Grow', area: 'Marketing', task: 'Research & campaign insights' },
{ division: 'Create', area: 'Design', task: 'Assisted creative workflows' },
{ division: 'Build', area: 'Operations', task: 'Intelligent automation' },
{ division: 'Innovate', area: 'Products', task: 'AI-integrated applications' }];


export const aiUseCases: {title: string;icon: LucideIcon;intro: string;points: string[];}[] = [
{
  title: 'AI in Digital Marketing',
  icon: LineChartIcon,
  intro: 'Faster research and sharper decisions across every campaign.',
  points: [
  'Audience and competitor research in hours, not weeks',
  'Content ideation grounded in real search and social demand',
  'Campaign insights that surface what to change next']

},
{
  title: 'AI in Design',
  icon: LayersIcon,
  intro: 'More directions explored, with human judgement deciding what ships.',
  points: [
  'Rapid concept exploration and moodboarding',
  'Research synthesis from interviews and feedback',
  'Consistent assets generated from a defined design system']

},
{
  title: 'AI Automation',
  icon: WorkflowIcon,
  intro: 'Repetitive work handled automatically, with people kept in the loop.',
  points: [
  'Lead capture, routing, and follow-up workflows',
  'Reporting that assembles itself from your data',
  'Document and content processing at scale']

},
{
  title: 'AI Integration',
  icon: NetworkIcon,
  intro: 'Intelligence connected to the tools your business already relies on.',
  points: [
  'Assistants for websites and customer support',
  'Language models connected to internal knowledge',
  'APIs linking AI services to CRMs, sheets, and inboxes']

}];


export const aiPrinciples: TitledText[] = [
{
  title: 'Useful before impressive',
  text: 'We only introduce AI where it saves real time or improves a real decision.'
},
{
  title: 'Humans stay accountable',
  text: 'Strategy, creative direction, and final quality are always owned by people.'
},
{
  title: 'Transparent by default',
  text: 'You always know where AI is used in your project and what it is doing.'
},
{
  title: 'Responsible with data',
  text: 'Your data is handled according to your policies and never used to train public models.'
}];