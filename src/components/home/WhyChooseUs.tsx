import React from 'react';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { reasons } from '../../data/reasons';

export function WhyChooseUs() {
  return (
    <section className="bg-cloud py-20 text-umber md:py-28" aria-labelledby="why-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                tone="light"
                eyebrow="Why INK IT Solution"
                title={<span id="why-title">A Smarter Partner for Your Digital Journey.</span>} />
              
            </div>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Reveal as="li" key={reason.title} delay={index % 2 * 0.05} className="border-t border-haze py-8">
                  <Icon className="h-6 w-6 text-electric-deep" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.01em]">{reason.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-graphite">{reason.text}</p>
                </Reveal>);

            })}
          </ul>
        </div>
      </Container>
    </section>);

}