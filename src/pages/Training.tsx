import React from 'react';
import { ArrowUpRightIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { CourseExplorer } from '../components/training/CourseExplorer';
import { PackageCards } from '../components/training/PackageCards';
import { PlacementPanel } from '../components/training/PlacementPanel';
import { MIN_ENROLLMENT_PAYMENT, courses, formatBdt, trainingFaqs } from '../data/training';
import { usePageMeta } from '../hooks/usePageMeta';

const enrollSteps = [
{ title: 'Choose', text: 'Pick your course and a 3-month or 6-month package.' },
{ title: 'Fill in details', text: 'Tell us who you are and how to reach you.' },
{ title: 'Pay with bKash or Nagad', text: `Send at least ${formatBdt(MIN_ENROLLMENT_PAYMENT)} and enter your Transaction ID.` },
{ title: 'Get confirmed', text: 'We verify your payment and confirm your class schedule.' }];


export function Training() {
  usePageMeta(
    'IT Training',
    'Professional IT training from INK IT Solution — Basic Computer Skills, UX/UI Design with AI, Digital Marketing, and Graphic Design with AI. Enroll online with bKash or Nagad.'
  );

  return (
    <>
      <PageHero
        eyebrow="IT Training"
        title="Learn Practical IT Skills. Build Your Career."
        description="Job-focused courses taught by the people who do this work every day. Live classes, real projects, a certificate, and career placement support when you complete your course."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/services' },
        { label: 'IT Training', to: '/training' }]
        }
        actions={
        <>
            <Button to="/training/enroll" size="lg" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              Enroll Now
            </Button>
            <Button to="/training#courses" variant="secondary" size="lg">
              Browse Courses
            </Button>
          </>
        } />
      

      <section id="courses" className="scroll-mt-24 pb-20 md:pb-28" aria-labelledby="courses-title">
        <Container>
          <h2 id="courses-title" className="font-display text-2xl font-semibold text-cloud md:text-3xl">
            Our courses <span className="text-mist">· {courses.length}</span>
          </h2>
          <div className="mt-8">
            <CourseExplorer />
          </div>
        </Container>
      </section>

      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="packages-title">
        <Container>
          <SectionHeading
            eyebrow="Packages & pricing"
            title={<span id="packages-title">Two Packages. Every Course.</span>}
            description={`Every course is available as a 3-month or 6-month package. Confirm your seat with just ${formatBdt(MIN_ENROLLMENT_PAYMENT)} and pay the balance in instalments.`} />
          
          <div className="mt-12">
            <PackageCards />
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-label="Career placement support">
        <Container>
          <PlacementPanel />
        </Container>
      </section>

      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="enroll-steps-title">
        <Container>
          <SectionHeading eyebrow="How to enroll" title={<span id="enroll-steps-title">Enroll Online in Minutes.</span>} />
          <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {enrollSteps.map((step, index) =>
            <li key={step.title} className="border-t border-ink-line py-7">
                <span className="font-display text-sm tabular-nums text-cyan">0{index + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-cloud">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-mist">{step.text}</p>
              </li>
            )}
          </ol>
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="training-faq-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQs" title={<span id="training-faq-title">Before You Enroll.</span>} />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={trainingFaqs} />
          </div>
        </Container>
      </section>
    </>);

}