'use client';

import { useEffect, useMemo, useState } from 'react';
import { submitFormApi } from '@/utils/api';
import { downloadGrowthPlanPdf } from '@/utils/proposalPdf';
import { useSmartTools } from './SmartToolsProvider';
import {
  DDA_CONFIG,
  ROI_CATS,
  ROI_GROUPS,
  ROI_SVCS,
  getMe,
  getSavedRoi,
  money,
  roiCalc,
  roiFind,
  roiRecommended,
  saveMe,
  saveRef,
  saveRoi,
  uid,
  waLink,
} from './smartToolsData';

function createDefaultRoi(cur) {
  const f = roiFind('local');
  const it = f.it;
  return {
    niche: it[0],
    cat: f.cat.id,
    visitors: it[2],
    conv: it[3],
    value: cur === 'inr' ? it[4] : Math.max(10, Math.round(it[4] / 85)),
    close: it[5],
    margin: it[6],
    adBudget: cur === 'inr' ? 15000 : 300,
    roas: DDA_CONFIG.roi.roas,
    svcs: roiRecommended(f.cat.id),
    open: false,
  };
}

function GrowthRoiInner({ closeModal, openModal, showToast, cur }) {
  const [mounted, setMounted] = useState(false);

  const [R, setR] = useState(() => {
    const saved = getSavedRoi();
    if (saved && saved.svcs && saved.niche) return saved;
    return createDefaultRoi(cur);
  });

  const me = getMe();
  const [form, setForm] = useState({
    name: me.name || '',
    phone: me.phone || '',
    email: me.email || '',
    company: me.company || '',
    website_url: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [donePlan, setDonePlan] = useState(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const updateRoi = (updater) => {
    setR((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveRoi(next);
      return next;
    });
  };

  const applyNiche = (id) => {
    const f = roiFind(id) || roiFind('local');
    const it = f.it;
    updateRoi((prev) => ({
      ...prev,
      niche: it[0],
      cat: f.cat.id,
      visitors: it[2],
      conv: it[3],
      value: cur === 'inr' ? it[4] : Math.max(10, Math.round(it[4] / 85)),
      close: it[5],
      margin: it[6],
    }));
  };

  const cat = useMemo(() => ROI_CATS.find((c) => c.id === R.cat) || ROI_CATS[0], [R.cat]);
  const rec = useMemo(() => roiRecommended(cat.id), [cat.id]);
  const r = useMemo(() => roiCalc(R, cur), [R, cur]);

  const f = roiFind(R.niche);
  const nicheName = f ? f.it[1].replace(/^\S+\s/, '') : '';
  const catLabel = cat.label.replace(/^\S+\s/, '');

  const exact = (v) =>
    `${cur === 'inr' ? '₹' : '$'}${Math.round(v).toLocaleString(cur === 'inr' ? 'en-IN' : 'en-US')}`;
  const fmtNum = (x) =>
    x < 10 ? (Math.round(x * 10) / 10).toLocaleString('en-IN') : Math.round(x).toLocaleString('en-IN');

  const sliders = [
    ['visitors', 'Website visitors / month', 50, 30000, 50, (v) => v.toLocaleString('en-IN')],
    ['conv', 'Visitors who enquire', 0.2, 6, 0.1, (v) => `${(+v).toFixed(1)}%`],
    ['close', 'Enquiries that buy', 1, 100, 1, (v) => `${v}%`],
    [
      'value',
      'Average customer value',
      cur === 'inr' ? 500 : 10,
      cur === 'inr' ? 500000 : 6000,
      cur === 'inr' ? 500 : 10,
      (v) => money(v, cur),
    ],
    ['margin', 'Your profit margin', 5, 100, 1, (v) => `${v}%`],
  ];

  const hasAdsSelected = ROI_SVCS.some((s) => s.ads && R.svcs[s.id]);
  const maxRev = Math.max(...r.months.map((x) => x.rev), 1);
  const hit = r.ros >= 3;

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
    if (!r.sel.length) {
      showToast('Pick at least one service first');
      return;
    }

    setSubmitting(true);
    const contact = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
    };
    saveMe(contact);

    const refId = uid('DD-PLAN');

    const apiRes = await submitFormApi({
      formType: 'quote',
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      service: r.sel.map((s) => s.label).join(', '),
      source: 'Growth plan calculator',
      website_hp: form.website_url,
      page: typeof window !== 'undefined' ? window.location.href : '',
      message: [
        `Plan ref: ${refId}`,
        `Business type: ${nicheName} (${catLabel})`,
        `Company: ${contact.company || '—'}`,
        `Their numbers: ${R.visitors} visitors/mo · ${R.conv}% enquire · ${R.close}% buy · value ${money(R.value, cur)} · margin ${R.margin}%`,
        `Ad budget: ${r.hasAds ? `${exact(r.adBudget)}/mo at ${R.roas}× ROAS` : '—'}`,
        `Estimate: Extra revenue ${money(r.monthRev, cur)}/mo · profit ${money(r.monthProfit, cur)}/mo · return ${Math.round(r.ros * 10) / 10}×`,
      ].join('\n'),
    });

    if (!apiRes.ok && (apiRes.status === 400 || apiRes.status === 403 || apiRes.status === 429)) {
      setSubmitting(false);
      showToast(apiRes.error || 'Submission blocked by security policy.');
      return;
    }

    let file = `Dr-Design-Growth-Plan-${refId}.pdf`;
    try {
      file = await downloadGrowthPlanPdf(R, r, cur, refId, nicheName, catLabel, contact);
    } catch (err) {
      console.error(err);
      showToast('PDF tool not available — try again');
    }

    saveRef(refId, 'plan', 'Growth plan');

    setSubmitting(false);
    setDonePlan({ ref: refId, file, email: contact.email, contact });
  };

  return (
    <div
      className={`dda dda-ov dda-ov--center${mounted ? ' is-on' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dda-roi-h"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="dda-modal dda-modal--wide">
        <button type="button" className="dda-x" aria-label="Close" onClick={closeModal}>
          ×
        </button>

        <div className="dda-mh">
          <small>Growth &amp; profit calculator</small>
          <h2 id="dda-roi-h">
            Build your plan, see your <span className="dda-hl">revenue &amp; profit</span>
          </h2>
          <p>Choose your business, pick the services you want, and download your personalised growth plan as a PDF.</p>
        </div>

        <div className="dda-mb">
          <div className="dda-roi">
            <span className="dda-label">
              1 · Your business <small className="dda-lsub">24 business types · tap a category</small>
            </span>
            <div className="dda-cats" role="tablist">
              {ROI_CATS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={c.id === cat.id}
                  className={c.id === cat.id ? 'is-on' : ''}
                  onClick={() => applyNiche(c.items[0][0])}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="dda-seg dda-niches">
              {cat.items.map((it) => (
                <button
                  key={it[0]}
                  type="button"
                  className={R.niche === it[0] ? 'is-on' : ''}
                  onClick={() => applyNiche(it[0])}
                >
                  {it[1]}
                </button>
              ))}
            </div>

            <details
              className="dda-adv"
              open={R.open}
              onToggle={(e) => updateRoi((p) => ({ ...p, open: e.currentTarget.open }))}
            >
              <summary>
                <b>2 · Your numbers</b>
                <span>
                  Pre-filled with industry averages — <u>edit if you know yours</u>
                </span>
              </summary>
              <div className="dda-adv__in">
                {sliders.map((s) => (
                  <div key={s[0]}>
                    <label className="dda-label dda-label--s" htmlFor={`dda-r-${s[0]}`}>
                      {s[1]} <span>{s[5](+R[s[0]])}</span>
                    </label>
                    <input
                      className="dda-range"
                      id={`dda-r-${s[0]}`}
                      type="range"
                      min={s[2]}
                      max={s[3]}
                      step={s[4]}
                      value={R[s[0]]}
                      onChange={(e) => updateRoi((p) => ({ ...p, [s[0]]: +e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            </details>

            <div className="dda-svchead">
              <span className="dda-label" style={{ margin: 0 }}>
                3 · Choose your services <small className="dda-lsub">{ROI_SVCS.length} services · pick any</small>
              </span>
              <button
                type="button"
                className="dda-btn dda-btn--ghost dda-btn--sm"
                onClick={() => updateRoi((p) => ({ ...p, svcs: roiRecommended(R.cat) }))}
              >
                ✨ Recommended for {catLabel}
              </button>
            </div>

            {ROI_GROUPS.map((g) => (
              <div key={g[0]}>
                <div className="dda-svcgrp">
                  <b>{g[1]}</b>
                </div>
                <div className="dda-svcs">
                  {ROI_SVCS.filter((s) => s.grp === g[0]).map((s) => {
                    const on = Boolean(R.svcs[s.id]);
                    return (
                      <label key={s.id} className={`dda-svc dda-svc--np${on ? ' is-on' : ''}`}>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={(e) =>
                            updateRoi((p) => ({
                              ...p,
                              svcs: { ...p.svcs, [s.id]: e.target.checked },
                            }))
                          }
                        />
                        <span className="dda-svc__ic">{s.ic}</span>
                        <span className="dda-svc__t">
                          <b>{s.label}</b>
                          <small>{s.fx}</small>
                        </span>
                        {rec[s.id] && <span className="dda-rec">Recommended</span>}
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}

            {hasAdsSelected && (
              <div className="dda-ads">
                <label className="dda-label dda-label--s" htmlFor="dda-r-ad">
                  Your monthly ad budget (paid to Google/Meta) <span>{exact(R.adBudget)}</span>
                </label>
                <input
                  className="dda-range"
                  id="dda-r-ad"
                  type="range"
                  min={cur === 'inr' ? 3000 : 100}
                  max={cur === 'inr' ? 300000 : 6000}
                  step={cur === 'inr' ? 1000 : 50}
                  value={R.adBudget}
                  onChange={(e) => updateRoi((p) => ({ ...p, adBudget: +e.target.value }))}
                />

                <label className="dda-label dda-label--s" htmlFor="dda-r-roas">
                  Return on ad spend (ROAS) <span>{(+R.roas).toFixed(1)}×</span>
                </label>
                <input
                  className="dda-range"
                  id="dda-r-roas"
                  type="range"
                  min={1}
                  max={8}
                  step={0.5}
                  value={R.roas}
                  onChange={(e) => updateRoi((p) => ({ ...p, roas: +e.target.value }))}
                />
                <p className="dda-note" style={{ marginTop: 6 }}>
                  3× is the commonly used average for well-run campaigns: every {exact(cur === 'inr' ? 1000 : 10)} in ads
                  brings back about {exact(cur === 'inr' ? 3000 : 30)} in sales.
                </p>
              </div>
            )}

            <div className="dda-roi__out" aria-live="polite">
              {r.sel.length === 0 ? (
                <div className="dda-price" style={{ marginTop: 18 }}>
                  <small>Your plan is empty</small>
                  <strong style={{ fontSize: 22 }}>Pick at least one service above</strong>
                </div>
              ) : (
                <>
                  <div className="dda-price" style={{ marginTop: 18 }}>
                    <small>
                      {nicheName} · {r.sel.length} service{r.sel.length > 1 ? 's' : ''} · from month{' '}
                      {DDA_CONFIG.roi.rampMonths}
                    </small>
                    <div className="dda-three">
                      <div>
                        <span>Enquiries / month</span>
                        <strong>
                          {fmtNum(r.leads0)} → {fmtNum(r.leads1)}
                        </strong>
                        <em>+{fmtNum(Math.max(0, r.leads1 - r.leads0))} more enquiries</em>
                      </div>
                      <div>
                        <span>Extra revenue</span>
                        <strong>
                          {money(r.monthRev, cur)}
                          <i>/mo</i>
                        </strong>
                        <em>{money(r.monthRev * 12, cur)} a year</em>
                      </div>
                      <div>
                        <span>Extra profit</span>
                        <strong className="dda-sun">
                          {money(r.monthProfit, cur)}
                          <i>/mo</i>
                        </strong>
                        <em>at your {R.margin}% margin</em>
                      </div>
                    </div>

                    <div className="dda-kv">
                      <span>
                        👥 New customers {fmtNum(r.cust0)} → {fmtNum(r.cust1)}/mo
                      </span>
                      {r.hasAds && (
                        <span>
                          {Math.round(r.orgShare * 100)}% organic · {Math.round((1 - r.orgShare) * 100)}% ads
                        </span>
                      )}
                    </div>

                    <div className="dda-bars dda-bars--12" aria-label="Monthly extra revenue">
                      {r.months.map((x) => (
                        <div key={x.m}>
                          <i style={{ height: `${Math.max(3, (x.rev / maxRev) * 100)}%` }}>
                            <u style={{ height: `${x.rev ? Math.min(100, (x.profit / x.rev) * 100) : 0}%` }} />
                          </i>
                          <small>{x.m}</small>
                        </div>
                      ))}
                    </div>

                    <div className="dda-legend">
                      <span>
                        <u />
                        Profit
                      </span>
                      <span>
                        <u className="l" />
                        Revenue
                      </span>
                    </div>
                  </div>

                  <div className="dda-roi__kpis">
                    <div>
                      <small>Extra enquiries (12 mo)</small>
                      <b>+{fmtNum(r.leadsYear)}</b>
                    </div>
                    <div>
                      <small>Extra revenue (12 mo)</small>
                      <b>{money(r.totRev, cur)}</b>
                    </div>
                    <div className="ok">
                      <small>Extra profit (12 mo)</small>
                      <b>{money(r.totProfit, cur)}</b>
                    </div>
                    <div className={r.payback ? 'ok' : 'warn'}>
                      <small>Pays for itself</small>
                      <b>{r.payback ? `Month ${r.payback}` : '> 12 months'}</b>
                    </div>
                  </div>

                  <div className={`dda-target ${hit ? 'ok' : 'warn'}`}>
                    <div className="dda-target__bar">
                      <i style={{ width: `${Math.min(100, (r.ros / 4) * 100)}%` }} />
                      <em style={{ left: '75%' }} />
                    </div>
                    <p>
                      <b>Return on spend: {Math.round(r.ros * 10) / 10}×</b>{' '}
                      {hit
                        ? `— ✓ meets the 3× target: every ${cur === 'inr' ? '₹1' : '$1'} spent brings back about ${cur === 'inr' ? '₹' : '$'}${Math.round(r.ros * 10) / 10} in sales.`
                        : '— below the 3× target. Try fewer monthly services, add WhatsApp + CRM automation, or check your customer value.'}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="dda-getplan">
              {!donePlan ? (
                <>
                  <div className="dda-getplan__h">
                    <span>📄</span>
                    <div>
                      <b>Get your growth plan as a PDF</b>
                      <small>Your business, selected services, what each includes and your 12-month estimate — free.</small>
                    </div>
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
                      <a
                        className="dda-btn dda-btn--wa"
                        target="_blank"
                        rel="noopener noreferrer"
                        href={waLink(
                          `Hi Dr. Design! I built a growth plan on your website.\n\nBusiness: ${nicheName}\nServices: ${r.sel.map((s) => s.label).join(', ')}${
                            r.hasAds ? `\nAd budget: ${exact(r.adBudget)}/mo` : ''
                          }\nEstimated extra revenue: ${money(r.monthRev, cur)}/mo · profit ${money(r.monthProfit, cur)}/mo\nReturn on spend (12 mo): ${Math.round(r.ros * 10) / 10}×\n\nPlease share a quotation for this plan.`
                        )}
                      >
                        WhatsApp this plan
                      </a>
                      <button type="submit" className="dda-btn dda-btn--blue" disabled={submitting}>
                        {submitting ? 'Preparing PDF…' : '⬇ Download my growth plan'}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="dda-done">
                  <div className="dda-tick">✓</div>
                  <h3>Your growth plan has downloaded</h3>
                  <p>
                    Saved as <b>{donePlan.file}</b>. Our team will call you to turn it into a fixed quotation.
                  </p>
                  <div className="dda-actions">
                    <button
                      type="button"
                      className="dda-btn dda-btn--blue"
                      onClick={() => downloadGrowthPlanPdf(R, r, cur, donePlan.ref, nicheName, catLabel, donePlan.contact)}
                    >
                      ⬇ Download again
                    </button>
                    <button
                      type="button"
                      className="dda-btn dda-btn--ghost"
                      onClick={() => openModal('booking', { topic: 'seo' })}
                    >
                      📅 Book a free call
                    </button>
                  </div>
                </div>
              )}
            </div>

            <p className="dda-note">
              How we calculate: your current sales × the typical lift from each service you pick (traffic, enquiry rate,
              closing rate), counting only {Math.round(DDA_CONFIG.roi.realism * 100)}% of it and building up over{' '}
              {DDA_CONFIG.roi.rampMonths} months. Ads revenue = ad budget × ROAS. Profit = extra revenue × your margin.
              Estimates based on industry averages, not guarantees.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GrowthRoiModal() {
  const { activeModal, closeModal, openModal, showToast, cur } = useSmartTools();
  if (activeModal !== 'roi') return null;
  return (
    <GrowthRoiInner
      closeModal={closeModal}
      openModal={openModal}
      showToast={showToast}
      cur={cur}
    />
  );
}
