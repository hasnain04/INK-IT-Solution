import {
  BrainCircuitIcon,
  CompassIcon,
  LightbulbIcon,
  RefreshCwIcon,
  ScalingIcon,
  UsersIcon } from
'lucide-react';
import type { Reason } from '../types/content';

export const reasons: Reason[] = [
{
  title: 'AI-First Mindset',
  icon: BrainCircuitIcon,
  text: 'We embrace intelligent technology to create better digital solutions.'
},
{
  title: 'Strategy Before Execution',
  icon: CompassIcon,
  text: 'Every project begins with understanding business goals and user needs.'
},
{
  title: 'Creative & Technical Thinking',
  icon: LightbulbIcon,
  text: 'We combine creative imagination with practical technology.'
},
{
  title: 'User-Centered Approach',
  icon: UsersIcon,
  text: 'We prioritize usability, accessibility, and meaningful experiences.'
},
{
  title: 'Scalable Solutions',
  icon: ScalingIcon,
  text: 'We build strategies and digital solutions that can grow with your business.'
},
{
  title: 'Continuous Improvement',
  icon: RefreshCwIcon,
  text: 'We believe great results come from learning, measuring, and optimizing.'
}];