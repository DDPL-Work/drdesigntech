'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function SantaWatching() {
  const santaRef = useRef(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  const [bubbleOpen, setBubbleOpen] = useState(false);

  useEffect(() => {
    const checkDismissed = requestAnimationFrame(() => {
      try {
        if (window.sessionStorage.getItem('dd-santa-off')) {
          setVisible(false);
        }
      } catch {}
    });

    const bubbleTimer = setTimeout(() => setBubbleOpen(true), 2500);

    const handlePointerMove = (e) => {
      const rect = santaRef.current?.getBoundingClientRect();
      if (!rect) return;
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height * 0.45);
      const dist = Math.max(1, Math.hypot(dx, dy));
      setPupil({ x: (dx / dist) * 2.6, y: (dy / dist) * 2.2 });
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => {
      cancelAnimationFrame(checkDismissed);
      clearTimeout(bubbleTimer);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  if (!visible) return null;

  const hideSanta = (e) => {
    e.stopPropagation();
    setVisible(false);
    try {
      window.sessionStorage.setItem('dd-santa-off', '1');
    } catch {}
  };

  const scrollToCombo = () => {
    document.querySelector('.xm')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <motion.div
      className="sw"
      initial={{ y: 140 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 120, damping: 12 }}
    >
      {bubbleOpen && (
        <motion.button
          type="button"
          className="sw__bubble"
          onClick={scrollToCombo}
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
        >
          <b>🎅 Santa is watching!</b>
          <span>Grab your festive offer before Christmas →</span>
          <i
            role="button"
            tabIndex={0}
            aria-label="Hide Santa"
            onClick={hideSanta}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') hideSanta(e);
            }}
          >
            ×
          </i>
        </motion.button>
      )}

      <button
        type="button"
        className="sw__santa"
        onClick={() => (bubbleOpen ? scrollToCombo() : setBubbleOpen(true))}
        aria-label="Santa is watching — see the Christmas offer"
        ref={santaRef}
      >
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M22 58 Q26 10 70 12 Q100 16 108 46 Q94 32 80 36 Q90 46 96 58 Z" fill="#d62f3a" />
          <circle cx="110" cy="48" r="9" fill="#fff" />
          <rect x="16" y="52" width="88" height="16" rx="8" fill="#fff" />
          <ellipse cx="60" cy="82" rx="34" ry="24" fill="#ffd9c0" />
          <path d="M20 84 Q22 124 60 124 Q98 124 100 84 Q90 102 76 98 Q60 106 44 98 Q30 102 20 84 Z" fill="#fff" />
          <ellipse cx="60" cy="96" rx="12" ry="5" fill="#fff" stroke="#e7e7e7" />
          <circle cx="60" cy="88" r="6" fill="#f2a08a" />
          <g className="sw__eyes">
            <ellipse cx="47" cy="77" rx="7" ry="8" fill="#fff" />
            <ellipse cx="73" cy="77" rx="7" ry="8" fill="#fff" />
            <circle cx={47 + pupil.x} cy={78 + pupil.y} r="3.6" fill="#1d2434" />
            <circle cx={73 + pupil.x} cy={78 + pupil.y} r="3.6" fill="#1d2434" />
          </g>
          <path d="M38 68 Q47 63 54 68 M66 68 Q73 63 82 68" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </button>
    </motion.div>
  );
}
