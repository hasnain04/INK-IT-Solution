import React, { useState } from 'react';
import { ArrowDownIcon, InfoIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AppShowcase } from '../components/apps/AppShowcase';
import { AppFeedbackForm } from '../components/apps/AppFeedbackForm';
import { apps, installSteps } from '../data/apps';
import { usePageMeta } from '../hooks/usePageMeta';

export function Apps() {
  usePageMeta(
    'Our Apps',
    'Download and try Android apps built by INK IT Solution, then share your feedback to help shape the next version.'
  );
  const [feedbackApp, setFeedbackApp] = useState(apps[0]?.slug ?? '');
  // Remount the form when a different app is chosen so it starts fresh.
  const [formKey, setFormKey] = useState(0);

  const openFeedback = (slug: string) => {
    if (slug !== feedbackApp) {
      setFeedbackApp(slug);
      setFormKey((key) => key + 1);
    }
    document.getElementById('feedback')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHero
        eyebrow="Our apps"
        title="Try What We're Building."
        description="Apps designed and developed by the INK IT Solution team. Download the APK, use it on your Android phone, and tell us what you think — your feedback shapes every release."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Our Apps', to: '/apps' }]
        }
        actions={
        <Button size="lg" onClick={() => document.getElementById('apps-list')?.scrollIntoView({ behavior: 'smooth' })} trailingIcon={<ArrowDownIcon className="h-4 w-4" />}>
            Browse Apps
          </Button>
        } />
      

      <section id="apps-list" className="scroll-mt-24 pb-16 md:pb-24" aria-label="Published apps">
        <Container className="space-y-8">
          {apps.map((app) =>
          <Reveal key={app.slug}>
              <AppShowcase app={app} onFeedback={() => openFeedback(app.slug)} />
            </Reveal>
          )}
        </Container>
      </section>

      <section className="bg-cream py-16 text-umber md:py-24" aria-labelledby="install-title">
        <Container>
          <h2 id="install-title" className="font-display text-3xl font-semibold tracking-[-0.02em] md:text-[40px]">
            How to install
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {installSteps.map((step, index) =>
            <li key={step.title} className="border-t border-haze pt-5">
                <span className="font-display text-[15px] font-semibold tabular-nums text-electric-deep">Step {index + 1}</span>
                <h3 className="mt-2 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite">{step.text}</p>
              </li>
            )}
          </ol>
          <p className="mt-10 flex max-w-3xl gap-2.5 text-[14.5px] leading-relaxed text-graphite">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-electric-deep" aria-hidden="true" />
            These are test builds for Android phones and tablets only — they can't be installed on iPhone. Android may warn
            that the app is from an unknown source; that's normal for apps installed outside the Play Store.
          </p>
        </Container>
      </section>

      <section id="feedback" className="scroll-mt-24 py-20 md:py-28" aria-labelledby="feedback-title">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Feedback"
              title={<span id="feedback-title">Used the App? Tell Us Everything.</span>}
              description="Every message goes straight to our development team. Honest feedback — good and bad — is exactly what we need." />
            
          </div>
          <div className="lg:col-span-8">
            <div className="rounded-[24px] border border-ink-line bg-ink-2 p-6 sm:p-8 md:p-10">
              <AppFeedbackForm key={formKey} initialApp={feedbackApp} />
            </div>
          </div>
        </Container>
      </section>
    </>);

}