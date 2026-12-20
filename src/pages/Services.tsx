import React from 'react';
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { serviceHref } from '../components/home/ServiceCard';
import { ProcessSection } from '../components/sections/ProcessSection';
import { FinalCta } from '../components/sections/FinalCta';
import { ProjectCard } from '../components/work/ProjectCard';
import { expansionServices, serviceFaqs, services } from '../data/services';
import { projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

export function Services() {
  usePageMeta(
    'Services',
    'Social media marketing, SEO, UX/UI design, graphic design and branding, paid advertising, web and app development, and AI-powered solutions from INK IT Solution.'
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Strategy, Creativity, and Intelligence — Working as One."
        description="Nine connected services, one AI-powered approach. Start with the one you need today and add the rest as your business grows."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/services' }]
        }
        actions={
        <Button to="/quote" size="lg" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
            Get a Free Consultation
          </Button>
        } />
      

      {/* Detailed overview: one editorial row per service. */}
      <section className="pb-20 md:pb-28" aria-label="All services">
        <Container>
          <ul className="border-t border-ink-line">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Reveal as="li" key={service.slug} className="grid gap-8 border-b border-ink-line py-12 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink-line bg-ink-card text-cyan">
                      <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.02em] text-cloud md:text-[38px]">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-md leading-relaxed text-mist">{service.description}</p>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Deliverables</h3>
                    <ul className="mt-5 space-y-3">
                      {service.deliverables.map((item) =>
                      <li key={item} className="flex gap-3 text-cloud/90">
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                          {item}
                        </li>
                      )}
                    </ul>
                  </div>
                  <div className="flex items-start lg:col-span-3 lg:justify-end">
                    <Button
                      to={serviceHref(service)}
                      variant="secondary"
                      trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
                      
                      Explore service
                    </Button>
                  </div>
                </Reveal>);

            })}
          </ul>
        </Container>
      </section>

      <section className="pb-20 md:pb-28" aria-labelledby="training-band-title">
        <Container>
          <div className="flex flex-col gap-6 rounded-[24px] border border-electric/40 bg-ink-card p-6 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-cyan">New · IT Training</p>
              <h2 id="training-band-title" className="mt-2 font-display text-2xl font-semibold text-cloud md:text-3xl">
                Professional IT Courses — Enroll Online.
              </h2>
              <p className="mt-2 leading-relaxed text-mist">
                Basic Computer Skills, UX/UI Design with AI, Digital Marketing, and Graphic Design with AI. 3-month and 6-month packages, bKash and Nagad payment, and career placement support.
              </p>
            </div>
            <Button to="/training" size="lg" className="w-full md:w-auto" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              Explore Courses
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="expansion-title">
        <Container>
          <SectionHeading
            eyebrow="Coming next"
            title={<span id="expansion-title">What We're Building Toward.</span>}
            description="As our technical team grows, we keep expanding what we offer. You can already scope these projects with us today." />
          
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {expansionServices.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal as="li" key={item.title} delay={index * 0.05} className="flex h-full flex-col rounded-2xl border border-dashed border-ink-line p-7">
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-mist" aria-hidden="true" />
                    <span className="rounded-full border border-ink-line px-3 py-1 text-[12px] text-mist">Coming soon</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-cloud">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-mist">{item.text}</p>
                </Reveal>);

            })}
          </ul>
        </Container>
      </section>

      <ProcessSection eyebrow="Our working process" />

      <section className="py-20 md:py-28" aria-labelledby="related-title">
        <Container>
          <SectionHeading eyebrow="Selected work" title={<span id="related-title">Our Approach in Practice.</span>} />
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {projects.slice(0, 3).map((project) =>
            <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            )}
          </ul>
        </Container>
      </section>

      <section id="faqs" className="bg-ink-2 py-20 md:py-28" aria-labelledby="faq-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQs" title={<span id="faq-title">Questions, Answered.</span>} />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={serviceFaqs} />
          </div>
        </Container>
      </section>

      <FinalCta title="Let's Find the Right Starting Point." primaryLabel="Book a Free Consultation" />
    </>);

}