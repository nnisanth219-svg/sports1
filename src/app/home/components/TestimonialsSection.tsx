'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  org: string;
  country: string;
  metric?: string;
  metricLabel?: string;
  avatar: string;
  avatarAlt: string;
}

const testimonials: Testimonial[] = [
{
  quote: "We managed our regional championships with 32 universities across five venues. TURF 50 generated all brackets within 12 minutes of seeding completion. The compliance officer called it the most organized documentation she's reviewed.",
  name: 'Sarah Chen',
  role: 'Tournament Director',
  org: 'Pacific Northwest Athletics',
  country: 'USA',
  metric: '32',
  metricLabel: 'institutions coordinated',
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  avatarAlt: 'Sarah Chen, Tournament Director at Pacific Northwest Athletics'
},
{
  quote: "Our facility competed for the national championship bid. The real-time operations center demonstrated exactly how we would handle twelve simultaneous competition areas — that won us the contract.",
  name: 'Marcus Weber',
  role: 'Venue Operations Director',
  org: 'Metro Sports Complex',
  country: 'Germany',
  metric: '12',
  metricLabel: 'concurrent venues',
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  avatarAlt: 'Marcus Weber, Venue Operations Director at Metro Sports Complex'
},
{
  quote: "I coordinate recreational leagues across the metropolitan area — over 200 teams per season. Previously, I dedicated entire weekends to bracket management and result verification. Now I spend two hours total, and participants track their own standings.",
  name: 'Aisha Patel',
  role: 'Regional Sports Coordinator',
  org: 'Greater Toronto League',
  country: 'Canada',
  metric: '200',
  metricLabel: 'teams per season',
  avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
  avatarAlt: 'Aisha Patel, Regional Sports Coordinator at Greater Toronto League'
}];


const TestimonialCard: React.FC<{t: Testimonial;index: number;}> = ({ t, index }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) entry.target.classList.add('visible');},
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`testimonial-card reveal reveal-delay-${index + 1}`}>
      
      {/* Metric */}
      {t.metric &&
      <div className="mb-6">
          <span
          className="font-display"
          style={{ fontSize: '2.5rem', color: '#14B8A6', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.03em' }}>

            {t.metric}
          </span>
          <span
          className="ml-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: 'rgba(240,246,252,0.45)' }}>

            {t.metricLabel}
          </span>
        </div>
      }

      {/* Quote */}
      <p
        style={{
          color: 'rgba(240,246,252,0.85)',
          fontSize: '0.95rem',
          lineHeight: 1.8,
          marginBottom: 24
        }}>

        "{t.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4" style={{ borderTop: '1px solid rgba(240,246,252,0.08)' }}>
        <div className="rounded-full overflow-hidden flex-shrink-0" style={{ width: 44, height: 44, border: '2px solid rgba(20,184,166,0.25)' }}>
          <AppImage
            src={t.avatar}
            alt={t.avatarAlt}
            width={44}
            height={44}
            className="w-full h-full"
            style={{ objectFit: 'cover' }} />

        </div>
        <div>
          <p style={{ color: '#F0F6FC', fontWeight: 600, fontSize: '0.875rem' }}>{t.name}</p>
          <p style={{ color: 'rgba(240,246,252,0.45)', fontSize: '0.75rem', lineHeight: 1.5 }}>
            {t.role} · {t.org}
          </p>
          <p style={{ color: '#14B8A6', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>
            {t.country}
          </p>
        </div>
      </div>
    </div>);
};

const TestimonialsSection: React.FC = () => {
  const countries = [
    'USA', 'Canada', 'Germany', 'UK', 'Australia', 'France',
    'Netherlands', 'Japan', 'Brazil', 'Spain', 'Italy', 'South Korea',
    'Mexico', 'Singapore', 'UAE', 'South Africa', 'New Zealand'
  ];

  return (
    <section id="testimonials" className="accent-section py-28 px-6 relative overflow-hidden">
      <div className="noise-overlay" />

      {/* Decorative orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(30,64,175,0.25) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(50px)'
        }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6"
            style={{
              color: '#14B8A6',
              background: 'rgba(20,184,166,0.1)',
              border: '1px solid rgba(20,184,166,0.2)',
              letterSpacing: '0.12em'
            }}>

            89% Retention Rate
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)',
              color: '#F0F6FC',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1
            }}>

            Directors who hosted one competition
            <br />
            <span style={{ color: '#14B8A6' }}>choose TURF 50 for their next.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) =>
          <TestimonialCard key={t.name} t={t} index={i} />
          )}
        </div>

        {/* Country ticker */}
        <div className="mt-16 overflow-hidden reveal">
          <p
            className="text-center mb-4 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'rgba(240,246,252,0.35)', letterSpacing: '0.12em' }}>

            Operating across 42 countries
          </p>
          <div className="overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}>
            <div className="ticker-track">
              {[...countries, ...countries].map((c, i) =>
              <span
                key={i}
                className="inline-block px-8 text-sm"
                style={{ color: 'rgba(240,246,252,0.4)', fontWeight: 500, whiteSpace: 'nowrap' }}>

                  {c}
                  <span style={{ color: '#14B8A6', marginLeft: 32 }}>·</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;