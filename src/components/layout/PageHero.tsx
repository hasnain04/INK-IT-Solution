import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';
import { Container } from '../ui/Container';
import { Eyebrow } from '../ui/SectionHeading';
import type { NavItem } from '../../types/content';

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  breadcrumb?: NavItem[];
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, breadcrumb, actions, children }: PageHeroProps) {
  return (
    <section
      className="relative overflow-hidden pb-10 pt-24 md:pb-20 md:pt-44"
      style={{
        backgroundImage:
        'radial-gradient(ellipse 60% 55% at 85% 0%, rgba(242,106,33,0.14), transparent 70%), radial-gradient(ellipse 40% 40% at 100% 30%, rgba(245,166,35,0.07), transparent 70%)'
      }}>
      
      <div aria-hidden="true" className="tech-grid absolute inset-0" />
      <Container className="relative">
        {breadcrumb &&
        <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-mist">
              {breadcrumb.map((item, index) =>
            <li key={item.to} className="flex items-center gap-1.5">
                  {index > 0 && <ChevronRightIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                  {index === breadcrumb.length - 1 ?
              <span aria-current="page" className="text-cloud">
                      {item.label}
                    </span> :

              <Link to={item.to} className="transition-colors duration-200 ease-out hover:text-cloud">
                      {item.label}
                    </Link>
              }
                </li>
            )}
            </ol>
          </nav>
        }
        <div className="max-w-4xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-balance font-display text-[clamp(2.15rem,5.2vw_+_0.9rem,5rem)] font-semibold leading-[1.04] tracking-tightest text-cloud md:mt-5">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-mist md:mt-6 md:text-lg">{description}</p>
          {actions &&
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-9">{actions}</div>
          }
        </div>
        {children}
      </Container>
    </section>);

}