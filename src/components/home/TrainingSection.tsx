import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { CourseExplorer } from '../training/CourseExplorer';

/** Homepage showcase for the IT Training academy. */
export function TrainingSection() {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-28"
      aria-labelledby="training-title"
      id="training"
      style={{ backgroundImage: 'radial-gradient(ellipse 55% 50% at 100% 10%, rgba(242,106,33,0.10), transparent 70%)' }}>
      
      <Container className="relative">
        <SectionHeading
          eyebrow="IT Training · Now enrolling"
          title={
          <span id="training-title">
              Learn the Skills We Use <span className="text-gradient">Every Day.</span>
            </span>
          }
          description="Practical, job-focused courses taught by working designers and marketers. 3-month or 6-month packages, online enrollment with bKash or Nagad, and career placement support when you complete your course."
          aside={
          <Button to="/training" variant="secondary" className="self-start lg:self-end" trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
              Training overview
            </Button>
          } />
        
        <div className="mt-10 md:mt-14">
          <CourseExplorer />
        </div>
      </Container>
    </section>);

}