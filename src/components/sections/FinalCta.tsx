import React from 'react';
import { ArrowUpRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Eyebrow } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

interface FinalCtaProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function FinalCta({
  title = 'Your Next Big Idea Starts Here.',
  description = "Whether you're looking to grow your business, strengthen your digital presence, or explore intelligent technology, we're ready to help you take the next step.",
  primaryLabel = 'Start Your Project',
  primaryTo = '/quote'
}: FinalCtaProps) {
  return (
    <section className="py-20 md:py-28" aria-labelledby="final-cta-title">
      <Container>
        <Reveal>
          <div
            className="relative overflow-hidden rounded-3xl border border-ink-line px-5 py-20 text-center sm:px-12 md:rounded-[28px] md:py-28"
            style={{
              backgroundColor: '#1A100B',
              backgroundImage:
              'radial-gradient(ellipse 70% 90% at 15% 110%, rgba(217,79,22,0.55), transparent 60%), radial-gradient(ellipse 60% 80% at 90% 110%, rgba(168,63,36,0.5), transparent 60%), radial-gradient(ellipse 50% 50% at 50% 0%, rgba(245,166,35,0.1), transparent 70%)'
            }}>
            
            <div aria-hidden="true" className="tech-grid absolute inset-0 opacity-60" />
            <div className="relative mx-auto max-w-3xl">
              <Eyebrow>Let's build something better</Eyebrow>
              <h2
                id="final-cta-title"
                className="mt-6 font-display text-[clamp(2.1rem,5vw_+_1rem,4.75rem)] font-semibold leading-[1.02] tracking-tightest text-white">
                
                {title}
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cloud/80">{description}</p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button to={primaryTo} size="lg" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
                  {primaryLabel}
                </Button>
                <Button to="/contact" size="lg" variant="secondary">
                  Talk to Our Team
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>);

}