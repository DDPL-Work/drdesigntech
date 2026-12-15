'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSmartTools } from './SmartToolsProvider';
import { buildCmdItems, waLink } from './smartToolsData';

function SearchInner({ closeModal, openModal, showToast, status }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [q, setQ] = useState('');
  const [act, setAct] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => buildCmdItems(status), [status]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMounted(true);
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const list = useMemo(() => {
    const tok = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tok.length) {
      return items.filter((x) => x.g === 'Tools' || x.g === 'Contact');
    }
    return items
      .map((x) => {
        let sc = 0;
        tok.forEach((t) => {
          const i = x.kw.indexOf(t);
          if (i > -1) sc += x.t.toLowerCase().indexOf(t) > -1 ? 3 : 1;
          else sc -= 10;
        });
        return { x, sc };
      })
      .filter((r) => r.sc > 0)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, 12)
      .map((r) => r.x);
  }, [items, q]);

  const safeAct = Math.min(act, Math.max(0, list.length - 1));

  const runItem = (item) => {
    if (!item) return;
    if (item.action) {
      openModal(item.action, item.service ? { service: item.service } : {});
      return;
    }
    if (item.copyEmail) {
      closeModal();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(item.copyEmail).then(
          () => showToast(`Email copied: ${item.copyEmail}`),
          () => {
            window.location.href = `mailto:${item.copyEmail}`;
          }
        );
      } else {
        window.location.href = `mailto:${item.copyEmail}`;
      }
      return;
    }
    if (item.toastMsg) {
      closeModal();
      showToast(item.toastMsg);
      return;
    }
    closeModal();
    if (item.external) {
      if (item.external.startsWith('tel:')) window.location.href = item.external;
      else window.open(item.external, '_blank', 'noopener,noreferrer');
    } else if (item.href) {
      router.push(item.href);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setAct(Math.min(Math.max(0, list.length - 1), safeAct + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setAct(Math.max(0, safeAct - 1));
    } else if (e.key === 'Enter' && list[safeAct]) {
      e.preventDefault();
      runItem(list[safeAct]);
    }
  };

  return (
    <div
      className={`dda dda-ov dda-ov--top${mounted ? ' is-on' : ''}`}
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="dda-cmd" role="combobox" aria-expanded="true" aria-haspopup="listbox" aria-controls="dda-cmd-l">
        <div className="dda-cmd__in">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search services, prices, case studies…"
            aria-label="Search the site"
            aria-controls="dda-cmd-l"
            autoComplete="off"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setAct(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <kbd className="dda-cmd__esc">Esc</kbd>
          <button
            type="button"
            className="dda-cmd__x"
            aria-label="Close"
            onClick={closeModal}
          >
            ×
          </button>
        </div>

        <div className="dda-cmd__list" id="dda-cmd-l" role="listbox">
          {list.length === 0 ? (
            <div className="dda-cmd__empty">
              No results for &ldquo;{q}&rdquo;.
              <br />
              <br />
              <a
                className="dda-btn dda-btn--wa"
                href={waLink(`Hi Dr. Design, I was looking for: ${q}`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask us on WhatsApp
              </a>
            </div>
          ) : (
            list.map((x, i) => {
              const showGroup = i === 0 || list[i - 1].g !== x.g;
              return (
                <div key={`${x.g}-${x.t}`}>
                  {showGroup && <div className="dda-cmd__grp">{x.g}</div>}
                  <button
                    type="button"
                    className={`dda-cmd__it${i === safeAct ? ' is-act' : ''}`}
                    role="option"
                    aria-selected={i === safeAct}
                    onMouseMove={() => {
                      if (safeAct !== i) setAct(i);
                    }}
                    onClick={() => runItem(x)}
                  >
                    <span className="dda-ic">{x.ic}</span>
                    <span>
                      <b>{x.t}</b>
                      <small>{x.sub}</small>
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="dda-cmd__foot">
          <span className="dda-cmd__keys">
            <span className="dda-kbd">↑↓</span> move
          </span>
          <span className="dda-cmd__keys">
            <span className="dda-kbd">Enter</span> open
          </span>
          <span className="dda-cmd__try">Try &ldquo;price&rdquo;, &ldquo;seo&rdquo;, &ldquo;book&rdquo;</span>
        </div>
      </div>
    </div>
  );
}

export default function CommandSearchModal() {
  const { activeModal, closeModal, openModal, showToast, status } = useSmartTools();
  if (activeModal !== 'search') return null;
  return (
    <SearchInner
      closeModal={closeModal}
      openModal={openModal}
      showToast={showToast}
      status={status}
    />
  );
}
