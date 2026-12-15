'use client';

import { useEffect, useMemo, useState } from 'react';
import { submitFormApi } from '@/utils/api';
import { useSmartTools } from './SmartToolsProvider';
import {
  BOOKING_MODES,
  DDA_CONFIG,
  SVC_MAP,
  downloadIcs,
  fmtIST,
  fmtTime,
  gcalLink,
  getBookingDays,
  getMe,
  saveBooking,
  saveMe,
  saveRef,
  uid,
  waLink,
} from './smartToolsData';

function getSlotMeta(h, mi) {
  const mins = h * 60 + mi;
  if (h >= 19) return 'night';
  if (mins >= 17 * 60 + 30) return 'dusk-violet';
  if (mins >= 17 * 60) return 'dusk-rose';
  if (mins >= 16 * 60) return 'sunset';
  if (h >= 13) return 'cloud';
  if (h >= 11) return 'sun';
  return 'sunrise';
}

function SlotSkyIcon({ kind, idx }) {
  const uid = `sk-${kind}-${idx}`;
  if (kind === 'night') {
    return (
      <svg className="dda-slot__ic" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id={uid} cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fff7b8" />
            <stop offset="100%" stopColor="#fbbf24" />
          </radialGradient>
        </defs>
        <path
          d="M21.5 8.5a9.2 9.2 0 1 0 6.8 15.4 7.6 7.6 0 0 1-9.6-9.6 7.5 7.5 0 0 1 2.8-5.8z"
          fill={`url(#${uid})`}
        />
        <path d="M25 10l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z" fill="#fde68a" />
        <path d="M29 16.5l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5z" fill="#fef3c7" opacity="0.9" />
      </svg>
    );
  }
  if (kind === 'sunrise' || kind === 'sunset' || kind === 'dusk-rose' || kind === 'dusk-violet') {
    const horizon =
      kind === 'dusk-violet' ? '#7c3aed' : kind === 'dusk-rose' ? '#db2777' : kind === 'sunset' ? '#ea580c' : '#d97706';
    const sunTop = kind === 'sunrise' ? '#fde047' : '#fbbf24';
    const sunBot = kind === 'dusk-rose' || kind === 'dusk-violet' ? '#f97316' : '#f59e0b';
    return (
      <svg className="dda-slot__ic" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={sunTop} />
            <stop offset="100%" stopColor={sunBot} />
          </linearGradient>
        </defs>
        <circle cx="18" cy="21" r="6.5" fill={`url(#${uid})`} />
        <g stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
          <path d="M18 10v2.2M10.4 13.4l1.6 1.6M25.6 13.4l-1.6 1.6M7.5 21H9.7M26.3 21h2.2" />
        </g>
        <path d="M4 24.5h28c-3.5 1.8-8.4 2.8-14 2.8S7.5 26.3 4 24.5z" fill={horizon} opacity="0.82" />
        <rect x="6" y="23.5" width="24" height="2" rx="1" fill={horizon} />
      </svg>
    );
  }
  if (kind === 'cloud') {
    return (
      <svg className="dda-slot__ic" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}s`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id={`${uid}c`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dbeafe" />
          </linearGradient>
        </defs>
        <circle cx="14.5" cy="14" r="5.5" fill={`url(#${uid}s)`} />
        <g stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round">
          <path d="M14.5 5.8v1.7M8.7 8.2l1.2 1.2M20.3 8.2l-1.2 1.2M6.3 14H8" />
        </g>
        <path
          d="M11.5 26.5h14.2a4.3 4.3 0 0 0 .5-8.6 5.6 5.6 0 0 0-10.8-1.4 4.4 4.4 0 0 0-3.9 10z"
          fill={`url(#${uid}c)`}
          stroke="#cbd5e1"
          strokeWidth="0.7"
        />
      </svg>
    );
  }
  return (
    <svg className="dda-slot__ic" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={uid} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="6.4" fill={`url(#${uid})`} />
      <g stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round">
        <path d="M18 6.5v2.6M18 26.9v2.6M6.5 18h2.6M26.9 18h2.6M9.9 9.9l1.8 1.8M24.3 24.3l1.8 1.8M26.1 9.9l-1.8 1.8M11.7 24.3l-1.8 1.8" />
      </g>
    </svg>
  );
}

function BookingInner({ closeModal, initialTopic }) {
  const [mounted, setMounted] = useState(false);
  const days = useMemo(() => getBookingDays(), []);
  const me = getMe();

  const resolvedTopic = initialTopic && SVC_MAP[initialTopic] ? SVC_MAP[initialTopic].label : initialTopic || '';

  const [step, setStep] = useState(1);
  const [dayIdx, setDayIdx] = useState(0);
  const [selectedT, setSelectedT] = useState(null);
  const [mode, setMode] = useState('meet');

  const [form, setForm] = useState({
    name: me.name || '',
    phone: me.phone || '',
    email: me.email || '',
    company: me.company || '',
    topic: resolvedTopic,
    note: '',
    website_url: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const isOffice = mode === 'office';
  const currentDay = days[dayIdx] || days[0];
  const modeLabelFull = (BOOKING_MODES.find((m) => m[0] === mode) || BOOKING_MODES[0])[1];

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    if (nextMode === 'office') {
      const activeDay = days[dayIdx] || days[0];
      if (activeDay && activeDay.p.dow === 0) {
        const firstWorkIdx = days.findIndex((d) => d.p.dow !== 0);
        if (firstWorkIdx > -1) setDayIdx(firstWorkIdx);
        setSelectedT(null);
      } else if (selectedT) {
        const activeSlot = activeDay?.slots.find((s) => s.t === selectedT);
        if (activeSlot?.eve) setSelectedT(null);
      }
    }
  };

  const selectedSlotObj = currentDay?.slots.find((s) => s.t === selectedT);
  const canContinue =
    Boolean(selectedT) &&
    !(isOffice && (currentDay?.p.dow === 0 || selectedSlotObj?.eve));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website_url) return;

    const nextErr = {};
    if (!form.name.trim()) nextErr.name = 'Required';
    if (!form.phone.trim()) nextErr.phone = 'Required';
    else if (form.phone.replace(/\D/g, '').length < 10) nextErr.phone = 'Enter a valid phone number';
    if (!form.email.trim()) nextErr.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) nextErr.email = 'Enter a valid email';

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    const contact = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
    };

    const refId = uid('DD-CALL');
    const modeClean = modeLabelFull.replace(/^\S+\s/, '');
    const topicVal = form.topic || resolvedTopic || 'General';
    const meetingTime = fmtIST(selectedT);

    const apiRes = await submitFormApi({
      formType: 'booking',
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      company: contact.company,
      topic: topicVal,
      service: topicVal,
      bookingRef: refId,
      meetingTime,
      meetingMode: modeClean,
      message: form.note.trim(),
      source: 'Call booking',
      page: typeof window !== 'undefined' ? window.location.href : '',
      website_hp: form.website_url,
    });

    setSubmitting(false);
    if (!apiRes.ok) {
      setSubmitError(apiRes.error || 'Could not confirm your call right now. Please try again.');
      return;
    }

    saveMe(contact);
    saveBooking({ t: selectedT, ref: refId, mode: modeClean, topic: topicVal });
    saveRef(refId, 'booking', topicVal || 'Call');

    setConfirmed({
      t: selectedT,
      ref: refId,
      mode,
      modeLabel: modeClean,
      modeLabelFull,
      topic: topicVal,
    });
    setStep(3);
  };

  return (
    <div
      className={`dda dda-ov dda-ov--center${mounted ? ' is-on' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dda-bk-h"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="dda-modal">
        <button type="button" className="dda-x" aria-label="Close" onClick={closeModal}>
          ×
        </button>

        <div className="dda-bk">
          {step === 1 && (
            <>
              <div className="dda-mh">
                <small>Free 30-minute consultation</small>
                <h2 id="dda-bk-h">
                  Book a call with <span className="dda-hl">our experts</span>
                </h2>
                <p>Pick a time that suits you (shown in IST). You get a calendar invite instantly.</p>
              </div>

              <div className="dda-mb">
                <span className="dda-label">
                  Choose a day
                  {isOffice && (
                    <small style={{ fontWeight: 600, color: 'var(--dda-mute)', float: 'none' }}>
                      {' '}
                      · Office open Mon–Sat
                    </small>
                  )}
                </span>
                <div className="dda-days">
                  {days.map((x, i) => {
                    const dayDisabled = isOffice && x.p.dow === 0;
                    return (
                      <button
                        key={`${x.p.y}-${x.p.m}-${x.p.d}`}
                        type="button"
                        disabled={dayDisabled}
                        title={dayDisabled ? 'Office closed on Sunday' : undefined}
                        className={`dda-day${i === dayIdx && !dayDisabled ? ' is-on' : ''}`}
                        onClick={() => {
                          if (dayDisabled) return;
                          setDayIdx(i);
                          setSelectedT(null);
                        }}
                      >
                        <small>{x.dayName}</small>
                        <b>{x.p.d}</b>
                        <i>{x.monthName}</i>
                      </button>
                    );
                  })}
                </div>

                <span className="dda-label">
                  Choose a time (IST)
                  {isOffice ? (
                    <small style={{ fontWeight: 600, color: 'var(--dda-mute)', float: 'none' }}>
                      {' '}
                      · Daytime slots only for office visits
                    </small>
                  ) : (
                    currentDay &&
                    currentDay.p.dow === 0 && (
                      <small style={{ fontWeight: 600, color: 'var(--dda-mute)', float: 'none' }}>
                        {' '}
                        · Sunday: 2 slots only
                      </small>
                    )
                  )}
                </span>
                <div className="dda-slots">
                  {currentDay ? (
                    currentDay.slots.map((s, idx) => {
                      const kind = getSlotMeta(s.h, s.mi);
                      const slotDisabled = s.off || (isOffice && s.eve) || (isOffice && currentDay.p.dow === 0);
                      const on = selectedT === s.t && !slotDisabled;
                      return (
                        <button
                          key={s.t}
                          type="button"
                          className={`dda-slot dda-slot--${kind}${s.eve ? ' dda-slot--eve' : ''}${on ? ' is-on' : ''}`}
                          disabled={slotDisabled}
                          title={isOffice && s.eve ? 'Night slots are not available for office visits' : undefined}
                          onClick={() => setSelectedT(s.t)}
                        >
                          <SlotSkyIcon kind={kind} idx={idx} />
                          <span className="dda-slot__t">{fmtTime(s.h, s.mi)}</span>
                          {on && (
                            <span className="dda-slot__chk" aria-hidden="true">
                              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3.5 8.5l3 3 6-6" />
                              </svg>
                            </span>
                          )}
                        </button>
                      );
                    })
                  ) : (
                    <p>No slots available.</p>
                  )}
                </div>

                <span className="dda-label">How should we meet?</span>
                <div className="dda-seg">
                  {BOOKING_MODES.map((m) => (
                    <button
                      key={m[0]}
                      type="button"
                      className={mode === m[0] ? 'is-on' : ''}
                      onClick={() => handleModeChange(m[0])}
                    >
                      {m[1]}
                    </button>
                  ))}
                </div>

                <div className="dda-row">
                  <span className="dda-note" style={{ margin: 0 }}>
                    {canContinue ? `🗓 ${fmtIST(selectedT)}` : 'Select a time to continue'}
                  </span>
                  <button
                    type="button"
                    className="dda-btn dda-btn--blue"
                    disabled={!canContinue}
                    onClick={() => setStep(2)}
                  >
                    Continue →
                  </button>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="dda-mh">
                <small>{fmtIST(selectedT)} · 30 min</small>
                <h2 id="dda-bk-h">
                  Confirm your <span className="dda-hl">details</span>
                </h2>
                <p>{modeLabelFull}</p>
              </div>

              <div className="dda-mb">
                <form onSubmit={handleSubmit} noValidate>
                  <div className="dda-fields">
                    <label className={`dda-f${errors.name ? ' is-err' : ''}`}>
                      <span>
                        Full name <em>*</em>
                        <em className="dda-err">{errors.name ? ` · ${errors.name}` : ''}</em>
                      </span>
                      <input
                        name="name"
                        type="text"
                        placeholder="Your name"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      />
                    </label>
                    <label className={`dda-f${errors.phone ? ' is-err' : ''}`}>
                      <span>
                        Phone / WhatsApp <em>*</em>
                        <em className="dda-err">{errors.phone ? ` · ${errors.phone}` : ''}</em>
                      </span>
                      <input
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="+91 98xxxxxxx"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      />
                    </label>
                    <label className={`dda-f${errors.email ? ' is-err' : ''}`}>
                      <span>
                        Email <em>*</em>
                        <em className="dda-err">{errors.email ? ` · ${errors.email}` : ''}</em>
                      </span>
                      <input
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      />
                    </label>
                    <label className="dda-f">
                      <span>Company / website</span>
                      <input
                        name="company"
                        type="text"
                        placeholder="Optional"
                        autoComplete="organization"
                        value={form.company}
                        onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                      />
                    </label>
                    <label className="dda-f full">
                      <span>Topic</span>
                      <select
                        name="topic"
                        value={form.topic}
                        onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                      >
                        <option value="">Choose…</option>
                        {DDA_CONFIG.services.map((s) => (
                          <option key={s.id} value={s.label}>
                            {s.label}
                          </option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                    </label>
                    <label className="dda-f full">
                      <span>What would you like to discuss?</span>
                      <textarea
                        name="note"
                        rows={3}
                        placeholder="Goals, current website, budget…"
                        value={form.note}
                        onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
                      />
                    </label>
                  </div>
                  <input
                    className="dda-hp"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={form.website_url}
                    onChange={(e) => setForm((p) => ({ ...p, website_url: e.target.value }))}
                  />

                  <p className="dda-note">
                    🔒 We only use these details to send your quote and help if you get stuck. No spam.
                  </p>

                  {submitError && (
                    <p
                      className="dda-note"
                      role="alert"
                      style={{ color: '#c0392b', fontWeight: 700, marginTop: 8 }}
                    >
                      {submitError}
                    </p>
                  )}

                  <div className="dda-row">
                    <button type="button" className="dda-btn dda-btn--ghost" onClick={() => setStep(1)}>
                      ← Change time
                    </button>
                    <button type="submit" className="dda-btn dda-btn--blue" disabled={submitting}>
                      {submitting ? 'Booking…' : 'Confirm booking →'}
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}

          {step === 3 && confirmed && (
            <div className="dda-mb" style={{ paddingTop: 34 }}>
              <div className="dda-done">
                <div className="dda-tick">✓</div>
                <h3>Your call is requested!</h3>
                <p>
                  <b>{fmtIST(confirmed.t)}</b>
                  <br />
                  {confirmed.modeLabelFull} · Ref {confirmed.ref}
                  <br />
                  We will confirm on WhatsApp
                  {confirmed.mode === 'meet' ? ' and email you the Meet link' : ''}.
                </p>
                <div className="dda-actions">
                  <a
                    className="dda-btn dda-btn--blue"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={gcalLink(confirmed)}
                  >
                    + Google Calendar
                  </a>
                  <button
                    type="button"
                    className="dda-btn dda-btn--ghost"
                    onClick={() => downloadIcs(confirmed)}
                  >
                    ⬇ Calendar file (.ics)
                  </button>
                  <a
                    className="dda-btn dda-btn--wa"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={waLink(
                      `Hi Dr. Design, I booked a call on your website.\nRef: ${confirmed.ref}\nTime: ${fmtIST(confirmed.t)}\nMode: ${confirmed.modeLabel}\nTopic: ${confirmed.topic || '—'}`
                    )}
                  >
                    Confirm on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookCallModal() {
  const { activeModal, modalOpts, closeModal } = useSmartTools();
  if (activeModal !== 'booking') return null;
  return <BookingInner closeModal={closeModal} initialTopic={modalOpts?.topic} />;
}
