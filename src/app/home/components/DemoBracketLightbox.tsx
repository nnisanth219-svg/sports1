'use client';

import React, { useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Match {
  teamA: string;
  teamB: string;
  scoreA?: number;
  scoreB?: number;
  time?: string;
  status: 'live' | 'done' | 'upcoming';
}

const quarterFinals: Match[] = [
  { teamA: 'Phoenix Rising', teamB: 'Thunder Bay FC', scoreA: 3, scoreB: 1, status: 'done' },
  { teamA: 'Metro United', teamB: 'Coastal Stars', scoreA: 2, scoreB: null as any, time: "67'", status: 'live' },
  { teamA: 'Valley Forge', teamB: 'Summit Athletic', scoreA: 2, scoreB: 0, status: 'done' },
  { teamA: 'Riverfront FC', teamB: 'Harbor City', scoreA: 0, scoreB: 0, time: 'Fri 19:00', status: 'upcoming' },
];

const semiFinals: Match[] = [
  { teamA: 'Phoenix Rising', teamB: 'Metro United', status: 'upcoming', time: 'Sat 15:00' },
  { teamA: 'Valley Forge', teamB: 'TBD', status: 'upcoming', time: 'Sat 17:30' },
];

const MatchCard: React.FC<{ match: Match }> = ({ match }) => {
  const isLive = match.status === 'live';
  const isDone = match.status === 'done';

  return (
    <div
      className="rounded-xl p-4 mb-3"
      style={{
        background: isLive ? 'rgba(20,184,166,0.08)' : 'rgba(240,246,252,0.04)',
        border: isLive
          ? '1px solid rgba(20,184,166,0.3)'
          : '1px solid rgba(240,246,252,0.07)',
      }}
    >
      {/* Status badge */}
      <div className="flex items-center justify-between mb-3">
        {isLive ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: '#14B8A6' }}>
            <span
              className="inline-block rounded-full"
              style={{ width: 6, height: 6, background: '#14B8A6', animation: 'pulseTeal 2s ease-in-out infinite' }}
            />
            LIVE
          </span>
        ) : isDone ? (
          <span className="text-xs font-semibold" style={{ color: 'rgba(240,246,252,0.35)' }}>FINAL</span>
        ) : (
          <span className="text-xs font-semibold" style={{ color: 'rgba(240,246,252,0.35)' }}>{match.time}</span>
        )}
      </div>

      {/* Teams */}
      <div className="space-y-2">
        {[
          { name: match.teamA, score: match.scoreA },
          { name: match.teamB, score: match.scoreB },
        ].map((team, i) => (
          <div key={i} className="flex items-center justify-between">
            <span
              style={{
                color: isDone && ((i === 0 && (match.scoreA ?? 0) > (match.scoreB ?? 0)) || (i === 1 && (match.scoreB ?? 0) > (match.scoreA ?? 0)))
                  ? '#F0F6FC' :'rgba(240,246,252,0.7)',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              {team.name}
            </span>
            {(isDone || isLive) && team.score !== null && team.score !== undefined && (
              <span
                className="font-display"
                style={{
                  color: '#14B8A6',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  letterSpacing: '-0.02em',
                }}
              >
                {team.score}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

interface DemoBracketLightboxProps {
  onClose: () => void;
}

const DemoBracketLightbox: React.FC<DemoBracketLightboxProps> = ({ onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="lightbox-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="lightbox-inner">
        {/* Header */}
        <div
          className="flex items-center justify-between px-8 py-6"
          style={{ borderBottom: '1px solid rgba(240,246,252,0.08)' }}
        >
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-1"
              style={{ color: '#14B8A6', letterSpacing: '0.12em' }}
            >
              Demo Bracket
            </p>
            <h3
              className="font-display"
              style={{ fontSize: '1.4rem', color: '#14B8A6', fontWeight: 800, letterSpacing: '-0.02em' }}
            >
              Regional Championships — QF/SF
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex items-center justify-center rounded-full transition-colors duration-200"
            style={{
              width: 40,
              height: 40,
              background: 'rgba(20,184,166,0.06)',
              border: '1px solid rgba(20,184,166,0.1)',
              color: 'rgba(20,184,166,0.6)',
              cursor: 'pointer',
            }}
            aria-label="Close bracket demo"
          >
            <Icon name="XMarkIcon" size={18} />
          </button>
        </div>

        {/* Bracket content */}
        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Quarter-finals */}
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-4"
                style={{ color: 'rgba(240,246,252,0.4)', letterSpacing: '0.12em' }}
              >
                Quarter-Finals
              </p>
              {quarterFinals.map((m, i) => (
                <MatchCard key={i} match={m} />
              ))}
            </div>

            {/* Semi-finals */}
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-4"
                style={{ color: 'rgba(240,246,252,0.4)', letterSpacing: '0.12em' }}
              >
                Semi-Finals
              </p>
              {semiFinals.map((m, i) => (
                <MatchCard key={i} match={m} />
              ))}

              {/* Final placeholder */}
              <div className="mt-6">
                <p
                  className="text-xs font-semibold uppercase tracking-wider mb-4"
                  style={{ color: 'rgba(240,246,252,0.4)', letterSpacing: '0.12em' }}
                >
                  Final
                </p>
                <div
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: 'rgba(30,64,175,0.15)',
                    border: '1px dashed rgba(20,184,166,0.2)',
                  }}
                >
                  <p style={{ color: 'rgba(240,246,252,0.35)', fontSize: '0.85rem' }}>
                    Awaiting semi-final results
                  </p>
                  <p
                    className="font-display mt-1"
                    style={{ color: '#14B8A6', fontSize: '1rem' }}
                  >
                    Sun · 15:00
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA inside lightbox */}
          <div
            className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ borderTop: '1px solid rgba(237,240,242,0.08)' }}
          >
            <p style={{ color: 'rgba(240,246,252,0.5)', fontSize: '0.875rem' }}>
              This is a live preview. Your bracket updates instantly as scores are entered.
            </p>
            <button
              className="btn-primary px-8 py-3 text-sm font-semibold whitespace-nowrap"
              onClick={onClose}
            >
              Start Your Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoBracketLightbox;