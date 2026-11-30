'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import SnowCanvas from '@/components/Offers/SnowCanvas';

const OFFER_MESSAGES = [
  <span key="bf">
    🔥 <b>Black Friday Sale</b> — SEO + Website for 1 month at <b>₹9,999 / $99</b>
  </span>,
  <span key="smm">
    📣 Social Media + Ads for 1 month — just <b>₹6,599 / $69</b>
  </span>,
  <span key="xmas">
    🎄 <b>Christmas combo</b> — Website + SEO + Social Media, 2 months at <b>₹15,999 / $199</b>
  </span>,
];

const HIDE_ON_ROUTES = ['/offers', '/checkout', '/payment', '/enquiry', '/thank-you', '/thank-you'];

const subscribeBarDismiss = (callback) => {
  window.addEventListener('dd-offer-bar-change', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('dd-offer-bar-change', callback);
    window.removeEventListener('storage', callback);
  };
};

const getBarDismissed = () => {
  try {
    return sessionStorage.getItem('dd-offer-bar') === 'x';
  } catch {
    return false;
  }
};

export default function OfferBar() {
  const pathname = usePathname() || '/';
  const [msgIndex, setMsgIndex] = useState(0);
  const dismissed = useSyncExternalStore(subscribeBarDismiss, getBarDismissed, () => false);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % OFFER_MESSAGES.length);
    }, 3800);

    return () => clearInterval(timer);
  }, []);

  const isOfferFlow = HIDE_ON_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (dismissed || isOfferFlow) return null;

  const handleDismiss = () => {
    try {
      sessionStorage.setItem('dd-offer-bar', 'x');
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event('dd-offer-bar-change'));
  };

  return (
    <div className="obar" role="region" aria-label="Current offers">
      <SnowCanvas count={40} gold />
      <div className="obar__in">
        <span className="obar__tag">Limited time</span>
        <div className="obar__msg">
          <AnimatePresence mode="wait">
            <motion.span
              key={msgIndex}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              {OFFER_MESSAGES[msgIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
        <Link href="/offers" className="obar__go">
          View offers →
        </Link>
      </div>
      <button
        type="button"
        className="obar__x"
        aria-label="Hide offer bar"
        onClick={handleDismiss}
      >
        ×
      </button>
    </div>
  );
}
