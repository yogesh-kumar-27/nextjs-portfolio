'use client';
import { useState } from 'react';
import { NAV_LINKS } from '@/data/portfolio';
import { useNavbarScroll, useActiveNavLink } from '@/hooks/useNavbarScroll';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useNavbarScroll();
  useActiveNavLink();

  return (
    <nav
      ref={navRef}
      id="navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="font-mono text-sm font-bold grad-text tracking-widest">
          YK.DEV
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Hamburger */}
        <button
          id="hamburger"
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg"
          style={{ color: 'var(--blue)' }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-xl`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden px-4 sm:px-6 pb-4 border-t"
          style={{ background: 'rgba(8,15,31,0.98)', borderColor: 'var(--border)', backdropFilter: 'blur(12px)' }}
        >
          <div className="flex flex-col gap-1 pt-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link py-3 px-2 rounded-lg"
                style={{ minHeight: '44px', display: 'flex', alignItems: 'center' }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
