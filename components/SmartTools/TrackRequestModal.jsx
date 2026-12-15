'use client';

import { useEffect, useState } from 'react';
import { useSmartTools } from './SmartToolsProvider';
import {
  TRACK_STAGES,
  getMe,
  getRefs,
  stageIndex,
  waLink,
} from './smartToolsData';

function TrackInner({ closeModal, initialRefId }) {
  const [mounted, setMounted] = useState(false);
  const refs = getRefs();
  const me = getMe();

  const [refInput, setRefInput] = useState(initialRefId || refs[0]?.ref || '');
  const [phoneInput, setPhoneInput] = useState(me.phone || '');
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(() => {
    if (initialRefId) {
      const local = refs.find((r) => r.ref.toUpperCase() === initialRefId.trim().toUpperCase());
      return local
        ? {
            found: true,
            status: 'Received',
            service: local.label,
            received: new Date(local.at).toLocaleDateString('en-IN'),
            offline: true,
            ref: initialRefId,
          }
        : { found: false, ref: initialRefId };
    }
    return null;
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (!refInput.trim()) nextErr.ref = 'Required';
    if (!phoneInput.trim()) nextErr.phone = 'Required';
    else if (phoneInput.replace(/\D/g, '').length < 10) nextErr.phone = 'Enter a valid phone number';
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    const cleanRef = refInput.trim().toUpperCase();
    const local = refs.find((r) => r.ref.toUpperCase() === cleanRef);
    setResult(
      local
        ? {
            found: true,
            status: 'Received',
            service: local.label,
            received: new Date(local.at).toLocaleDateString('en-IN'),
            offline: true,
            ref: cleanRef,
          }
        : { found: false, ref: cleanRef }
    );
  };

  const si = result?.found ? stageIndex(result.status) : 0;

  return (
    <div
      className={`dda dda-ov dda-ov--center${mounted ? ' is-on' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dda-tr-h"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="dda-modal">
        <button type="button" className="dda-x" aria-label="Close" onClick={closeModal}>
          ×
        </button>

        <div className="dda-mh">
          <small>Live status</small>
          <h2 id="dda-tr-h">
            Track your <span className="dda-hl">request or project</span>
          </h2>
          <p>
            Enter the reference from your email or WhatsApp (DD-PRO-…, DD-CALL-…, DD-PLAN-…) and your phone number.
          </p>
        </div>

        <div className="dda-mb">
          {refs.length > 0 && (
            <div className="dda-seg" style={{ marginBottom: 14 }}>
              {refs.slice(0, 4).map((r) => (
                <button
                  key={r.ref}
                  type="button"
                  className={refInput.trim().toUpperCase() === r.ref.toUpperCase() ? 'is-on' : ''}
                  onClick={() => setRefInput(r.ref)}
                >
                  {r.ref}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="dda-fields">
              <label className={`dda-f${errors.ref ? ' is-err' : ''}`}>
                <span>
                  Reference <em>*</em>
                  <em className="dda-err">{errors.ref ? ` · ${errors.ref}` : ''}</em>
                </span>
                <input
                  name="ref"
                  type="text"
                  placeholder="DD-PRO-261214-ABCD"
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value)}
                />
              </label>

              <label className={`dda-f${errors.phone ? ' is-err' : ''}`}>
                <span>
                  Phone used <em>*</em>
                  <em className="dda-err">{errors.phone ? ` · ${errors.phone}` : ''}</em>
                </span>
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="+91 98xxxxxxx"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                />
              </label>
            </div>

            <div className="dda-row">
              <span className="dda-note" style={{ margin: 0 }}>
                Updated in real time by our team
              </span>
              <button className="dda-btn dda-btn--blue" type="submit">
                Check status →
              </button>
            </div>
          </form>

          <div className="dda-trk" aria-live="polite">
            {result && !result.found && (
              <p className="dda-note">
                No request found for <b>{result.ref}</b> on this browser. Check the reference, or{' '}
                <a
                  href={waLink(`Hi, please share the status of ${result.ref}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ask us on WhatsApp
                </a>
                .
              </p>
            )}

            {result && result.found && (
              <>
                <div className="dda-price" style={{ marginTop: 16 }}>
                  <small>Request · {result.ref}</small>
                  <strong style={{ fontSize: 26 }}>{result.status}</strong>
                  <div className="dda-kv">
                    {result.service && <span>{result.service}</span>}
                    {result.received && <span>Received {result.received}</span>}
                  </div>
                </div>

                <ol className="dda-tl">
                  {TRACK_STAGES.map((s, i) => (
                    <li
                      key={s[0]}
                      className={i < si ? 'done' : i === si ? 'now' : ''}
                    >
                      <b>{s[0]}</b>
                      <small>{s[1]}</small>
                    </li>
                  ))}
                </ol>

                <div className="dda-actions">
                  <a
                    className="dda-btn dda-btn--wa"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={waLink(`Hi Dr. Design, checking on ${result.ref}`)}
                  >
                    Message the team
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TrackRequestModal() {
  const { activeModal, modalOpts, closeModal } = useSmartTools();
  if (activeModal !== 'track') return null;
  return <TrackInner closeModal={closeModal} initialRefId={modalOpts?.refId} />;
}
