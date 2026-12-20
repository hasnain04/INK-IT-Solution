import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { ProcessSection } from '../components/sections/ProcessSection';
import { FinalCta } from '../components/sections/FinalCta';
import { ProjectCard } from '../components/work/ProjectCard';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((entry) => entry.slug === slug);

  usePageMeta(service?.title ?? 'Service', service?.heroText ?? 'INK IT Solution services.');

  if (!service) return <Navigate to="/services" replace />;
  if (service.slug === 'ai-solutions') return <Navigate to="/ai-solutions" replace />;

  const quoteLink = `/quote?service=${encodeURIComponent(service.inquiryOption)}`;
  const related = projects.filter((project) => project.category === service.workCategory).slice(0, 2);
  const Icon = service.icon;

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.heroTitle}
        description={service.heroText}
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/services' },
        { label: service.title, to: `/services/${service.slug}` }]
        }
        actions={
        <>
            <Button to={quoteLink} size="lg" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              {service.ctaLabel}
            </Button>
            <Button to="/contact" size="lg" variant="secondary">
              Talk to Our Team
            </Button>
          </>
        } />
      

      <section className="pb-20 md:pb-28" aria-labelledby="offer-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-ink-line bg-ink-card text-cyan">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 id="offer-title" className="mt-6 font-display text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-[1.05] tracking-tightest text-cloud">
              What We Offer
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-mist">{service.description}</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:col-span-7">
            {service.highlights.map((item) =>
            <li key={item} className="flex items-center gap-3 bg-ink px-6 py-5 text-cloud">
                <CheckIcon className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                {item}
              </li>
            )}
          </ul>
        </Container>
      </section>

      {service.platforms &&
      <section className="border-y border-ink-line py-12" aria-labelledby="platforms-title">
          <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 id="platforms-title" className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">
              Platforms we support
            </h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {service.platforms.map((platform) =>
            <li key={platform} className="font-display text-xl font-medium text-cloud">
                  {platform}
                </li>
            )}
            </ul>
          </Container>
        </section>
      }

      <section className="py-20 md:py-28" aria-labelledby="focus-title">
        <Container>
          <SectionHeading eyebrow="How we deliver" title={<span id="focus-title">Where the Work Happens.</span>} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {service.focusAreas.map((area, index) =>
            <Reveal as="li" key={area.title} delay={index * 0.05} className="flex h-full flex-col rounded-2xl border border-ink-line bg-ink-card/60 p-7">
                <span className="h-px w-10 bg-cyan" aria-hidden="true" />
                <h3 className="mt-6 font-display text-xl font-semibold text-cloud">{area.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{area.text}</p>
              </Reveal>
            )}
          </ul>
        </Container>
      </section>

      <ProcessSection eyebrow="Our process" />

      <section className="py-20 md:py-28" aria-labelledby="deliverables-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Deliverables"
              title={<span id="deliverables-title">What You Receive.</span>}
              description="Every engagement includes clear, tangible outputs — reviewed with you before anything goes live." />
            
          </div>
          <ol className="lg:col-span-7">
            {service.deliverables.map((item, index) =>
            <li key={item} className="flex items-baseline gap-6 border-b border-ink-line py-5 first:border-t">
                <span className="font-display text-sm text-cyan">{String(index + 1).padStart(2, '0')}</span>
                <span className="font-display text-xl text-cloud">{item}</span>
              </li>
            )}
          </ol>
        </Container>
      </section>

      {related.length > 0 &&
      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="related-title">
          <Container>
            <SectionHeading eyebrow="Related work" title={<span id="related-title">Concepts From This Discipline.</span>} />
            <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {related.map((project) =>
            <li key={project.slug}>
                  <ProjectCard project={project} />
                </li>
            )}
            </ul>
          </Container>
        </section>
      }

      <section className="py-20 md:py-28" aria-labelledby="faq-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQs" title={<span id="faq-title">Common Questions.</span>} />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={service.faqs} />
          </div>
        </Container>
      </section>

      <FinalCta primaryLabel={service.ctaLabel} primaryTo={quoteLink} />
    </>);

}