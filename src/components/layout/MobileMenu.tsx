import React, { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRightIcon, ChevronRightIcon, HomeIcon, ImageIcon, InfoIcon, LayersIcon, LayoutGridIcon, MailIcon, NewspaperIcon, SparklesIcon, UsersIcon, XIcon, BoxIcon, GraduationCapIcon, SmartphoneIcon, BriefcaseIcon, MessageCircleIcon, PenToolIcon as FigmaIcon } from "lucide-react";
import { socialLinks } from "../../data/company";
import { SocialIcon } from "../brand/SocialIcon";
import { whatsappLink } from "../../utils/whatsapp";
import { Button } from "../ui/Button";
import { mainNav } from "../../data/navigation";
import { services } from "../../data/services";
import { company } from "../../data/company";
import { useIsPhone } from "../../hooks/useMediaQuery";
import { cn } from "../../utils/cn";
interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}
const pageIcons: Record<string, BoxIcon> = {
  '/': HomeIcon,
  '/services': LayersIcon,
  '/training': GraduationCapIcon,
  '/ai-solutions': SparklesIcon,
  '/work': LayoutGridIcon,
  '/portfolio': FigmaIcon,
  '/team': UsersIcon,
  '/gallery': ImageIcon,
  '/about': InfoIcon,
  '/insights': NewspaperIcon,
  '/apps': SmartphoneIcon,
  '/careers': BriefcaseIcon,
  '/contact': MailIcon
};
const pages = [...mainNav.slice(0, 2), {
  label: 'IT Training',
  to: '/training'
}, ...mainNav.slice(2), {
  label: 'Design Portfolio',
  to: '/portfolio'
}, {
  label: 'Our Apps',
  to: '/apps'
}, {
  label: 'Careers',
  to: '/careers'
}, {
  label: 'Contact Us',
  to: '/contact'
}];
const ease: [number, number, number, number] = [0.32, 0.72, 0, 1];

/**
 * Phones: a bottom sheet opened from the tab bar.
 * Tablets/small laptops: a right-hand drawer opened from the header menu button.
 */
export function MobileMenu({
  open,
  onClose
}: MobileMenuProps) {
  const phone = useIsPhone();
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);
  const hidden = phone ? {
    y: '100%'
  } : {
    x: '100%'
  };
  return <AnimatePresence>
      {open && <>
          <motion.div key="menu-backdrop" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} transition={{
        duration: 0.2,
        ease: 'easeOut'
      }} onClick={onClose} aria-hidden="true" className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm xl:hidden" />
          <motion.div key="menu-panel" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu" initial={hidden} animate={{
        x: 0,
        y: 0
      }} exit={hidden} transition={{
        duration: 0.28,
        ease
      }} className={cn('fixed z-[61] flex flex-col bg-ink-2 shadow-panel xl:hidden', phone ? 'inset-x-0 bottom-0 max-h-[88dvh] rounded-t-[28px] border-t border-ink-line' : 'inset-y-0 right-0 w-[420px] max-w-[90vw] border-l border-ink-line')}>
            {phone && <span aria-hidden="true" className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-ink-line" />}

            <div className={cn('flex shrink-0 items-center justify-between px-5', phone ? 'pb-2 pt-3' : 'h-[76px] border-b border-ink-line')}>
              <p className="font-display text-lg font-semibold text-cloud">Menu</p>
              <button ref={closeButton} type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-line text-cloud transition-colors duration-200 ease-out hover:border-electric/60">
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="All pages" className="flex-1 overflow-y-auto overscroll-contain px-5 pb-4 pt-3">
              <ul className="grid grid-cols-2 gap-2.5">
                {pages.map((page) => {
              const Icon = pageIcons[page.to] ?? HomeIcon;
              return <li key={page.to}>
                      <NavLink to={page.to} end={page.to === '/'} onClick={onClose} className={({
                  isActive
                }) => cn('flex min-h-[84px] flex-col justify-between rounded-2xl border p-4 transition-[border-color,background-color] duration-200 ease-out active:scale-[0.98]', isActive ? 'border-electric/60 bg-electric/10 text-cloud' : 'border-ink-line bg-ink-card text-cloud hover:border-electric/40')}>
                        <Icon className="h-5 w-5 text-cyan" aria-hidden="true" />
                        <span className="mt-3 text-[15px] font-medium leading-tight">{page.label}</span>
                      </NavLink>
                    </li>;
            })}
              </ul>

              <p className="mt-7 text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Services</p>
              <ul className="mt-2 divide-y divide-ink-line overflow-hidden rounded-2xl border border-ink-line bg-ink-card">
                {services.map((service) => <li key={service.slug}>
                    <Link to={service.slug === 'ai-solutions' ? '/ai-solutions' : `/services/${service.slug}`} onClick={onClose} className="flex min-h-[52px] items-center justify-between gap-3 px-4 text-[15px] text-cloud transition-colors duration-200 ease-out hover:bg-white/[0.03]">
                      {service.title}
                      <ChevronRightIcon className="h-4 w-4 shrink-0 text-mist" aria-hidden="true" />
                    </Link>
                  </li>)}
              </ul>
            </nav>

            <div className="shrink-0 border-t border-ink-line px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
              <Button to="/quote" size="lg" onClick={onClose} className="w-full" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
                Let's Talk
              </Button>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5">
                <a href={`mailto:${company.email}`} className="flex h-11 items-center text-[14px] text-mist transition-colors duration-200 ease-out hover:text-cloud">
                  {company.email}
                </a>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex h-11 items-center gap-1.5 text-[14px] text-mist transition-colors duration-200 ease-out hover:text-cloud">
                  <MessageCircleIcon className="h-4 w-4" aria-hidden="true" />
                  {company.whatsappDisplay}
                </a>
              </div>
              <ul className="flex items-center justify-center gap-1" aria-label="Follow us">
                {socialLinks.map((link) => <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer" aria-label={`${company.displayName} on ${link.name} (opens in a new tab)`} className="flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 ease-out hover:bg-white/5">
                      <SocialIcon label={link.label} className="h-[18px] w-[18px]" />
                    </a>
                  </li>)}
              </ul>
            </div>
          </motion.div>
        </>}
    </AnimatePresence>;
}