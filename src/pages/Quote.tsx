import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { InquiryForm } from '../components/inquiry/InquiryForm';
import { usePageMeta } from '../hooks/usePageMeta';

const included = [
'A free consultation call about your goals',
'A recommended scope and approach',
'A clear timeline and transparent pricing',
'No obligation to proceed'];


export function Quote() {
  usePageMeta(
    'Get a Quote',
    'Request a project quote from INK IT Solution for marketing, design, development, or AI solutions.'
  );
  const [params] = useSearchParams();
  const service = params.get('service') ?? '';

  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title="Start Your Project."
        description="Share a few details about your business and project. It takes about two minutes, and you'll hear back within one business day."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Get a Quote', to: '/quote' }]
        } />
      

      <section className="pb-20 md:pb-28" aria-label="Project inquiry">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="order-last lg:order-first lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-display text-2xl font-semibold text-cloud">What you'll receive</h2>
              <ul className="mt-6 space-y-4">
                {included.map((item) =>
                <li key={item} className="flex gap-3 text-cloud/90">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                    {item}
                  </li>
                )}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="rounded-[24px] border border-ink-line bg-ink-2 p-6 sm:p-8 md:p-10">
              <InquiryForm key={service} initialService={service} />
            </div>
          </div>
        </Container>
      </section>
    </>);

}