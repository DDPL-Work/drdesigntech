'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSmartTools } from './SmartToolsProvider';
import {
  DDA_CONFIG,
  downloadIcs,
  fmtIST,
  getBooking,
  getSavedEst,
  waLink,
} from './smartToolsData';

function DrawerInner({ openModal, closeModal, status }) {
  const [mounted, setMounted] = useState(false);
  const [nowMs] = useState(() => Date.now());
  const bk = getBooking();
  const est = getSavedEst();
  const modKey =
    typeof navigator !== 'undefined' && /Mac/.test(navigator.platform || '') ? '⌘' : 'Ctrl';

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const hasBkResume = Boolean(bk && bk.t > nowMs);
  const hasEstResume = Boolean(est && est.svcs && est.svcs.length && est.step >= 2 && est.step < 4);

  return (
    <div
      className={`dda dda-ov dda-ov--left${mounted ? ' is-on' : ''}`}
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <aside className="dda-drawer" aria-label="Smart tools">
        <button type="button" className="dda-x" aria-label="Close" onClick={closeModal}>
          ×
        </button>

        <div className="dda-brand">
          <span className="dda-logo">DD</span>
          <span>
            <b>Smart Tools</b>
            <small>Plan, price &amp; book — instantly</small>
          </span>
        </div>

        <div className="dda-status">
          <span className={`dda-pulse${status.open ? ' is-open' : ''}`} />
          <span>
            <b>{status.title}</b>
            <small>{status.sub}</small>
          </span>
        </div>

        {(hasBkResume || hasEstResume) && (
          <>
            <div className="dda-sec">Pick up where you left off</div>
            {hasBkResume && (
              <a
                className="dda-resume"
                href="#calendar-invite"
                onClick={(e) => {
                  e.preventDefault();
                  downloadIcs({
                    t: bk.t,
                    ref: bk.ref,
                    modeLabel: bk.mode,
                    topic: bk.topic,
                    mode: '',
                  });
                }}
              >
                📅 Your call: {fmtIST(bk.t)}
              </a>
            )}
            {hasEstResume && (
              <a
                className="dda-resume"
                href="#resume-proposal"
                style={{ marginTop: hasBkResume ? 8 : 0 }}
                onClick={(e) => {
                  e.preventDefault();
                  openModal('estimator');
                }}
              >
                📄 Finish your proposal ({est.svcs.length} service{est.svcs.length > 1 ? 's' : ''})
              </a>
            )}
          </>
        )}

        <div className="dda-sec">Tools</div>
        <div className="dda-tools">
          <button
            type="button"
            className="dda-tool dda-tool--wide"
            onClick={() => openModal('estimator')}
          >
            <span className="dda-ic">📄</span>
            <span>
              <b>Get a free proposal</b>
              <small>Pick services, download your proposal PDF</small>
            </span>
          </button>

          <button type="button" className="dda-tool" onClick={() => openModal('booking')}>
            <span className="dda-ic">📅</span>
            <b>Book a call</b>
            <small>Free 30-min consult</small>
          </button>

          <button type="button" className="dda-tool" onClick={() => openModal('search')}>
            <span className="dda-ic">🔍</span>
            <b>Search site</b>
            <small className="dda-hide-m">{modKey} + K</small>
            <small className="dda-show-m">Services, offers &amp; FAQs</small>
          </button>

          <button type="button" className="dda-tool" onClick={() => openModal('roi')}>
            <span className="dda-ic">📈</span>
            <b>Growth &amp; profit</b>
            <small>Build a plan, see your return</small>
          </button>

          <button type="button" className="dda-tool" onClick={() => openModal('track')}>
            <span className="dda-ic">📍</span>
            <b>Track request</b>
            <small>Live status by reference</small>
          </button>

          <a
            className="dda-tool"
            href={DDA_CONFIG.clientLogin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="dda-ic">🔐</span>
            <b>Client Login</b>
            <small>Track projects &amp; invoices</small>
          </a>

          <Link className="dda-tool" href="/get-your-audit" onClick={closeModal}>
            <span className="dda-ic">📊</span>
            <b>Website audit</b>
            <small>Free speed &amp; SEO scan</small>
          </Link>

          <a
            className="dda-tool"
            href={waLink('Hi Dr. Design, I have a query about your services.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="dda-ic">💬</span>
            <b>WhatsApp</b>
            <small>{status.open ? 'Online now' : 'Reply at 10 AM'}</small>
          </a>
        </div>
      </aside>
    </div>
  );
}

export default function SmartToolsDrawer() {
  const { activeModal, openModal, closeModal, status } = useSmartTools();
  if (activeModal !== 'drawer') return null;
  return <DrawerInner openModal={openModal} closeModal={closeModal} status={status} />;
}
