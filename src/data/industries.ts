import {
  BriefcaseIcon,
  Building2Icon,
  GraduationCapIcon,
  HeartPulseIcon,
  RocketIcon,
  ShoppingBagIcon,
  StoreIcon } from
'lucide-react';
import type { Industry } from '../types/content';

export const industries: Industry[] = [
{ name: 'eCommerce & Retail', icon: ShoppingBagIcon },
{ name: 'Education & EdTech', icon: GraduationCapIcon },
{ name: 'Healthcare', icon: HeartPulseIcon },
{ name: 'Real Estate', icon: Building2Icon },
{ name: 'Startups & SaaS', icon: RocketIcon },
{ name: 'Professional Services', icon: BriefcaseIcon },
{ name: 'Local Businesses', icon: StoreIcon }];