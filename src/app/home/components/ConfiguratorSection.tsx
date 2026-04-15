'use client';

import React, { useState, useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const formats = [
  { value: 'single_elimination', label: 'Single Elimination' },
  { value: 'double_elimination', label: 'Double Elimination' },
  { value: 'round_robin', label: 'Round Robin' },
  { value: 'swiss', label: 'Swiss System' },
];

const countries = [
  'USA', 'Canada', 'Germany', 'UK', 'Australia', 'France',
  'Netherlands', 'Japan', 'Brazil', 'Spain', 'Italy', 'Other',
];

function calcPrice(teams: number, format: string, days: number): number {
  const base = 129;
  const teamRate = Math.max(0, teams - 8) * 4;
  const formatMultiplier = format === 'double_elimination' ? 1.15 : format === 'swiss' ? 1.1 : 1;
  const dayRate = Math.max(0, days - 1) * 25;
  return Math.round((base + teamRate + dayRate) * formatMultiplier);
}

const ConfiguratorSection: React.FC<{ id?: string }> = ({ id }) => {
  const [teams, setTeams] = useState(16);
  const [format, setFormat] = useState('group_elimination');
  const [days, setDays] = useState(2);
  const [country, setCountry] = useState('Germany');
  const [price, setPrice] = useState(0);
  const [priceVisible, setPriceVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPrice(calcPrice(teams, format, days));
  }, [teams, format, days]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setPriceVisible(false);
    const t = setTimeout(() => setPriceVisible(true), 80);
    return () => clearTimeout(t);
  }, [price]);

  return (
    <section id={id ?? 'configurator'} className="py-28 px-6 relative" style={{ background: '#0D1117' }}>
      <div className="noise-overlay" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(30,64,175,0.15) 0%, transparent 60%)' }}
      />

      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6"
            style={{
              color: '#14B8A6',
              background: 'rgba(20,184,166,0.1)',
              border: '1px solid rgba(20,184,166,0.2)',
              letterSpacing: '0.12em',
            }}
          >
            Pricing Calculator
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)',
              color: '#F0F6FC',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Your competition. <span style={{ color: '#14B8A6' }}>Your rate.</span>
          </h2>
          <p style={{ color: 'rgba(240,246,252,0.5)', marginTop: 14, fontSize: '0.95rem', lineHeight: 1.7 }}>
            Adjust parameters below. Pricing updates instantly. No commitment required to explore.
          </p>
        </div>

        {/* Configurator card */}
        <div
          className="rounded-2xl p-8 md:p-10 reveal"
          style={{
            background: 'var(--surface)',
            border: '1px solid rgba(237,240,242,0.08)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
          }}
        >
          {/* Row: Teams */}
          <div className="configurator-row flex-col sm:flex-row">
            <span className="config-label">Competitor Count</span>
            <div className="flex items-center gap-4 flex-1">
              <input
                type="range"
                min={4}
                max={64}
                step={2}
                value={teams}
                onChange={(e) => setTeams(Number(e.target.value))}
                className="flex-1"
                style={{
                  accentColor: '#14B8A6',
                  height: 4,
                  cursor: 'pointer',
                }}
              />
              <span
                className="font-display text-2xl w-12 text-right"
                style={{ color: '#14B8A6', fontWeight: 800, letterSpacing: '-0.03em' }}
              >
                {teams}
              </span>
            </div>
          </div>

          {/* Row: Format */}
          <div className="configurator-row flex-col sm:flex-row">
            <span className="config-label">Bracket Format</span>
            <select
              className="config-select"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
            >
              {formats.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>

          {/* Row: Days */}
          <div className="configurator-row flex-col sm:flex-row">
            <span className="config-label">Event Duration</span>
            <div className="flex items-center gap-3 flex-1">
              {[1, 2, 3, 4, 5].map((d) => (
                <button
                  key={d}
                  onClick={() => setDays(d)}
                  className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                  style={{
                    background: days === d ? '#14B8A6' : 'rgba(240,246,252,0.05)',
                    color: days === d ? '#0D1117' : 'rgba(240,246,252,0.55)',
                    border: days === d ? '1px solid #14B8A6' : '1px solid rgba(240,246,252,0.1)',
                    cursor: 'pointer',
                  }}
                >
                  {d}d
                </button>
              ))}
            </div>
          </div>

          {/* Row: Country */}
          <div className="configurator-row flex-col sm:flex-row">
            <span className="config-label">Host Region</span>
            <select
              className="config-select"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Price display */}
          <div
            className="mt-8 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            style={{ borderTop: '1px solid rgba(240,246,252,0.08)' }}
          >
            <div>
              <p style={{ color: 'rgba(240,246,252,0.45)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
                Total event cost
              </p>
              <div
                className="price-display"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                  opacity: priceVisible ? 1 : 0.3,
                  transition: 'opacity 0.2s ease',
                }}
              >
                ${price.toLocaleString()}
              </div>
              <p style={{ color: 'rgba(240,246,252,0.35)', fontSize: '0.78rem', marginTop: 4 }}>
                Flat rate · Unlimited spectators · Export-ready reports
              </p>
            </div>

            <div className="flex flex-col gap-3 w-full md:w-auto">
              <button className="btn-primary px-10 py-4 text-base font-semibold w-full md:w-auto">
                Start Your Event
              </button>
              <p style={{ color: 'rgba(240,246,252,0.4)', fontSize: '0.75rem', textAlign: 'center' }}>
                No payment required to begin · Cancel freely
              </p>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 reveal">
          {[
            { icon: 'ShieldCheckIcon', text: 'Federation Standards' },
            { icon: 'LockClosedIcon', text: 'SOC 2 Certified' },
            { icon: 'ClockIcon', text: 'Ready in 5 minutes' },
          ].map((badge) => (
            <div key={badge.text} className="flex items-center gap-2">
              <Icon name={badge.icon as any} size={16} style={{ color: '#14B8A6' }} />
              <span style={{ color: 'rgba(240,246,252,0.5)', fontSize: '0.8rem', fontWeight: 500 }}>
                {badge.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConfiguratorSection;