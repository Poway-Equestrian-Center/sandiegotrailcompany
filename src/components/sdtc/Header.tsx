import Icon from '~/components/common/Icon';
import Link from '~/components/common/Link';
import { BOOK_URL } from '~/lib/config';

import { MenuToggle, MobileMenu, NavLink, NavShell } from './HeaderClient';

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const links: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Ride & Learn',
    href: '/ride-and-learn/',
    children: [
      { label: 'Trail Rides & Lessons', href: '/ride-and-learn/horseback-riding/' },
      { label: 'Kids Summer Camp', href: '/ride-and-learn/kids-camps/' },
      { label: 'Equus Coaching', href: '/ride-and-learn/equus-coaching/' },
      { label: 'Horse Boarding', href: '/ride-and-learn/horse-boarding/' },
      { label: 'Train With Us', href: '/ride-and-learn/train-with-us/' },
    ],
  },
  { label: 'Stay & Celebrate', href: '/stay-and-celebrate/' },
  { label: 'Give & Support', href: '/give-and-support/' },
  { label: 'About', href: '/about/' },
  { label: 'Blog', href: '/blog/' },
  {
    label: 'Events',
    href: '/events/matcha-on-ice/',
    children: [{ label: 'Matcha on Ice', href: '/events/matcha-on-ice/' }],
  },
  { label: 'Contact', href: '/contact/' },
];

const topLinkStyle = {
  fontSize: '13px',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  textDecoration: 'none',
} as const;
const childLinkStyle = {
  fontSize: '12px',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  textDecoration: 'none',
} as const;

/** Site header, ported from src/components/sdtc/Header.astro. */
export default function Header() {
  return (
    <NavShell>
      <div className="max-w-400 mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        <Link
          href="/"
          aria-label="San Diego Trail Company – Home"
          style={{
            fontFamily: 'var(--font-cormorant),serif',
            fontSize: '26px',
            fontWeight: 400,
            color: '#c49a3c',
            textDecoration: 'none',
            lineHeight: 1,
          }}
        >
          San Diego Trail Company
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8 list-none m-0 p-0" role="list">
          {links.map((link) => (
            <li key={link.href + link.label} className="relative group">
              <NavLink
                href={link.href}
                className="transition-colors rounded-sm flex items-center gap-1"
                activeClassName="text-[#c49a3c]"
                inactiveClassName="text-white hover:text-[#c49a3c]"
                style={topLinkStyle}
                setAriaCurrent
              >
                {link.label}
                {link.children && <Icon name="tabler:chevron-down" className="w-3.5 h-3.5" />}
              </NavLink>
              {link.children && (
                <ul className="absolute left-0 top-full pt-2 hidden group-hover:block list-none m-0 p-0 z-50">
                  <li className="bg-[#3b2314] border border-[#c49a3c]/20 shadow-xl rounded-md py-2 px-4 min-w-45">
                    {link.children.map((child) => (
                      <NavLink
                        key={child.href}
                        href={child.href}
                        className="block py-1.5 transition-colors rounded-sm whitespace-nowrap"
                        activeClassName="text-[#c49a3c]"
                        inactiveClassName="text-white/90 hover:text-[#c49a3c]"
                        style={childLinkStyle}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </li>
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Link
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 rounded-full transition-all hover:brightness-110 inline-flex items-center"
            style={{
              backgroundColor: '#c49a3c',
              color: '#3b2314',
              fontSize: '12px',
              fontWeight: 500,
              height: '44px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            Book Your Ride
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex items-center gap-4">
          <Link
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 rounded-full inline-flex items-center"
            style={{
              backgroundColor: '#c49a3c',
              color: '#3b2314',
              fontSize: '11px',
              fontWeight: 500,
              height: '40px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            Book
          </Link>
          <MenuToggle
            openIcon={<Icon name="tabler:menu-2" className="w-6 h-6" />}
            closeIcon={<Icon name="tabler:x" className="w-6 h-6" />}
          />
        </div>
      </div>

      {/* Mobile menu */}
      <MobileMenu>
        <ul role="list" className="list-none m-0 p-0 flex flex-col gap-1">
          {links.map((link) => (
            <li key={link.href + link.label}>
              <NavLink
                href={link.href}
                className="block py-3 border-b border-white/10 transition-colors rounded-sm"
                activeClassName="text-[#c49a3c]"
                inactiveClassName="text-white hover:text-[#c49a3c]"
                style={topLinkStyle}
              >
                {link.label}
              </NavLink>
              {link.children && (
                <ul role="list" className="list-none m-0 pl-4 py-1 flex flex-col gap-1 border-b border-white/10">
                  {link.children.map((child) => (
                    <li key={child.href}>
                      <NavLink
                        href={child.href}
                        className="block py-2 transition-colors rounded-sm"
                        activeClassName="text-[#c49a3c]"
                        inactiveClassName="text-white/80 hover:text-[#c49a3c]"
                        style={childLinkStyle}
                      >
                        ↳ {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </MobileMenu>
    </NavShell>
  );
}
