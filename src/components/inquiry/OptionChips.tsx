import React from 'react';
import { CheckIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface OptionChipsProps {
  legend: string;
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
}

/** Multi-select chips rendered as an accessible checkbox group. */
export function OptionChips({ legend, options, selected, onToggle }: OptionChipsProps) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-cloud">
        {legend} <span className="font-normal text-mist">(optional)</span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <label
              key={option}
              className={cn(
                'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[14px] md:min-h-[40px]',
                'transition-colors duration-200 ease-out focus-within:ring-2 focus-within:ring-cyan',
                active ?
                'border-electric bg-electric/15 text-cloud' :
                'border-ink-line text-mist hover:border-mist/50 hover:text-cloud'
              )}>
              
              <input
                type="checkbox"
                className="sr-only"
                checked={active}
                onChange={() => onToggle(option)} />
              
              {active && <CheckIcon className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />}
              {option}
            </label>);

        })}
      </div>
    </fieldset>);

}