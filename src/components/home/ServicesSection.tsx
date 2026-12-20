import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceCard } from './ServiceCard';
import { services } from '../../data/services';

/**
 * Bento layout: the flagship service leads, focused crafts fill rows of three,
 * and AI (always last) spans beneath them all. Works for any number of services.
 */
function layoutFor(index: number, total: number) {
  if (index === 0) return { variant: 'feature', span: 'lg:col-span-4' } as const;
  if (index === total - 1) return { variant: 'wide', span: 'md:col-span-2 lg:col-span-6' } as const;
  return { variant: 'compact', span: 'lg:col-span-2' } as const;
}

export function ServicesSection() {
  return (
    <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="services-title" id="services">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title={<span id="services-title">Everything Your Business Needs to Grow Digitally.</span>}
          description="We combine strategic thinking, creative execution, and intelligent technology to help businesses succeed in an evolving digital world."
          aside={
          <Button
            to="/services"
            variant="secondary"
            className="self-start lg:self-end"
            trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
            
              All services
            </Button>
          } />
        

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => {
            const layout = layoutFor(index, services.length);
            return (
              <Reveal as="li" key={service.slug} delay={Math.min(index, 6) * 0.04} className={layout.span}>
                <ServiceCard service={service} variant={layout.variant} />
              </Reveal>);

          })}
        </ul>
      </Container>
    </section>);

}