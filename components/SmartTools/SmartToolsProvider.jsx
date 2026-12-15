'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { defaultCur, officeStatus, SVC_MAP } from './smartToolsData';

const SmartToolsContext = createContext(null);

export function SmartToolsProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null);
  const [modalOpts, setModalOpts] = useState({});
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [cur, setCur] = useState(() => {
    if (typeof window === 'undefined') return 'inr';
    try {
      const saved = window.localStorage.getItem('dd_cur');
      if (saved === 'usd' || saved === 'inr') return saved;
    } catch {}
    return defaultCur();
  });
  const [status, setStatus] = useState(() => officeStatus());
  const toastTimerRef = useRef(null);

  const openModal = useCallback((kind, opts = {}) => {
    setModalOpts(opts || {});
    setActiveModal(kind);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  const toggleCurrency = useCallback((nextCur) => {
    const val = nextCur === 'usd' ? 'usd' : 'inr';
    setCur(val);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('dd_cur', val);
      } catch {}
    }
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setStatus(officeStatus());
    }, 60000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const typing =
        /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '') ||
        Boolean(e.target && e.target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        e.stopPropagation();
        if (activeModal === 'search') closeModal();
        else openModal('search');
        return;
      }
      if (e.key === '/' && !typing && !activeModal) {
        e.preventDefault();
        openModal('search');
        return;
      }
      if (e.key === 'Escape' && activeModal) {
        e.stopPropagation();
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [activeModal, openModal, closeModal]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const sp = new URLSearchParams(window.location.search);
        if (sp.has('estimate')) {
          const sv = sp.get('estimate');
          openModal('estimator', { service: SVC_MAP[sv] ? sv : undefined });
        } else if (sp.has('book')) {
          openModal('booking');
        } else if (sp.has('roi')) {
          openModal('roi');
        } else if (sp.has('track')) {
          openModal('track', { refId: sp.get('track') || '' });
        }
      } catch {}
    }, 550);
    return () => clearTimeout(timer);
  }, [openModal]);

  useEffect(() => {
    window.DDA = {
      openEstimator: (sv) => openModal('estimator', typeof sv === 'string' ? { service: sv } : sv || {}),
      openBooking: (topic) => openModal('booking', typeof topic === 'string' ? { topic } : topic || {}),
      openRoi: () => openModal('roi'),
      openSearch: () => openModal('search'),
      openTools: () => openModal('drawer'),
      openDrawer: () => openModal('drawer'),
      openTrack: (refId) => openModal('track', { refId: refId || '' }),
      close: () => closeModal(),
    };
  }, [openModal, closeModal]);

  const value = useMemo(
    () => ({
      activeModal,
      modalOpts,
      openModal,
      closeModal,
      showToast,
      cur,
      toggleCurrency,
      status,
    }),
    [activeModal, modalOpts, openModal, closeModal, showToast, cur, toggleCurrency, status]
  );

  return (
    <SmartToolsContext.Provider value={value}>
      {children}
      <div
        className={`dda dda-toast${toastVisible ? ' is-on' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </SmartToolsContext.Provider>
  );
}

export function useSmartTools() {
  const ctx = useContext(SmartToolsContext);
  if (!ctx) throw new Error('useSmartTools must be used within SmartToolsProvider');
  return ctx;
}
