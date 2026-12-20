import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { HeroVisual } from './HeroVisual';

const ease: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, ease, delay }
  });

  return (
    <section
      className="relative overflow-hidden pb-12 pt-24 md:pb-16 md:pt-40 lg:min-h-[100svh] lg:pb-24"
      aria-labelledby="hero-title"
      style={{
        backgroundImage:
        'radial-gradient(ellipse 55% 60% at 78% 40%, rgba(242,106,33,0.14), transparent 70%), radial-gradient(ellipse 35% 40% at 10% 100%, rgba(168,63,36,0.12), transparent 70%)'
      }}>
      
      <div aria-hidden="true" className="tech-grid absolute inset-0" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease, delay: 0.1 }}
        className="absolute inset-y-0 right-0 hidden w-[62%] lg:block">
        
        <HeroVisual layout="bleed" className="absolute inset-0" />
      </motion.div>
      {/* minmax(0,1fr) stops any child's min-content from widening the column past the viewport. */}
      <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:min-h-[calc(100svh-14rem)] lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 min-w-0 lg:col-span-6 xl:col-span-6">
          <motion.p
            {...enter(0)}
            className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-ink-line bg-ink-2/60 py-1.5 pl-2 pr-3.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-mist backdrop-blur sm:pr-4 sm:text-[11.5px] sm:tracking-eyebrow">
            
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            AI-First Digital Growth &amp; Technology
          </motion.p>

          <motion.h1
            {...enter(0.06)}
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.5rem,6.4vw_+_1rem,6.1rem)] font-semibold leading-[1] tracking-tightest text-cloud md:mt-7">
            
            Ideas Into Impact.
            <span className="text-gradient block pb-1">Powered by AI.</span>
          </motion.h1>

          <motion.p {...enter(0.12)} className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-mist md:mt-7 md:text-[19px]">
            We help businesses grow, innovate, and stand out through intelligent digital marketing,
            creative design, and AI-powered technology solutions.
          </motion.p>

          <motion.div
            {...enter(0.18)}
            className="mt-8 grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto sm:flex-row sm:flex-wrap md:mt-10">
            
            <Button
              to="/quote"
              size="lg"
              className="w-full px-6 sm:w-auto sm:px-7"
              trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              
              Start a Project
            </Button>
            <Button
              to="/services"
              size="lg"
              variant="secondary"
              className="w-full px-6 sm:w-auto sm:px-7"
              trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
              
              Explore Our Services
            </Button>
          </motion.div>

          <motion.ul
            {...enter(0.24)}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ink-line pt-5 text-[13px] text-mist sm:gap-x-4 md:mt-12 md:pt-6 md:text-[13.5px]">
            
            {['Creative Thinking', 'Intelligent Technology', 'Measurable Growth'].map((item, index) =>
            <li key={item} className="flex items-center gap-4">
                {index > 0 && <span className="h-1 w-1 rounded-full bg-electric" aria-hidden="true" />}
                {item}.
              </li>
            )}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease, delay: 0.1 }}
          className="-mx-5 -mt-10 min-w-0 sm:-mx-8 lg:hidden">
          
          {/* Bleeds through the container gutters to the screen edges; edges fade to transparent. */}
          <HeroVisual layout="inline" className="relative h-[min(118vw,620px)] w-full" />
        </motion.div>
      </Container>
    </section>);

}