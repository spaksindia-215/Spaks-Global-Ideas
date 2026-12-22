'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { WA, PHONE_DISPLAY, PHONE_DIAL, HOURS } from '@/data/catalog';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Factory rates · Badarpur, Delhi</span>
          <span>
            Call / WhatsApp: <a href={`tel:${PHONE_DIAL}`}>{PHONE_DISPLAY}</a> &nbsp;·&nbsp; {HOURS}
          </span>
        </div>
      </div>
      <header className="site">
        <div className="wrap nav">
          <Link className="logo" href="/" onClick={() => setOpen(false)}>
            <b>
              <span className="w1">Spaks</span> <span className="w2">Global</span> <span className="w3">Ideas</span>
            </b>
            <small>Cleaning Products &amp; Raw Materials</small>
          </Link>
          <nav className={open ? 'menu open' : 'menu'} id="menu">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={isActive(n.href) ? 'active' : undefined} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
          </nav>
          <a className="btn btn-wa" href={WA} target="_blank" rel="noopener noreferrer">
            WhatsApp Enquiry
          </a>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
    </>
  );
}
