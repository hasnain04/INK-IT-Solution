import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRightIcon, SparklesIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Eyebrow } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { aiCapabilities, aiLayer } from '../../data/ai';

const AI_IMAGE = "/fr8d600jon_oejDwG6OyXlyup7oXGbsLJHgjDwq4ldCTtCrsmHXCGvyTULpR6_vrPyi4OjVcwRf4S86xk8lUQ9jHH1a8zfuxxFiLPomaz3d4OJOqnK1IIh43UNUMw47NpYhms8jMd2Sv5wrhms5bGHlBdQFONJyOAnTrOJAiDHlgWZB-I2Df_EfjgzWG6xYB.jpg";


/** The core differentiator: AI as the layer behind every division. */
export function AiSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-32" aria-labelledby="ai-title">
      <img
        src={AI_IMAGE}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-70 lg:w-[72%]"
        style={{
          maskImage: 'linear-gradient(90deg, transparent 0%, #000 45%, #000 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 45%, #000 80%, transparent 100%)'
        }} />
      
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #100D0B 0%, transparent 18%, transparent 75%, #100D0B 100%)' }} />
      
      <div
        aria-hidden="true"
        className="warm-drift pointer-events-none absolute -left-[10%] top-[20%] h-[60%] w-[60%]"
        style={{ background: 'radial-gradient(ellipse at center, rgba(242,106,33,0.14), transparent 65%)' }} />
      

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <Eyebrow>The future is intelligent</Eyebrow>
            <h2
              id="ai-title"
              className="mt-6 font-display text-[clamp(2.3rem,5.2vw_+_1rem,5.2rem)] font-semibold leading-[0.98] tracking-tightest text-cloud">
              
              Not Just Digital.
              <span className="text-gradient block pb-1">Intelligently Digital.</span>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist">
              Artificial intelligence is changing how businesses operate, compete, and grow. At INK IT
              SOLUTION, we integrate AI-powered workflows and intelligent technologies into digital
              strategies to create smarter, faster, and more effective solutions.
            </p>
            <Button
              to="/ai-solutions"
              size="lg"
              className="mt-10"
              trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              
              Discover Our AI Approach
            </Button>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <div className="relative overflow-hidden rounded-2xl border border-electric/25 bg-ink-2/70 p-5 shadow-panel backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-ink-line pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-electric/15 text-cyan" aria-hidden="true">
                    <SparklesIcon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-semibold text-cloud">Ink Intelligence Layer</p>
                    <p className="text-[12.5px] text-mist">AI behind every division</p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-cyan/10 px-2.5 py-1 text-[11.5px] font-semibold text-cyan">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
                  Active
                </span>
              </div>

              <ul className="relative mt-2">
                {!reduce &&
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-electric/15 to-transparent"
                  animate={{ top: ['-10%', '100%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />

                }
                {aiLayer.map((row) =>
                <li
                  key={row.division}
                  className="grid grid-cols-[88px_1fr] items-center gap-4 border-b border-ink-line/70 py-4 last:border-b-0">
                  
                    <span className="font-display text-lg font-semibold text-cloud">{row.division}</span>
                    <span className="min-w-0">
                      <span className="block text-[12px] uppercase tracking-eyebrow text-mist">{row.area}</span>
                      <span className="mt-0.5 block truncate text-[14.5px] text-cloud">{row.task}</span>
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
          {aiCapabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Reveal as="li" key={capability.title} delay={index * 0.05} className="bg-ink/90 p-7 backdrop-blur">
                <Icon className="h-6 w-6 text-cyan" aria-hidden="true" />
                <h3 className="mt-6 font-display text-xl font-semibold text-cloud">{capability.title}</h3>
                <p className="mt-2.5 leading-relaxed text-mist">{capability.text}</p>
              </Reveal>);

          })}
        </ul>
      </Container>
    </section>);

}