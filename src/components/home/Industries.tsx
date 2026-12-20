import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { industries } from '../../data/industries';

export function Industries() {
  return (
    <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="industries-title">
      <Container>
        <SectionHeading
          eyebrow="Industries we serve"
          title={<span id="industries-title">Helping Businesses Across Different Industries.</span>} />
        
        <Reveal>
          <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <li key={industry.name} className="flex items-center gap-4 bg-ink-2 px-6 py-7 lg:flex-col lg:items-start lg:py-9">
                  <Icon className="h-6 w-6 shrink-0 text-cyan" aria-hidden="true" />
                  <span className="font-display text-lg font-medium text-cloud lg:mt-6">{industry.name}</span>
                </li>);

            })}
            <li className="bg-ink-2">
              <Link
                to="/contact"
                className="group flex h-full items-center justify-between gap-4 px-6 py-7 transition-colors duration-200 ease-out hover:bg-electric/10 lg:flex-col lg:items-start lg:py-9">
                
                <span className="font-display text-lg font-medium text-cloud">
                  Don't see your industry?
                  <span className="block text-[14.5px] font-normal text-mist">Let's talk about your business.</span>
                </span>
                <ArrowUpRightIcon
                  className="h-5 w-5 shrink-0 text-cyan transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:order-first"
                  aria-hidden="true" />
                
              </Link>
            </li>
          </ul>
        </Reveal>
      </Container>
    </section>);

}