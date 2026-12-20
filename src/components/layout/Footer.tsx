import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, MailIcon, MessageCircleIcon } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { Container } from '../ui/Container';
import { footerColumns } from '../../data/navigation';
import { company, socialLinks } from '../../data/company';
import { SocialIcon } from '../brand/SocialIcon';
import { whatsappLink } from '../../utils/whatsapp';

export function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <Container className="pb-8 pt-12 md:pb-10 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs leading-relaxed text-mist">{company.description}</p>
            <ul className="mt-6 space-y-2.5">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex items-center gap-2.5 text-[15px] text-cloud transition-colors duration-200 ease-out hover:text-cyan">
                  
                  <MailIcon className="h-4 w-4 text-mist" aria-hidden="true" />
                  {company.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-[15px] text-cloud transition-colors duration-200 ease-out hover:text-cyan">
                  
                  <MessageCircleIcon className="h-4 w-4 text-mist" aria-hidden="true" />
                  WhatsApp: {company.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-10 lg:col-span-8">
            {footerColumns.map((column) =>
            <div key={column.title}>
                <h3 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">{column.title}</h3>
                <ul className="mt-3 space-y-0.5 md:mt-5 md:space-y-3">
                  {column.links.map((link) =>
                <li key={link.label}>
                      <Link
                    to={link.to}
                    className="inline-flex min-h-[40px] items-center text-[15px] text-cloud/90 transition-colors duration-200 ease-out hover:text-cyan md:min-h-0">
                    
                        {link.label}
                      </Link>
                    </li>
                )}
                </ul>
              </div>
            )}
            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Connect</h3>
              <ul className="mt-3 space-y-0.5 md:mt-5 md:space-y-3">
                {socialLinks.map((link) =>
                <li key={link.label}>
                    <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${company.displayName} on ${link.name} (opens in a new tab)`}
                    className="group inline-flex min-h-[40px] items-center gap-2 text-[15px] text-cloud/90 transition-colors duration-200 ease-out hover:text-cyan md:min-h-0">
                    
                      <SocialIcon label={link.label} className="h-4 w-4" />
                      {link.name}
                      <ArrowUpRightIcon
                      className="h-3.5 w-3.5 text-mist transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px"
                      aria-hidden="true" />
                    
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 select-none text-balance font-display text-[clamp(2.25rem,6.6vw,6.5rem)] font-semibold leading-[0.98] tracking-tightest text-ink-line/80">
          
          Innovation, Newness, Key to Success.
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-ink-line pt-8 text-[13.5px] text-mist md:flex-row md:items-center md:justify-between">
          <p>© 2026 INK IT SOLUTION. All Rights Reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link to="/privacy" className="inline-flex min-h-[40px] items-center transition-colors duration-200 ease-out hover:text-cloud md:min-h-0">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="inline-flex min-h-[40px] items-center transition-colors duration-200 ease-out hover:text-cloud md:min-h-0">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>);

}