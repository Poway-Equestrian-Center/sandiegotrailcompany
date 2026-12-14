'use client';

import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from 'react';

import Link from '~/components/common/Link';

/*
 * The interactive parts of the site header, ported from the inline script in sdtc/Header.astro:
 * scroll shadow, mobile menu open/close, and the active-link state (which must follow client-side
 * navigation, so it reads the pathname in the browser).
 */

const MenuContext = createContext<{ open: boolean; setOpen: (open: boolean) => void }>({
  open: false,
  setOpen: () => {},
});

const stripSlash = (p: string) => (p !== '/' && p.endsWith('/') ? p.slice(0, -1) : p);

function useIsActive(href: string) {
  const path = stripSlash(usePathname() || '/');
  const h = stripSlash(href);
  return h === '/' ? path === '/' : path === h || path.startsWith(h + '/');
}

export function NavShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the mobile menu after a client-side navigation (state reset during render, the pattern React
  // recommends over an effect).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MenuContext.Provider value={{ open, setOpen }}>
      <nav
        id="site-nav"
        role="navigation"
        aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 shadow-md${
          scrolled ? ' shadow-lg border-b border-[#c49a3c]/20' : ''
        }`}
        style={{ backgroundColor: '#3b2314' }}
      >
        {children}
      </nav>
    </MenuContext.Provider>
  );
}

export function NavLink({
  href,
  activeClassName,
  inactiveClassName,
  className,
  style,
  setAriaCurrent = false,
  children,
}: {
  href: string;
  activeClassName: string;
  inactiveClassName: string;
  className: string;
  style?: CSSProperties;
  setAriaCurrent?: boolean;
  children: ReactNode;
}) {
  const active = useIsActive(href);
  return (
    <Link
      href={href}
      className={`${className} ${active ? activeClassName : inactiveClassName}`}
      style={style}
      aria-current={setAriaCurrent && active ? 'page' : undefined}
    >
      {children}
    </Link>
  );
}

export function MenuToggle({ openIcon, closeIcon }: { openIcon: ReactNode; closeIcon: ReactNode }) {
  const { open, setOpen } = useContext(MenuContext);
  return (
    <button
      id="nav-toggle"
      type="button"
      className="text-white rounded-sm p-1 inline-flex items-center justify-center"
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      onClick={() => setOpen(!open)}
    >
      <span id="nav-icon-open" className={open ? 'hidden' : undefined}>
        {openIcon}
      </span>
      <span id="nav-icon-close" className={open ? undefined : 'hidden'}>
        {closeIcon}
      </span>
    </button>
  );
}

export function MobileMenu({ children }: { children: ReactNode }) {
  const { open, setOpen } = useContext(MenuContext);
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="lg:hidden px-6 py-6 flex flex-col gap-1"
      style={{ backgroundColor: '#3b2314' }}
      // Any link click inside the menu closes it, as the Astro script did.
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) setOpen(false);
      }}
    >
      {children}
    </div>
  );
}
