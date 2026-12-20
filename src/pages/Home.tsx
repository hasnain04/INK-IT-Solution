import React from 'react';
import { Hero } from '../components/home/Hero';
import { BrandIntro } from '../components/home/BrandIntro';
import { ServicesSection } from '../components/home/ServicesSection';
import { AiSection } from '../components/home/AiSection';
import { TrainingSection } from '../components/home/TrainingSection';
import { AppsBand } from '../components/home/AppsBand';
import { ProcessSection } from '../components/sections/ProcessSection';
import { WorkSection } from '../components/home/WorkSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { Industries } from '../components/home/Industries';
import { CustomerReviews } from '../components/home/CustomerReviews';
import { TeamPreview } from '../components/team/TeamPreview';
import { FinalCta } from '../components/sections/FinalCta';
import { usePageMeta } from '../hooks/usePageMeta';

export function Home() {
  usePageMeta(
    'Home',
    'INK IT Solution is an AI-first digital growth and technology company — digital marketing, SEO, UX/UI design, branding, paid advertising, and AI-powered solutions.'
  );

  return (
    <>
      <Hero />
      <BrandIntro />
      <ServicesSection />
      <TrainingSection />
      <AppsBand />
      <AiSection />
      <ProcessSection />
      <WorkSection />
      <WhyChooseUs />
      <Industries />
      <TeamPreview />
      <CustomerReviews />
      <FinalCta />
    </>);

}