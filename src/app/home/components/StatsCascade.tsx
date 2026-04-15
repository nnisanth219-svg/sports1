'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface StatItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
  decimals?: number;
}

const stats: StatItem[] = [
{
  value: 52800,
  suffix: '',
  label: 'Matches Scored Live',
  sublabel: 'Real-time updates processed this season across all hosted competitions'
},
{
  value: 3.8,
  suffix: 'min',
  label: 'Average Setup Duration',
  sublabel: 'From initial configuration to published brackets — complete with seeding',
  decimals: 1
},
{
  value: 89,
  suffix: '%',
  label: 'Customer Retention',
  sublabel: 'Event organizers return for their next tournament season'
}];


function useCountUp(target: number, duration: number, decimals: number = 0, active: boolean) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration, decimals]);

  return current;
}

const SingleStat: React.FC<{stat: StatItem;index: number;}> = ({ stat, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(stat.value, 2000, stat.decimals ?? 0, active);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setActive(true);},
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const displayValue = stat.decimals ?
  count.toFixed(stat.decimals) :
  Math.floor(count).toLocaleString();

  return (
    <div
      ref={ref}
      className="reveal"
      style={{ transitionDelay: `${index * 0.15}s` }}>
      
      <div
        className="text-center py-20 px-6 md:px-12 relative"
        style={{
          borderBottom: index < stats.length - 1 ? '1px solid rgba(240,246,252,0.06)' : 'none'
        }}>
        
        {/* Stat number */}
        <div
          className="stat-number mb-4"
          style={{ fontSize: 'clamp(4rem, 14vw, 11rem)' }}>
          
          {stat.prefix}{displayValue}{stat.suffix}
        </div>

        {/* Label */}
        <h3
          className="font-display mb-3"
          style={{
            fontSize: 'clamp(1.2rem, 3vw, 2rem)',
            color: '#F0F6FC',
            fontWeight: 700,
            letterSpacing: '-0.02em'
          }}>

          {stat.label}
        </h3>
        <p
          className="max-w-md mx-auto"
          style={{ color: 'rgba(240,246,252,0.5)', fontSize: '0.95rem', lineHeight: 1.7 }}>

          {stat.sublabel}
        </p>
      </div>
    </div>);

};

const StatsCascade: React.FC = () => {
  return (
    <section id="stats" className="stat-section" style={{ background: '#0B0E13' }}>
      <div className="noise-overlay" />

      {/* Section label */}
      <div className="text-center pt-24 pb-4 reveal">
        <span
          className="inline-block text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6"
          style={{
            color: '#14B8A6',
            background: 'rgba(20,184,166,0.1)',
            border: '1px solid rgba(20,184,166,0.2)',
            letterSpacing: '0.12em'
          }}>

          By The Numbers
        </span>
      </div>

      {stats.map((stat, i) =>
      <SingleStat key={stat.label} stat={stat} index={i} />
      )}

      {/* Visual strip between stats and features */}
      <div className="footage-strip" style={{ height: '40vh', maxHeight: 360 }}>
        <AppImage
          src="https://images.unsplash.com/photo-1519861531473-9200262188bf?w=1920&q=80"
          alt="Athletes in motion during competitive indoor sports match"
          className="w-full h-full"
          style={{ objectFit: 'cover', objectPosition: 'center 45%' }} />

        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(13,17,23,0.85) 0%, rgba(13,17,23,0.2) 50%, rgba(13,17,23,0.85) 100%)'
          }} />

        {/* Overlay text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <p
            className="font-display text-center px-6"
            style={{
              fontSize: 'clamp(1.1rem, 3vw, 1.9rem)',
              color: 'rgba(240,246,252,0.75)',
              fontWeight: 500,
              letterSpacing: '-0.01em',
              textShadow: '0 2px 20px rgba(0,0,0,0.8)'
            }}>

            "Every second counts. Every point matters."
          </p>
        </div>
      </div>
    </section>);

};

export default StatsCascade;