'use client';

import React from 'react';

interface StickyBarProps {
  visible: boolean;
  onLaunchClick: () => void;
  onDemoClick: () => void;
}

const StickyBar: React.FC<StickyBarProps> = ({ visible, onLaunchClick, onDemoClick }) => {
  if (!visible) return null;

  return (
    <div
      className="sticky-bar py-3 px-6"
      style={{
        background: 'rgba(13,17,23,0.97)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(20,184,166,0.2)',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <p
          className="hidden md:block text-sm font-medium"
          style={{ color: 'rgba(240,246,252,0.6)' }}
        >
          89% of directors return. Join them.
        </p>
        <div className="flex items-center gap-4 ml-auto">
          <button onClick={onDemoClick} className="btn-secondary text-sm">
            See demo bracket
          </button>
          <button onClick={onLaunchClick} className="btn-primary px-6 py-2.5 text-sm font-semibold">
            Start Your Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default StickyBar;