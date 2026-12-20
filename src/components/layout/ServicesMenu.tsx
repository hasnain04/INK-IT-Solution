import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, ChevronDownIcon, GraduationCapIcon } from 'lucide-react';
import { services } from '../../data/services';
import { cn } from '../../utils/cn';

/** Desktop "Services" nav item with a categorized dropdown. */
export function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number>();
  const wrapper = useRef<HTMLLIElement>(null);
  const location = useLocation();
  const active = location.pathname.startsWith('/services') || location.pathname.startsWith('/training');

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <li ref={wrapper} className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((current) => !current)}
        className={cn(
          'relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[14px] transition-colors duration-200 ease-out',
          active || open ? 'text-cloud' : 'text-mist hover:text-cloud'
        )}>
        
        Services
        <ChevronDownIcon
          className={cn('h-3.5 w-3.5 transition-transform duration-200 ease-out', open && 'rotate-180')}
          aria-hidden="true" />
        
        {active && <ActiveDot />}
      </button>

      <AnimatePresence>
        {open &&
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="absolute left-1/2 top-full w-[660px] -translate-x-1/2 pt-3">
          
            <div className="overflow-hidden rounded-2xl border border-ink-line bg-ink-2/95 shadow-panel backdrop-blur-xl">
              <ul className="grid grid-cols-2 gap-1 p-3">
                {services.map((service) => {
                const Icon = service.icon;
                return (
                  <li key={service.slug}>
                      <Link
                      to={service.slug === 'ai-solutions' ? '/ai-solutions' : `/services/${service.slug}`}
                      className="group flex gap-3.5 rounded-xl p-3 transition-colors duration-200 ease-out hover:bg-white/[0.04]">
                      
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink-line bg-ink-card text-cyan transition-colors duration-200 ease-out group-hover:border-electric/50">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[14.5px] font-medium text-cloud">{service.title}</span>
                          <span className="mt-0.5 block truncate text-[13px] text-mist">
                            {service.highlights.slice(0, 3).join(' · ')}
                          </span>
                        </span>
                      </Link>
                    </li>);

              })}
              </ul>
              <div className="flex items-center justify-between border-t border-ink-line bg-ink/60 px-6 py-3.5">
                <Link to="/training" className="group inline-flex items-center gap-2 text-[13.5px] text-cloud transition-colors duration-200 ease-out hover:text-cyan">
                  <GraduationCapIcon className="h-4 w-4 text-cyan" aria-hidden="true" />
                  <span>
                    <span className="font-medium">IT Training</span>
                    <span className="text-mist"> · 4 courses, enroll online</span>
                  </span>
                </Link>
                <Link
                to="/services"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-cyan">
                
                  All services
                  <ArrowRightIcon
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                  aria-hidden="true" />
                
                </Link>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </li>);

}

export function ActiveDot() {
  return (
    <span
      aria-hidden="true"
      className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan" />);


}