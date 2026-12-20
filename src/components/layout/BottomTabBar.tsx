import React from "react";
import { NavLink } from "react-router-dom";
import { HomeIcon, LayersIcon, LayoutGridIcon, MenuIcon, UsersIcon, BoxIcon } from "lucide-react";
import { useEditingFocus } from "../../hooks/useEditingFocus";
import { cn } from "../../utils/cn";
interface BottomTabBarProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
}
const tabs: {
  label: string;
  to: string;
  icon: BoxIcon;
  end?: boolean;
}[] = [{
  label: 'Home',
  to: '/',
  icon: HomeIcon,
  end: true
}, {
  label: 'Services',
  to: '/services',
  icon: LayersIcon
}, {
  label: 'Work',
  to: '/work',
  icon: LayoutGridIcon
}, {
  label: 'Team',
  to: '/team',
  icon: UsersIcon
}];
const tabClass = 'relative flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium';

/** Phone-only app tab bar. Everything not listed here lives in the Menu sheet. */
export function BottomTabBar({
  menuOpen,
  onOpenMenu
}: BottomTabBarProps) {
  // While typing, the keyboard would lift this bar over the field — step aside.
  const editing = useEditingFocus();
  return <nav aria-label="Primary" aria-hidden={editing || undefined} className={cn('fixed inset-x-0 bottom-0 z-40 border-t border-ink-line bg-ink-2/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl transition-[transform,opacity] duration-200 ease-out md:hidden', editing && 'pointer-events-none translate-y-full opacity-0')}>
      <ul className="mx-auto grid h-16 max-w-md grid-cols-5">
        {tabs.map(({
        label,
        to,
        icon: Icon,
        end
      }) => <li key={to}>
            <NavLink to={to} end={end} tabIndex={editing ? -1 : undefined} className={({
          isActive
        }) => cn(tabClass, isActive && !menuOpen ? 'text-cloud' : 'text-mist')}>
              {({
            isActive
          }) => {
            const active = isActive && !menuOpen;
            return <>
                    {active && <span aria-hidden="true" className="absolute top-0 h-[3px] w-8 rounded-b-full bg-brand-gradient" />}
                    <Icon className={cn('h-[22px] w-[22px]', active && 'text-cyan')} aria-hidden="true" />
                    {label}
                  </>;
          }}
            </NavLink>
          </li>)}
        <li>
          <button type="button" onClick={onOpenMenu} aria-expanded={menuOpen} aria-controls="mobile-menu" tabIndex={editing ? -1 : undefined} className={cn(tabClass, 'w-full', menuOpen ? 'text-cloud' : 'text-mist')}>
            {menuOpen && <span aria-hidden="true" className="absolute top-0 h-[3px] w-8 rounded-b-full bg-brand-gradient" />}
            <MenuIcon className={cn('h-[22px] w-[22px]', menuOpen && 'text-cyan')} aria-hidden="true" />
            Menu
          </button>
        </li>
      </ul>
    </nav>;
}