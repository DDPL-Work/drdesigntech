'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSmartTools } from './SmartToolsProvider';
import { SVC_MAP, sessGet, sessSet } from './smartToolsData';

const NO_NUDGE_PATHS = /^\/(checkout|payment|get-your-audit)/;

function nudgeForPath(pathname) {
  if (!pathname || NO_NUDGE_PATHS.test(pathname)) return null;
  if (pathname.startsWith('/thank-you')) {
    return {
      id: 'ty-book',
      ic: '📅',
      title: 'Want to skip the queue?',
      text: 'Pick a time for a free 30-minute call and get your proposal faster.',
      cta: 'Book a call',
      action: 'booking',
      delay: 3500,
    };
  }
  const map = {
    '/know-that-what-work-we-do/web-development': 'web',
    '/know-that-what-work-we-do/mobile-app': 'app',
    '/know-that-what-work-we-do/erp-crm': 'erp',
    '/know-that-what-work-we-do/seo-ads': 'seo',
    '/know-that-what-work-we-do/social-media': 'social',
    '/know-that-what-work-we-do/geospatial-gis': 'geo',
  };
  const svcId = map[pathname];
  if (svcId && SVC_MAP[svcId]) {
    const s = SVC_MAP[svcId];
    return {
      id: `svc-${svcId}`,
      ic: s.icon,
      title: `Planning a ${s.label.toLowerCase()}?`,
      text: 'Pick what you need and download a free proposal PDF — takes a minute.',
      cta: 'Get my proposal',
      action: 'estimator',
      opts: { service: svcId },
      delay: 14000,
    };
  }
  if (pathname === '/reach-to-us') {
    return {
      id: 'contact-est',
      ic: '📄',
      title: 'Not sure what you need?',
      text: 'Pick the services you want and get a free proposal PDF in one minute.',
      cta: 'Get my proposal',
      action: 'estimator',
      delay: 30000,
    };
  }
  return {
    id: 'idle-book',
    ic: '💬',
    title: 'Got questions?',
    text: 'Talk to a project manager — free 30-minute call, no obligation.',
    cta: 'Pick a time',
    action: 'booking',
    delay: 42000,
  };
}

export default function SmartNudge() {
  const pathname = usePathname();
  const { activeModal, openModal } = useSmartTools();
  const [nudge, setNudge] = useState(null);
  const [visible, setVisible] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(() =>
    typeof document !== 'undefined' ? document.body.classList.contains('nav-open') : false
  );

  useEffect(() => {
    const onNavToggle = (e) => setIsNavOpen(Boolean(e.detail?.open));
    window.addEventListener('dd-nav-toggle', onNavToggle);
    return () => window.removeEventListener('dd-nav-toggle', onNavToggle);
  }, []);

  useEffect(() => {
    const item = nudgeForPath(pathname);
    if (!item || activeModal || isNavOpen) return undefined;

    const shown = sessGet('dda-nudged', {}) || {};
    if (shown[item.id]) return undefined;

    const timer = setTimeout(() => {
      if (activeModal || document.body.classList.contains('nav-open')) return;
      const latestShown = sessGet('dda-nudged', {}) || {};
      if (latestShown[item.id]) return;
      sessSet('dda-nudged', { ...latestShown, [item.id]: 1 });
      setNudge(item);
      requestAnimationFrame(() => setVisible(true));
    }, item.delay);

    return () => clearTimeout(timer);
  }, [pathname, activeModal, isNavOpen]);

  const dismiss = () => {
    setVisible(false);
    setTimeout(() => setNudge(null), 260);
  };

  if (!nudge || activeModal || isNavOpen) return null;

  return (
    <div className={`dda dda-nudge has-ic${visible ? ' is-on' : ''}`} role="status">
      <span className="dda-nudge__ic" aria-hidden="true">
        {nudge.ic}
      </span>
      <button type="button" className="dda-nudge__x" aria-label="Dismiss" onClick={dismiss}>
        ×
      </button>
      <b>{nudge.title}</b>
      <p>{nudge.text}</p>
      <button
        type="button"
        className="dda-btn dda-btn--blue"
        onClick={() => {
          dismiss();
          openModal(nudge.action, nudge.opts || {});
        }}
      >
        {nudge.cta} →
      </button>
    </div>
  );
}
