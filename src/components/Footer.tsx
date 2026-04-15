import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  const links = [
    { label: 'Capabilities', href: '#features' },
    { label: 'Plans', href: '#configurator' },
    { label: 'Documentation', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
  ];

  return (
    <footer
      className="py-8 px-6"
      style={{ borderTop: '1px solid rgba(240,246,252,0.08)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + links */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          <AppLogo text="TURF 50" size={28} />
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: 'rgba(240,246,252,0.5)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F0F6FC')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,246,252,0.5)')}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Social + copyright */}
        <div className="flex items-center gap-5">
          {/* Twitter/X */}
          <a
            href="#"
            className="transition-colors duration-200"
            style={{ color: 'rgba(240,246,252,0.4)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#14B8A6')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,246,252,0.4)')}
            aria-label="Twitter"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.731-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          {/* LinkedIn */}
          <a
            href="#"
            className="transition-colors duration-200"
            style={{ color: 'rgba(240,246,252,0.4)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#14B8A6')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,246,252,0.4)')}
            aria-label="LinkedIn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect width="4" height="12" x="2" y="9"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <span
            className="text-sm"
            style={{ color: 'rgba(240,246,252,0.35)', fontWeight: 500, fontSize: '0.8rem' }}
          >
            © 2026 TURF 50 Sports Technology
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;