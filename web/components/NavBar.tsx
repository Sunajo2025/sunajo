'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from '@/public/logo.png';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/products', label: 'Products' },
  { href: '/careers', label: 'Careers' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        event.currentTarget.querySelector('button')?.focus();
      }
    }}>
      <div className="site-shell site-header-inner">
        <Link href="/" className="site-brand site-brand-festive" onClick={() => setOpen(false)}>
          <Image src={logo} alt="Sunajo home" width={120} height={40} preload />
          <span className="site-brand-star" aria-hidden="true" />
        </Link>
        <button type="button" className="site-menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="primary-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="primary-navigation" aria-label="Primary" className="site-nav" data-open={open}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/contact" className="site-button site-button-outline"
            aria-current={pathname === '/contact' ? 'page' : undefined} onClick={() => setOpen(false)}>
            Contact us
          </Link>
        </nav>
      </div>
    </header>
  );
}
