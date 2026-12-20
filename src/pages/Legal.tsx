import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { company } from '../data/company';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalProps {
  kind: 'privacy' | 'terms';
}

const content = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'How INK IT Solution collects, uses, and protects the information you share with us.',
    sections: [
    {
      heading: 'Information we collect',
      text: 'When you submit an inquiry, we collect the details you provide — such as your name, company, email address, phone number, and project information — so we can respond to you.'
    },
    {
      heading: 'How we use it',
      text: 'We use your information only to reply to your inquiry, prepare proposals, and deliver agreed services. We never sell your personal information.'
    },
    {
      heading: 'Analytics',
      text: 'We may use privacy-respecting analytics to understand how visitors use this website, so we can improve it.'
    },
    {
      heading: 'Your rights',
      text: `You can request access to, correction of, or deletion of your data at any time by emailing ${company.email}.`
    }]

  },
  terms: {
    title: 'Terms & Conditions',
    intro: 'The terms that apply when you use this website and engage INK IT Solution for services.',
    sections: [
    {
      heading: 'Use of this website',
      text: 'Content on this website is provided for general information. Concept projects are illustrative and are clearly labelled as such.'
    },
    {
      heading: 'Services',
      text: 'Each engagement is governed by a written proposal or agreement that defines scope, timeline, pricing, and deliverables.'
    },
    {
      heading: 'Intellectual property',
      text: 'Upon full payment, ownership of final deliverables transfers to the client as defined in the project agreement.'
    },
    {
      heading: 'Contact',
      text: `Questions about these terms can be sent to ${company.email}.`
    }]

  }
};

export function Legal({ kind }: LegalProps) {
  const page = content[kind];
  usePageMeta(page.title, page.intro);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={page.title}
        description={page.intro}
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: page.title, to: kind === 'privacy' ? '/privacy' : '/terms' }]
        }>
        
        <p className="mt-6 text-[14px] text-mist">Draft for review · Last updated November 2026</p>
      </PageHero>
      <section className="pb-24">
        <Container>
          <div className="mx-auto max-w-[68ch] space-y-10">
            {page.sections.map((section) =>
            <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold text-cloud">{section.heading}</h2>
                <p className="mt-3 text-[17px] leading-relaxed text-mist">{section.text}</p>
              </section>
            )}
          </div>
        </Container>
      </section>
    </>);

}