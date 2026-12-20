import React from 'react';
import { CheckIcon, DownloadIcon, ExternalLinkIcon, MessageSquareTextIcon, SmartphoneIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import type { AppRelease } from '../../types/content';

interface AppShowcaseProps {
  app: AppRelease;
  onFeedback: () => void;
}

/** One published app: its showcase, what it does, and the APK download. */
export function AppShowcase({ app, onFeedback }: AppShowcaseProps) {
  const released = new Date(app.releasedOn).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const meta = [
  { label: 'Platform', value: app.platform },
  { label: 'Version', value: app.version },
  { label: 'Requires', value: app.requires },
  { label: 'Published', value: released }];


  return (
    <article className="overflow-hidden rounded-[28px] border border-ink-line bg-ink-2" aria-labelledby={`app-${app.slug}-title`}>
      <div className="grid lg:grid-cols-12">
        <div className="relative lg:col-span-7" style={{ backgroundColor: app.colors.primary }}>
          <img
            src={app.image}
            alt={`${app.name} app screens: splash, sign in, home, progress, Quran library, reminders, and audio player`}
            className="h-full w-full object-cover object-top"
            loading="lazy" />
          
        </div>

        <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-[12.5px] font-medium text-cyan">
              <SmartphoneIcon className="h-3.5 w-3.5" aria-hidden="true" />
              {app.platform} · {app.version}
            </span>
            <span className="rounded-full border border-ink-line px-3 py-1 text-[12.5px] text-mist">{app.type}</span>
          </div>

          <h2 id={`app-${app.slug}-title`} className="mt-5 font-display text-[34px] font-semibold leading-tight tracking-[-0.02em] text-cloud md:text-[42px]">
            {app.name}
          </h2>
          <p className="mt-1 text-[15px]" style={{ color: app.colors.accent }}>
            {app.tagline}
          </p>
          <p className="mt-4 leading-relaxed text-mist">{app.description}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {app.features.map((feature) =>
            <li key={feature.title} className="flex gap-2.5">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>
                  <span className="block text-[14.5px] font-medium text-cloud">{feature.title}</span>
                  <span className="block text-[13.5px] leading-relaxed text-mist">{feature.text}</span>
                </span>
              </li>
            )}
          </ul>

          <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-ink-line pt-6 text-[13.5px]">
            {meta.map((item) =>
            <div key={item.label}>
                <dt className="text-mist">{item.label}</dt>
                <dd className="mt-0.5 text-cloud">{item.value}</dd>
              </div>
            )}
          </dl>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Button href={app.downloadUrl} size="lg" className="w-full" trailingIcon={<DownloadIcon className="h-4 w-4" />}>
              Download APK
            </Button>
            <Button variant="secondary" size="lg" className="w-full" onClick={onFeedback} trailingIcon={<MessageSquareTextIcon className="h-4 w-4" />}>
              Give Feedback
            </Button>
          </div>
          {app.sourceUrl &&
          <a
            href={app.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 self-start text-[13.5px] text-mist transition-colors duration-200 ease-out hover:text-cyan">
            
              Download not starting? Open it in Google Drive
              <ExternalLinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          }
        </div>
      </div>
    </article>);

}