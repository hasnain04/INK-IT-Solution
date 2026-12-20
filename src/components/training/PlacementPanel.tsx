import React from 'react';
import { BriefcaseIcon, CheckIcon, InfoIcon } from 'lucide-react';
import { placementSupport } from '../../data/training';

/** Career placement support, with its honest disclaimer always visible. */
export function PlacementPanel() {
  return (
    <div className="grid gap-8 rounded-[24px] border border-ink-line bg-ink-card p-6 md:p-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-umber">
          <BriefcaseIcon className="h-[22px] w-[22px]" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-[26px] font-semibold leading-tight text-cloud md:text-3xl">
          {placementSupport.title}
        </h3>
        <p className="mt-3 leading-relaxed text-mist">{placementSupport.text}</p>
      </div>
      <div className="lg:col-span-7">
        <ul className="grid gap-3 sm:grid-cols-2">
          {placementSupport.items.map((item) =>
          <li key={item} className="flex gap-3 leading-relaxed text-cloud/90">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              {item}
            </li>
          )}
        </ul>
        <p className="mt-6 flex gap-2.5 border-t border-ink-line pt-5 text-[13.5px] leading-relaxed text-mist">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {placementSupport.disclaimer}
        </p>
      </div>
    </div>);

}