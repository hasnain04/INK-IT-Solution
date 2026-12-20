import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { processSteps } from '../../data/process';

interface ProcessSectionProps {
  eyebrow?: string;
  title?: string;
}

/** Four-step timeline whose connecting line fills as the visitor scrolls. */
export function ProcessSection({
  eyebrow = 'How we work',
  title = 'From Your First Idea to Real Business Impact.'
}: ProcessSectionProps) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="bg-cream py-20 text-umber md:py-28" aria-labelledby="process-title">
      <Container>
        <SectionHeading tone="light" eyebrow={eyebrow} title={<span id="process-title">{title}</span>} />

        <ol ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
          {/* Track and animated fill — horizontal on desktop, vertical on mobile. */}
          <span aria-hidden="true" className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-haze md:left-0 md:top-[11px] md:h-px md:w-full" />
          <motion.span
            aria-hidden="true"
            style={reduce ? undefined : { scaleX: progress }}
            className="absolute left-0 top-[11px] hidden h-px w-full origin-left bg-electric-deep md:block" />
          
          <motion.span
            aria-hidden="true"
            style={reduce ? undefined : { scaleY: progress }}
            className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-electric-deep md:hidden" />
          

          {processSteps.map((step, index) =>
          <Reveal as="li" key={step.title} delay={index * 0.06} className="relative pl-10 md:pl-0">
              <span className="absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-electric-deep bg-cream md:relative">
                <span className="h-2 w-2 rounded-full bg-electric-deep" />
              </span>
              <p className="font-display text-sm font-semibold text-electric-press md:mt-8">
                Step {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-graphite">{step.text}</p>
            </Reveal>
          )}
        </ol>
      </Container>
    </section>);

}