import React from 'react';
import { ArrowUpRightIcon, ClockIcon, GlobeIcon, MailIcon, MessageCircleIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { InquiryForm } from '../components/inquiry/InquiryForm';
import { company, socialLinks } from '../data/company';
import { SocialIcon } from '../components/brand/SocialIcon';
import { usePageMeta } from '../hooks/usePageMeta';
import { whatsappLink } from '../utils/whatsapp';

export function Contact() {
  usePageMeta(
    'Contact',
    'Contact INK IT Solution about digital marketing, design, or AI projects. Send an inquiry, email us, or chat on WhatsApp.'
  );

  const channels = [
  {
    icon: MailIcon,
    label: 'Email',
    value: company.email,
    href: `mailto:${company.email}`,
    external: false
  },
  {
    icon: MessageCircleIcon,
    label: 'WhatsApp',
    value: company.whatsappDisplay,
    href: whatsappLink(),
    external: true
  }];


  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's Talk About What You're Building."
        description="Tell us where your business is today and where you want it to go. We reply to every inquiry within one business day."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Contact', to: '/contact' }]
        } />
      

      <section className="pb-20 md:pb-28" aria-label="Contact details and inquiry form">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="space-y-10 lg:col-span-4">
            <ul className="space-y-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noreferrer' : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-ink-line p-5 transition-colors duration-200 ease-out hover:border-electric/50 hover:bg-ink-2">
                      
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric/15 text-cyan">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] text-mist">{channel.label}</span>
                        <span className="block truncate text-cloud">{channel.value}</span>
                      </span>
                      <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-mist transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </li>);

              })}
            </ul>

            <ul className="space-y-4 text-[15px] text-mist">
              <li className="flex items-center gap-3">
                <ClockIcon className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                {company.responseTime}
              </li>
              <li className="flex items-center gap-3">
                <GlobeIcon className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                {company.availability}
              </li>
            </ul>

            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Follow us</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {socialLinks.map((link) =>
                <li key={link.label}>
                    <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${company.displayName} on ${link.name} (opens in a new tab)`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink-line px-4 py-2 text-[14px] text-cloud transition-colors duration-200 ease-out hover:border-electric/60 hover:text-cyan">
                    
                      <SocialIcon label={link.label} className="h-4 w-4" />
                      {link.name}
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-electric/30 bg-ink-card p-6">
              <p className="font-display text-lg font-semibold text-cloud">Free project consultation</p>
              <p className="mt-2 text-[15px] leading-relaxed text-mist">
                Every project starts with a free, no-obligation call to understand your goals and recommend the right
                next step.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="rounded-[24px] border border-ink-line bg-ink-2 p-6 sm:p-8 md:p-10">
              <h2 className="font-display text-2xl font-semibold text-cloud md:text-3xl">Send a business inquiry</h2>
              <p className="mt-2 text-mist">Fields marked * are required.</p>
              <div className="mt-8">
                <InquiryForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>);

}