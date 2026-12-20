import React from 'react';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

const capabilities = [
'Digital Marketing',
'Search Optimization',
'Creative Design',
'AI Innovation',
'Digital Experiences'];


export function BrandIntro() {
  return (
    <section className="bg-cream py-20 text-umber md:py-28" aria-labelledby="intro-title">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2
            id="intro-title"
            className="font-display text-[clamp(1.85rem,3.4vw_+_1rem,3.4rem)] font-semibold leading-[1.04] tracking-tightest text-umber lg:col-span-7">
            
            Your Growth Deserves More Than <span className="text-electric-press">Ordinary</span> Solutions.
          </h2>
          <p className="text-lg leading-relaxed text-graphite lg:col-span-5 lg:self-end">
            From building your digital presence to designing intelligent experiences, we bring
            creativity, strategy, and technology together to move your business forward.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <ul className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-y border-haze py-7">
            {capabilities.map((capability, index) =>
            <li key={capability} className="flex items-center gap-6">
                {index > 0 &&
              <span className="hidden h-1.5 w-1.5 rotate-45 bg-electric md:block" aria-hidden="true" />
              }
                <span className="font-display text-[13px] font-medium uppercase tracking-[0.2em] text-umber md:text-sm">
                  {capability}
                </span>
              </li>
            )}
          </ul>
        </Reveal>
      </Container>
    </section>);

}