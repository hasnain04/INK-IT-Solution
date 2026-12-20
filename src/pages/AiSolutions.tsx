import React from 'react';
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { FinalCta } from '../components/sections/FinalCta';
import { aiCapabilities, aiPrinciples, aiUseCases } from '../data/ai';
import { roadmap } from '../data/about';
import { services } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

const AI_IMAGE = "/fr8d600jon_oejDwG6OyXlyup7oXGbsLJHgjDwq4ldCTtCrsmHXCGvyTULpR6_vrPyi4OjVcwRf4S86xk8lUQ9jHH1a8zfuxxFiLPomaz3d4OJOqnK1IIh43UNUMw47NpYhms8jMd2Sv5wrhms5bGHlBdQFONJyOAnTrOJAiDHlgWZB-I2Df_EfjgzWG6xYB.jpg";

const aiService = services.find((service) => service.slug === 'ai-solutions');

export function AiSolutions() {
  usePageMeta(
    'AI Solutions',
    'AI-powered marketing, intelligent design, business automation, and AI integration — how INK IT Solution puts artificial intelligence to work for growing businesses.'
  );

  return (
    <>
      <PageHero
        eyebrow="AI Solutions"
        title={
        <>
            AI Isn't a Service We Sell.
            <span className="text-gradient block pb-1">It's How We Work.</span>
          </>
        }
        description="Artificial intelligence is the technology layer behind everything at INK IT Solution — from the research behind a campaign to the workflows that run your operations."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'AI Solutions', to: '/ai-solutions' }]
        }
        actions={
        <>
            <Button to="/quote?service=AI%20Solutions" size="lg" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              Book an AI Consultation
            </Button>
            <Button to="#use-cases" size="lg" variant="secondary">
              See use cases
            </Button>
          </>
        } />
      

      <section className="relative overflow-hidden" aria-hidden="true">
        <Container>
          <div className="relative aspect-[21/9] overflow-hidden rounded-[24px] border border-ink-line">
            <img src={AI_IMAGE} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="capabilities-title">
        <Container>
          <SectionHeading
            eyebrow="AI capabilities"
            title={<span id="capabilities-title">Four Ways Intelligence Moves Your Business Forward.</span>} />
          
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line md:grid-cols-2">
            {aiCapabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <li key={capability.title} className="bg-ink p-6 md:p-10">
                  <Icon className="h-7 w-7 text-cyan" aria-hidden="true" />
                  <h3 className="mt-8 font-display text-2xl font-semibold text-cloud">{capability.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-mist">{capability.text}</p>
                </li>);

            })}
          </ul>
        </Container>
      </section>

      <section id="use-cases" className="bg-ink-2 py-20 md:py-28" aria-labelledby="use-cases-title">
        <Container>
          <SectionHeading
            eyebrow="Applications"
            title={<span id="use-cases-title">Where AI Makes a Practical Difference.</span>}
            description="Real applications across marketing, design, operations, and the tools you already use." />
          
          <ul className="mt-14 grid gap-4 md:grid-cols-2">
            {aiUseCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <Reveal as="li" key={useCase.title} delay={index % 2 * 0.05} className="flex h-full flex-col rounded-2xl border border-ink-line bg-ink p-8">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric/15 text-cyan">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-cloud">{useCase.title}</h3>
                  </div>
                  <p className="mt-5 text-mist">{useCase.intro}</p>
                  <ul className="mt-6 space-y-3 border-t border-ink-line pt-6">
                    {useCase.points.map((point) =>
                    <li key={point} className="flex gap-3 text-cloud/90">
                        <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                        {point}
                      </li>
                    )}
                  </ul>
                </Reveal>);

            })}
          </ul>
        </Container>
      </section>

      <section className="bg-cloud py-20 text-umber md:py-28" aria-labelledby="principles-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="light"
              eyebrow="Our approach"
              title={<span id="principles-title">Responsible, Human-Led AI.</span>}
              description="Intelligent tools amplify our team's judgement — they never replace it." />
            
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {aiPrinciples.map((principle) =>
            <li key={principle.title} className="border-t border-haze py-7">
                <h3 className="font-display text-xl font-semibold">{principle.title}</h3>
                <p className="mt-2.5 leading-relaxed text-graphite">{principle.text}</p>
              </li>
            )}
          </ul>
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="vision-title">
        <Container>
          <SectionHeading
            eyebrow="Future technology vision"
            title={<span id="vision-title">From AI-Assisted Services to Intelligent Products.</span>}
            description="Our roadmap takes INK IT Solution from an AI-first agency to a technology company building its own intelligent products." />
          
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((phase, index) =>
            <Reveal as="li" key={phase.phase} delay={index * 0.05} className="flex h-full flex-col rounded-2xl border border-ink-line bg-ink-card/50 p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm text-cyan">{phase.phase}</span>
                  <span className="rounded-full border border-ink-line px-2.5 py-1 text-[12px] text-mist">{phase.status}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-cloud">{phase.title}</h3>
                <ul className="mt-4 space-y-2 text-[14.5px] text-mist">
                  {phase.items.map((item) =>
                <li key={item}>{item}</li>
                )}
                </ul>
              </Reveal>
            )}
          </ol>
        </Container>
      </section>

      {aiService &&
      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="ai-faq-title">
          <Container className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="FAQs" title={<span id="ai-faq-title">AI, Explained Plainly.</span>} />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={aiService.faqs} />
            </div>
          </Container>
        </section>
      }

      <FinalCta
        title="Let's Find Where AI Fits in Your Business."
        primaryLabel="Book an AI Consultation"
        primaryTo="/quote?service=AI%20Solutions" />
      
    </>);

}