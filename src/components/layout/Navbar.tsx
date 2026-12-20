import React, { useCallback, useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRightIcon, MenuIcon, XIcon } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ActiveDot, ServicesMenu } from './ServicesMenu';
import { MobileMenu } from './MobileMenu';
import { BottomTabBar } from './BottomTabBar';
import { mainNav } from '../../data/navigation';
import { cn } from '../../utils/cn';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const solid = scrolled || menuOpen;

  return (
    <>
    <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-300 ease-out',
          solid ?
          // Opaque so the logo's colour plate always matches the bar exactly (no see-through tint).
          'border-electric-press/40 bg-ink shadow-[0_10px_40px_-20px_rgba(242,106,33,0.35)]' :
          'border-transparent bg-transparent'
        )}>
        
      <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
          
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4 md:h-[76px] md:gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) =>
              item.label === 'Services' ?
              <ServicesMenu key={item.to} /> :

              <li key={item.to}>
                  <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                  cn(
                    'relative block whitespace-nowrap rounded-full px-3 py-2 text-[14px] transition-colors duration-200 ease-out',
                    isActive ? 'text-cloud' : 'text-mist hover:text-electric'
                  )
                  }>
                  
                    {({ isActive }) =>
                  <>
                        {item.label}
                        {isActive && <ActiveDot />}
                      </>
                  }
                  </NavLink>
                </li>

              )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <NavLink
              to="/contact"
              className={({ isActive }) =>
              cn(
                'hidden whitespace-nowrap rounded-full px-3 py-2 text-[14px] transition-colors duration-200 ease-out 2xl:block',
                isActive ? 'text-cloud' : 'text-mist hover:text-electric'
              )
              }>
              
            Contact Us
          </NavLink>
          <Button
              to="/quote"
              className="h-10 px-4 text-[14px] md:h-11 md:px-5 md:text-[15px]"
              trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              
            Let's Talk
          </Button>
          <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink-line text-cloud transition-colors duration-200 ease-out hover:border-mist/50 md:flex xl:hidden">
              
            {menuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </Container>
    </header>
    {/* Rendered outside the header: its backdrop blur would otherwise become
           the containing block for this fixed overlay. */}
    <MobileMenu open={menuOpen} onClose={closeMenu} />
    <BottomTabBar menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
    </>);

}