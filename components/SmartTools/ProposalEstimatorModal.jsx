'use client';

import { useEffect, useRef, useState } from 'react';
import { submitFormApi } from '@/utils/api';
import { downloadProposalPdf, proposalFileName } from '@/utils/proposalPdf';
import { useSmartTools } from './SmartToolsProvider';
import {
  DDA_CONFIG,
  DELIVERY_OPTIONS,
  DESIGN_LEVELS,
  SVC_MAP,
  TERM_OPTIONS,
  estDefaults,
  estNew,
  estSummaryText,
  estSvcLines,
  getMe,
  getSavedEst,
  officeStatus,
  saveEst,
  saveMe,
  saveRef,
  uid,
  waLink,
} from './smartToolsData';

function EstimatorInner({ closeModal, openModal, showToast, initialService }) {
  const [mounted, setMounted] = useState(false);
  const modalRef = useRef(null);

  const [st, setSt] = useState(() => {
    const saved = getSavedEst();
    if (initialService && SVC_MAP[initialService]) {
      if (saved && saved.svcs && saved.step < 4) {
        const nextSvcs = saved.svcs.includes(initialService)
          ? saved.svcs
          : [...saved.svcs, initialService];
        return {
          ...saved,
          svcs: nextSvcs,
          cfg: {
            ...saved.cfg,
            [initialService]: saved.cfg?.[initialService] || estDefaults(initialService),
          },
          step: 2,
        };
      }
      return estNew([initialService]);
    }
    if (saved && saved.svcs && saved.svcs.length && saved.step < 4) return saved;
    return estNew([]);
  });

  const me = getMe();
  const [form, setForm] = useState({
    name: me.name || '',
    phone: me.phone || '',
    email: me.email || '',
    company: me.company || '',
    note: st.note || '',
    website_url: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const updateEst = (updater, scrollToTop = false) => {
    setSt((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveEst(next);
      return next;
    });
    if (scrollToTop && modalRef.current) {
      modalRef.current.scrollTop = 0;
    }
  };

  const toggleSvc = (id) => {
    updateEst((prev) => {
      const exists = prev.svcs.includes(id);
      const svcs = exists ? prev.svcs.filter((x) => x !== id) : [...prev.svcs, id];
      const cfg = { ...prev.cfg };
      if (!exists && !cfg[id]) cfg[id] = estDefaults(id);
      return { ...prev, svcs, cfg };
    });
  };

  const removeSvc = (id) => {
    updateEst((prev) => ({
      ...prev,
      svcs: prev.svcs.filter((x) => x !== id),
    }));
  };

  const updateSvcCfg = (svcId, partial) => {
    updateEst((prev) => ({
      ...prev,
      cfg: {
        ...prev.cfg,
        [svcId]: { ...(prev.cfg[svcId] || estDefaults(svcId)), ...partial },
      },
    }));
  };

  const toggleFeat = (svcId, featKey, checked) => {
    updateEst((prev) => {
      const curCfg = prev.cfg[svcId] || estDefaults(svcId);
      return {
        ...prev,
        cfg: {
          ...prev.cfg,
          [svcId]: {
            ...curCfg,
            feats: { ...curCfg.feats, [featKey]: checked },
          },
        },
      };
    });
  };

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
    const contact = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
    };
    saveMe(contact);

    const refId = uid('DD-PRO');
    const nextState = { ...st, note: form.note.trim(), ref: refId, step: 4 };
    const labels = st.svcs.map((id) => SVC_MAP[id]?.label || id);

    const apiRes = await submitFormApi({
      formType: 'quote',
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      service: labels.join(', '),
      source: 'Service proposal builder',
      website_hp: form.website_url,
      page: typeof window !== 'undefined' ? window.location.href : '',
      message: `Quote ref: ${refId}\nCompany: ${contact.company || '—'}\n\nRequirements:\n${estSummaryText(nextState)}\n\nMessage:\n${form.note.trim() || '—'}`,
    });

    if (!apiRes.ok && (apiRes.status === 400 || apiRes.status === 403 || apiRes.status === 429)) {
      setSubmitting(false);
      showToast(apiRes.error || 'Submission blocked by security policy.');
      return;
    }

    saveEst(nextState);
    saveRef(refId, 'estimate', labels.join(', '));

    try {
      await downloadProposalPdf(nextState, contact);
    } catch (err) {
      console.error(err);
      showToast('Could not create the PDF — please try again');
    }

    setSubmitting(false);
    setSt(nextState);
    if (modalRef.current) modalRef.current.scrollTop = 0;
  };

  const statusNow = officeStatus();
  const who = getMe();

  return (
    <div
      className={`dda dda-ov dda-ov--center${mounted ? ' is-on' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dda-est-h"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="dda-modal dda-modal--wide" ref={modalRef}>
        <button type="button" className="dda-x" aria-label="Close" onClick={closeModal}>
          ×
        </button>

        <div className="dda-est">
          {st.step === 1 && (
            <>
              <div className="dda-mh">
                <small>Free proposal · step 1 of 3</small>
                <h2 id="dda-est-h">
                  Which services do you <span className="dda-hl">need?</span>
                </h2>
                <p>Pick one or more — you will get a personalised proposal PDF with everything you selected.</p>
                <div className="dda-steps" aria-hidden="true">
                  <span className="on" />
                  <span />
                  <span />
                </div>
              </div>

              <div className="dda-mb">
                <div className="dda-grid">
                  {DDA_CONFIG.services.map((x) => {
                    const on = st.svcs.includes(x.id);
                    return (
                      <button
                        key={x.id}
                        type="button"
                        className={`dda-tile dda-tile--pick${on ? ' is-on' : ''}`}
                        aria-pressed={on}
                        onClick={() => toggleSvc(x.id)}
                      >
                        {x.badge && <span className="dda-badge">{x.badge}</span>}
                        <span className="dda-tick2">✓</span>
                        <span className="dda-ic">{x.icon}</span>
                        <b>{x.label}</b>
                        <em>{x.sub}</em>
                        {x.hl && (
                          <ul className="dda-hl3">
                            {x.hl.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        )}
                        {x.best && <small className="dda-best">Best for: {x.best}</small>}
                      </button>
                    );
                  })}
                </div>

                <div className="dda-row">
                  <span className="dda-note" style={{ margin: 0 }}>
                    {st.svcs.length ? (
                      <>
                        <b>{st.svcs.length}</b> selected:{' '}
                        {st.svcs.map((id) => SVC_MAP[id]?.label).join(', ')}
                      </>
                    ) : (
                      'Tap to select — you can pick several'
                    )}
                  </span>
                  <button
                    type="button"
                    className="dda-btn dda-btn--blue"
                    disabled={st.svcs.length === 0}
                    onClick={() => updateEst((p) => ({ ...p, step: 2 }), true)}
                  >
                    Continue →
                  </button>
                </div>
              </div>
            </>
          )}

          {st.step === 2 && (
            <>
              <div className="dda-mh">
                <small>Free proposal · step 2 of 3</small>
                <h2 id="dda-est-h">
                  Tell us what you <span className="dda-hl">need</span>
                </h2>
                <p>Choose the options for each service. Free add-ons are already ticked for you.</p>
                <div className="dda-steps" aria-hidden="true">
                  <span className="on" />
                  <span className="on" />
                  <span />
                </div>
              </div>

              <div className="dda-mb">
                {st.svcs.map((id, i) => {
                  const s = SVC_MAP[id];
                  if (!s) return null;
                  const c = st.cfg[id] || estDefaults(id);
                  const freeF = s.feats.filter((f) => !f[2]);
                  const paidF = s.feats.filter((f) => f[2]);
                  const groups = [];
                  const byGroup = {};
                  paidF.forEach((f) => {
                    const g = f[5] || 'More options';
                    if (!byGroup[g]) {
                      byGroup[g] = [];
                      groups.push(g);
                    }
                    byGroup[g].push(f);
                  });

                  return (
                    <section key={id} className="dda-sblock">
                      <div className="dda-sblock__h">
                        <span className="dda-ic">{s.icon}</span>
                        <div>
                          <small>
                            Service {i + 1} of {st.svcs.length}
                          </small>
                          <b>{s.label}</b>
                        </div>
                        {st.svcs.length > 1 && (
                          <button
                            type="button"
                            className="dda-sblock__rm"
                            aria-label={`Remove ${s.label}`}
                            onClick={() => removeSvc(id)}
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="dda-about">
                        <p>{s.about || s.sub}</p>
                        {s.best && (
                          <div className="dda-about__kv">
                            <span>🎯 Best for: {s.best}</span>
                          </div>
                        )}
                        <div className="dda-about__inc">
                          <b>Always included:</b> {s.incl.join(' · ')}
                        </div>
                      </div>

                      <label className="dda-label dda-label--s" htmlFor={`dda-u-${id}`}>
                        {s.unit.label} <span>{c.units}</span>
                      </label>
                      <input
                        id={`dda-u-${id}`}
                        className="dda-range"
                        type="range"
                        min={s.unit.min}
                        max={s.unit.max}
                        step={s.unit.step || 1}
                        value={c.units}
                        onChange={(e) => updateSvcCfg(id, { units: +e.target.value })}
                      />

                      {freeF.length > 0 && (
                        <>
                          <span className="dda-label dda-label--s">
                            🎁 Free add-ons <small className="dda-lsub">no additional payment</small>
                          </span>
                          <div className="dda-checks">
                            {freeF.map((f) => {
                              const on = Boolean(c.feats?.[f[0]]);
                              return (
                                <label key={f[0]} className={`dda-check is-free${on ? ' is-on' : ''}`}>
                                  <input
                                    type="checkbox"
                                    checked={on}
                                    onChange={(e) => toggleFeat(id, f[0], e.target.checked)}
                                  />
                                  <span className="dda-check__t">
                                    {f[1]}
                                    {f[4] && <em>{f[4]}</em>}
                                  </span>
                                  <small className="dda-free">FREE</small>
                                </label>
                              );
                            })}
                          </div>
                        </>
                      )}

                      {s.tech && (
                        <>
                          <span className="dda-label dda-label--s">Platform / technology</span>
                          <div className="dda-seg">
                            {s.tech.map((t) => (
                              <button
                                key={t}
                                type="button"
                                className={(c.tech || s.tech[s.tech.length - 1]) === t ? 'is-on' : ''}
                                onClick={() => updateSvcCfg(id, { tech: t })}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </>
                      )}

                      <span className="dda-label dda-label--s">
                        Optional add-ons{' '}
                        <small className="dda-lsub">{paidF.length} options · pick what you need</small>
                      </span>
                      {groups.map((g) => (
                        <div key={g} className="dda-fgrp">
                          <b>{g}</b>
                          <div className="dda-checks">
                            {byGroup[g].map((f) => {
                              const on = Boolean(c.feats?.[f[0]]);
                              return (
                                <label key={f[0]} className={`dda-check${on ? ' is-on' : ''}`}>
                                  <input
                                    type="checkbox"
                                    checked={on}
                                    onChange={(e) => toggleFeat(id, f[0], e.target.checked)}
                                  />
                                  <span className="dda-check__t">
                                    {f[1]}
                                    {f[4] && <em>{f[4]}</em>}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      ))}

                      {s.monthly ? (
                        <>
                          <span className="dda-label dda-label--s">Plan length</span>
                          <div className="dda-seg">
                            {TERM_OPTIONS.map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                className={c.term === t.id ? 'is-on' : ''}
                                onClick={() => updateSvcCfg(id, { term: t.id })}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="dda-label dda-label--s">Design level</span>
                          <div className="dda-seg">
                            {DESIGN_LEVELS.map((d) => (
                              <button
                                key={d.id}
                                type="button"
                                title={d.sub}
                                className={c.design === d.id ? 'is-on' : ''}
                                onClick={() => updateSvcCfg(id, { design: d.id })}
                              >
                                {d.label}
                              </button>
                            ))}
                          </div>

                          <span className="dda-label dda-label--s">Delivery</span>
                          <div className="dda-seg">
                            {DELIVERY_OPTIONS.map((d) => (
                              <button
                                key={d.id}
                                type="button"
                                className={(c.fast ? 'fast' : 'std') === d.id ? 'is-on' : ''}
                                onClick={() => updateSvcCfg(id, { fast: d.id === 'fast' })}
                              >
                                {d.label}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </section>
                  );
                })}

                <div className="dda-row">
                  <button
                    type="button"
                    className="dda-btn dda-btn--ghost"
                    onClick={() => updateEst((p) => ({ ...p, step: 1 }), true)}
                  >
                    ← Add / change services
                  </button>
                  <button
                    type="button"
                    className="dda-btn dda-btn--blue"
                    onClick={() => updateEst((p) => ({ ...p, step: 3 }), true)}
                  >
                    📄 Get my proposal PDF →
                  </button>
                </div>
              </div>
            </>
          )}

          {st.step === 3 && (
            <>
              <div className="dda-mh">
                <small>Last step · 3 of 3</small>
                <h2 id="dda-est-h">
                  Get your <span className="dda-hl">proposal PDF</span>
                </h2>
                <p>
                  Enter your number and email — your proposal with all {st.svcs.length} selected service
                  {st.svcs.length > 1 ? 's' : ''} downloads instantly.
                </p>
                <div className="dda-steps" aria-hidden="true">
                  <span className="on" />
                  <span className="on" />
                  <span className="on" />
                </div>
              </div>

              <div className="dda-mb">
                <div className="dda-qprev">
                  <span className="dda-qprev__ic">📄</span>
                  <span>
                    <b>
                      Proposal · {st.svcs.length} service{st.svcs.length > 1 ? 's' : ''}
                    </b>
                    <small>
                      {st.svcs
                        .map((id) => {
                          const L = estSvcLines(id, st);
                          return `${SVC_MAP[id]?.label} (${L.scope}${
                            L.opts.length
                              ? `, ${L.opts.length} option${L.opts.length > 1 ? 's' : ''}`
                              : ''
                          })`;
                        })
                        .join(' · ')}
                    </small>
                  </span>
                </div>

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
                      <span>Anything else we should know? (optional)</span>
                      <textarea
                        name="note"
                        rows={3}
                        placeholder="Reference websites, deadline, goals…"
                        value={form.note}
                        onChange={(e) => {
                          const val = e.target.value;
                          setForm((p) => ({ ...p, note: val }));
                          updateEst((p) => ({ ...p, note: val }));
                        }}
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

                  <div className="dda-row">
                    <button
                      type="button"
                      className="dda-btn dda-btn--ghost"
                      onClick={() => updateEst((p) => ({ ...p, step: 2 }), true)}
                    >
                      ← Back
                    </button>
                    <button type="submit" className="dda-btn dda-btn--blue" disabled={submitting}>
                      {submitting ? 'Preparing PDF…' : '⬇ Download my proposal'}
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}

          {st.step === 4 && (
            <div className="dda-mb" style={{ paddingTop: 34 }}>
              <div className="dda-done">
                <div className="dda-tick">✓</div>
                <h3>
                  Thanks, {(who.name || '').split(' ')[0] || 'there'}! Your proposal has downloaded.
                </h3>
                <p>
                  Proposal <b>{st.ref}</b> is saved as <b>{proposalFileName(st)}</b>.{' '}
                  {statusNow.open
                    ? 'A project manager will call or WhatsApp you shortly with pricing and next steps.'
                    : 'We are offline now — a project manager will contact you at 10 AM IST on the next working day.'}
                </p>
                <div className="dda-actions">
                  <button
                    type="button"
                    className="dda-btn dda-btn--blue"
                    onClick={() => downloadProposalPdf(st)}
                  >
                    ⬇ Download again
                  </button>
                  <button
                    type="button"
                    className="dda-btn dda-btn--ghost"
                    onClick={() => openModal('booking', { topic: st.svcs[0] })}
                  >
                    📅 Book a free call
                  </button>
                  <a
                    className="dda-btn dda-btn--wa"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={waLink(
                      `Hi Dr. Design! I created a proposal on your website${
                        st.ref ? ` (Ref ${st.ref})` : ''
                      }.\n\n${estSummaryText(st)}\n\nPlease share pricing and next steps.`
                    )}
                  >
                    WhatsApp us
                  </a>
                  <button
                    type="button"
                    className="dda-btn dda-btn--ghost"
                    onClick={() => updateEst(estNew([]), true)}
                  >
                    ＋ New proposal
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProposalEstimatorModal() {
  const { activeModal, modalOpts, closeModal, openModal, showToast } = useSmartTools();
  if (activeModal !== 'estimator') return null;
  return (
    <EstimatorInner
      closeModal={closeModal}
      openModal={openModal}
      showToast={showToast}
      initialService={modalOpts?.service}
    />
  );
}
