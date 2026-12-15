'use client';

import { useState } from 'react';
import { useSmartTools } from './SmartToolsProvider';

export default function QuickRail() {
  const { openModal, status } = useSmartTools();
  const [modKey] = useState(() => {
    if (typeof navigator !== 'undefined' && /Mac/.test(navigator.platform || '')) return '⌘';
    return 'Ctrl';
  });

  return (
    <nav className="dda dda-rail" aria-label="Smart tools">
      <button
        type="button"
        className="dda-rail__main"
        aria-label="Smart tools"
        onClick={() => openModal('drawer')}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
        </svg>
        <span className={`dda-dot${status.open ? ' is-open' : ''}`} />
        <span className="dda-tip">
          Smart tools · {status.open ? 'We’re online' : 'We’re offline'}
        </span>
      </button>

      <button
        type="button"
        aria-label="Get a free proposal"
        onClick={() => openModal('estimator')}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <rect x="4" y="2.5" width="16" height="19" rx="3" />
          <path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
        </svg>
        <span className="dda-tip">Get a free proposal (PDF)</span>
      </button>

      <button
        type="button"
        aria-label="Book a call"
        onClick={() => openModal('booking')}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="17" rx="3" />
          <path d="M3 9.5h18M8 2.5v4M16 2.5v4M8 14h3" />
        </svg>
        <span className="dda-tip">Book a free call</span>
      </button>

      <button
        type="button"
        aria-label="Growth plan calculator"
        onClick={() => openModal('roi')}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 20h18" />
          <rect x="5" y="12" width="3" height="6" rx="1" />
          <rect x="10.5" y="9" width="3" height="9" rx="1" />
          <rect x="16" y="5" width="3" height="13" rx="1" />
          <path d="M4 9l5-4 4 3 6-5" />
        </svg>
        <span className="dda-tip">Growth plan · revenue &amp; profit</span>
      </button>

      <button
        type="button"
        aria-label="Search the site"
        onClick={() => openModal('search')}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="dda-tip">Search · {modKey} K</span>
      </button>
    </nav>
  );
}
