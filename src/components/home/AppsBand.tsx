import React from 'react';
import { ArrowUpRightIcon, DownloadIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { apps } from '../../data/apps';

/** Homepage pointer to the newest app available to download and test. */
export function AppsBand() {
  const latest = apps[0];
  if (!latest) return null;

  return (
    <section className="py-16 md:py-20" aria-labelledby="apps-band-title">
      <Container>
        <Reveal className="grid items-center gap-8 overflow-hidden rounded-[24px] border border-ink-line bg-ink-2 md:grid-cols-2">
          <div className="h-56 md:h-full md:min-h-[320px]" style={{ backgroundColor: latest.colors.primary }}>
            <img src={latest.image} alt={`${latest.name} app screens`} loading="lazy" className="h-full w-full object-cover object-top" />
          </div>
          <div className="px-6 pb-8 md:py-10 md:pl-0 md:pr-10">
            <p className="text-[13px] font-medium text-cyan">New · Try our apps</p>
            <h2 id="apps-band-title" className="mt-2 font-display text-2xl font-semibold text-cloud md:text-[32px] md:leading-tight">
              {latest.name} is ready to test.
            </h2>
            <p className="mt-3 leading-relaxed text-mist">
              {latest.type}. Download the APK, use it on your Android phone, and help us shape the next release with your feedback.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={latest.downloadUrl} size="lg" trailingIcon={<DownloadIcon className="h-4 w-4" />}>
                Download APK
              </Button>
              <Button to="/apps" variant="secondary" size="lg" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
                See All Apps
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>);

}