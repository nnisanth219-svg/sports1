'use client';

import React, { useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  onLaunchClick: () => void;
  onDemoClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onLaunchClick, onDemoClick }) => {
  const [statsVisible, setStatsVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStatsVisible(true), 600);
    const t2 = setTimeout(() => setCtaVisible(true), 1200);
    return () => {clearTimeout(t1);clearTimeout(t2);};
  }, []);

  return (
    <section className="hero-section" id="home">
      {/* Full-bleed sports action shot */}
      <AppImage
        src="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1920&q=80"
        alt="Athletes competing in an indoor sports TURF 50 with dramatic lighting"
        className="hero-image"
        priority
        fill />

      <div className="hero-overlay" />
      <div className="hero-overlay-bottom" />
      <div className="noise-overlay" />

      {/* Teal accent glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 25%, rgba(20,184,166,0.06) 0%, transparent 50%)'
        }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end min-h-screen pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Stat punch — bold metrics */}
        <div
          className="mb-12"
          style={{
            opacity: statsVisible ? 1 : 0,
            transform: statsVisible ? 'none' : 'translateY(24px) scale(0.95)',
            transition: 'opacity 0.7s cubic-bezier(0.34,1.56,0.64,1), transform 0.7s cubic-bezier(0.34,1.56,0.64,1)'
          }}>

          <p
            className="stat-number"
            style={{
              fontSize: 'clamp(2rem, 6.5vw, 5.5rem)',
              lineHeight: 0.95
            }}>

            2,800+ EVENTS.<br />
            42 COUNTRIES.<br />
            85,000+ COMPETITORS.
          </p>
        </div>

        {/* CTA row */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          style={{
            opacity: ctaVisible ? 1 : 0,
            transform: ctaVisible ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)'
          }}>

          <button
            onClick={onLaunchClick}
            className="btn-primary px-8 py-4 text-base font-semibold">

            Start Your Event
          </button>
          <button onClick={onDemoClick} className="btn-secondary">
            View sample bracket
          </button>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
          style={{ color: 'rgba(240,246,252,0.35)' }}>

          <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>Explore</span>
          <div
            className="w-px h-10"
            style={{
              background: 'linear-gradient(to bottom, rgba(20,184,166,0.5), transparent)',
              animation: 'fadeIn 2s ease infinite alternate'
            }} />

        </div>
      </div>
    </section>);

};

export default HeroSection;