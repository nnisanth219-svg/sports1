'use client';

import React, { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import StatsCascade from './components/StatsCascade';
import FeaturesBento from './components/FeaturesBento';
import TestimonialsSection from './components/TestimonialsSection';
import ConfiguratorSection from './components/ConfiguratorSection';
import DemoBracketLightbox from './components/DemoBracketLightbox';
import StickyBar from './components/StickyBar';

export default function HomePage() {
  const [showLightbox, setShowLightbox] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const stickyTriggerRef = useRef<HTMLDivElement>(null);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.reveal');
    elements?.forEach((el) => observer?.observe(el));

    return () => observer?.disconnect();
  }, []);

  // Sticky bar trigger
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const triggerPoint = window.innerHeight * 2.5;
      setShowStickyBar(scrolled > triggerPoint);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLaunchClick = () => {
    const el = document.getElementById('configurator');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ background: '#0D1117', minHeight: '100vh' }}>
      {/* Sticky bar */}
      <StickyBar
        visible={showStickyBar}
        onLaunchClick={handleLaunchClick}
        onDemoClick={() => setShowLightbox(true)}
      />

      {/* Header */}
      <Header onLaunchClick={handleLaunchClick} />

      {/* Main content */}
      <main>
        {/* 1. Hero — Full-bleed handball close-up + stat punch */}
        <HeroSection
          onLaunchClick={handleLaunchClick}
          onDemoClick={() => setShowLightbox(true)}
        />

        {/* 2. Stats Cascade — Animated counters + footage strips */}
        <StatsCascade />

        {/* 3. Features Bento — Asymmetric platform features */}
        <FeaturesBento />

        {/* 4. Testimonials — Federation directors + return rate */}
        <TestimonialsSection />

        {/* Sticky trigger marker */}
        <div ref={stickyTriggerRef} />

        {/* 5. Configurator — Live pricing inline */}
        <ConfiguratorSection id="configurator" />
      </main>

      {/* Footer */}
      <Footer />

      {/* Demo bracket lightbox */}
      {showLightbox && (
        <DemoBracketLightbox onClose={() => setShowLightbox(false)} />
      )}
    </div>
  );
}