'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Feature {
  icon: string;
  title: string;
  description: string;
  tag?: string;
  large?: boolean;
  dark?: boolean;
}

const features: Feature[] = [
{
  icon: 'TrophyIcon',
  title: 'Bracket System',
  description: 'Single elimination, double elimination, round-robin, or Swiss formats. Automated seeding with manual overrides. Brackets update instantly as results come in.',
  tag: 'Foundation',
  large: true
},
{
  icon: 'BoltIcon',
  title: 'Real-Time Scoring',
  description: 'Live scores sync across all devices in under 200ms. Officials use streamlined mobile interface; audiences track progress on any screen.',
  tag: 'Live'
},
{
  icon: 'TicketIcon',
  title: 'Entry Management',
  description: 'Handle registrations, capacity limits, and check-ins from one dashboard. Integrates with popular payment processors.',
  tag: 'Growth'
},
{
  icon: 'BuildingOfficeIcon',
  title: 'Facility Control',
  description: 'Coordinate multiple venues, court assignments, warm-up rotations, and staff allocation through visual scheduling tools.',
  tag: 'Operations',
  dark: true
},
{
  icon: 'ChartBarIcon',
  title: 'Performance Insights',
  description: 'Generate federation-ready reports. Monitor participation trends, competitor analytics, and ranking progression across seasons.',
  tag: 'Analytics',
  dark: true
}];


const FeatureCard: React.FC<{feature: Feature;index: number;}> = ({ feature, index }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`bento-card reveal reveal-delay-${Math.min(index + 1, 4)} p-8 flex flex-col justify-between`}
      style={{
        minHeight: feature.large ? 340 : 270,
        background: feature.dark ? '#0D1117' : 'var(--surface)'
      }}>
      
      {/* Tag */}
      <div className="flex items-start justify-between mb-6">
        <span
          className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
          style={{
            color: '#14B8A6',
            background: 'rgba(20,184,166,0.1)',
            border: '1px solid rgba(20,184,166,0.15)',
            letterSpacing: '0.1em',
            fontSize: '0.7rem'
          }}>

          {feature.tag}
        </span>
        <div
          className="flex items-center justify-center rounded-xl"
          style={{
            width: 44,
            height: 44,
            background: 'rgba(20,184,166,0.08)',
            border: '1px solid rgba(20,184,166,0.12)'
          }}>

          <Icon name={feature.icon as any} size={22} style={{ color: '#14B8A6' }} />
        </div>
      </div>

      {/* Content */}
      <div>
        <h3
          className="font-display mb-3"
          style={{
            fontSize: feature.large ? '1.6rem' : '1.2rem',
            color: '#F0F6FC',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.25
          }}>

          {feature.title}
        </h3>
        <p style={{ color: 'rgba(240,246,252,0.6)', fontSize: '0.9rem', lineHeight: 1.75 }}>
          {feature.description}
        </p>
      </div>

      {/* Bottom accent line */}
      <div
        className="mt-6 h-px w-12"
        style={{ background: 'linear-gradient(to right, #14B8A6, transparent)' }} />
      
    </div>);

};

const FeaturesBento: React.FC = () => {
  return (
    <section id="features" className="py-28 px-6 relative" style={{ background: '#0D1117' }}>
      <div className="noise-overlay" />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 reveal">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6"
            style={{
              color: '#14B8A6',
              background: 'rgba(20,184,166,0.1)',
              border: '1px solid rgba(20,184,166,0.2)',
              letterSpacing: '0.12em'
            }}>

            Platform
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.8rem, 4.5vw, 3.5rem)',
                color: '#F0F6FC',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                maxWidth: 520
              }}>

              Everything competitive events require.
            </h2>
            <p
              style={{
                color: 'rgba(240,246,252,0.55)',
                fontSize: '0.95rem',
                lineHeight: 1.75,
                maxWidth: 360
              }}>

              Purpose-built for tournament operations — not repurposed from generic event software. Every tool designed around how competitions actually run.
            </p>
          </div>
        </div>

        {/* Bento grid — asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Large card spans 2 cols */}
          <div className="lg:col-span-2">
            <FeatureCard feature={features[0]} index={0} />
          </div>
          {/* Tall right card */}
          <div className="row-span-2">
            <FeatureCard feature={features[1]} index={1} />
          </div>
          {/* Middle row */}
          <FeatureCard feature={features[2]} index={2} />
          {/* Bottom row */}
          <FeatureCard feature={features[3]} index={3} />
          <div className="lg:col-span-2">
            <FeatureCard feature={features[4]} index={4} />
          </div>
        </div>

        {/* Feature highlight strip */}
        <div className="footage-strip rounded-2xl overflow-hidden mt-12 reveal" style={{ height: '35vh', maxHeight: 320 }}>
          <AppImage
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80"
            alt="Competitive sports venue with professional lighting and engaged audience"
            className="w-full h-full"
            style={{ objectFit: 'cover', objectPosition: 'center 40%' }} />

          <div
            className="absolute inset-0 flex items-end p-10"
            style={{ background: 'linear-gradient(to top, rgba(13,17,23,0.92) 0%, transparent 60%)' }}>

            <div>
              <p
                className="font-display"
                style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2.8rem)', color: '#F0F6FC', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>

                Every competition.{' '}
                <span style={{ color: '#14B8A6' }}>Every moment.</span>
              </p>
              <p style={{ color: 'rgba(240,246,252,0.55)', marginTop: 10, fontSize: '0.9rem' }}>
                Instant updates keep participants, coaches, and spectators connected to the action.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default FeaturesBento;