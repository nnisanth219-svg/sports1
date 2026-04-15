'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

interface HeaderProps {
  onLaunchClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLaunchClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Capabilities', href: '#features' },
    { label: 'Impact', href: '#stats' },
    { label: 'Stories', href: '#testimonials' },
    { label: 'Plans', href: '#configurator' },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(13,17,23,0.96)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(240,246,252,0.06)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20 py-5">
          {/* Logo */}
          <AppLogo
            text="TURF 50"
            size={32}
            className="cursor-pointer"
          />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: 'rgba(240,246,252,0.55)', fontWeight: 500 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#14B8A6')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,246,252,0.55)')}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={onLaunchClick}
              className="hidden md:block btn-primary text-sm px-6 py-3"
            >
              Start Event
            </button>
            {/* Mobile menu button */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className="block h-0.5 w-5 transition-all duration-300"
                style={{
                  background: '#F0F6FC',
                  transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
                }}
              />
              <span
                className="block h-0.5 w-5 transition-all duration-300"
                style={{
                  background: '#F0F6FC',
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                className="block h-0.5 w-5 transition-all duration-300"
                style={{
                  background: '#F0F6FC',
                  transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
                }}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu md:hidden ${menuOpen ? 'open' : ''}`}>
          <div
            className="flex flex-col gap-4 py-6 px-2 border-t"
            style={{ borderColor: 'rgba(240,246,252,0.08)' }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium"
                style={{ color: 'rgba(240,246,252,0.7)', fontWeight: 500 }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => { onLaunchClick(); setMenuOpen(false); }}
              className="btn-primary text-sm px-5 py-3 w-full mt-3"
            >
              Start Event
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;