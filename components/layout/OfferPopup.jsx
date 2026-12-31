'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import SnowCanvas from '@/components/Offers/SnowCanvas';
import { submitFormApi } from '@/utils/api';

const HIDE_ON_ROUTES = ['/offers', '/checkout', '/payment', '/enquiry', '/thank-you'];

export default function OfferPopup() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [notified, setNotified] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isOfferFlow = HIDE_ON_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  useEffect(() => {
    if (isOfferFlow) return;
    try {
      if (sessionStorage.getItem('dd-offer-pop')) return;
    } catch {
      return;
    }

    const timer = setTimeout(() => {
      if (document.querySelector('.lp[role="dialog"]')) return;
      if (
        HIDE_ON_ROUTES.some(
          (route) =>
            window.location.pathname === route ||
            window.location.pathname.startsWith(`${route}/`)
        )
      ) {
        return;
      }
      try {
        sessionStorage.setItem('dd-offer-pop', '1');
        sessionStorage.setItem('dd-lead-seen', '1');
      } catch {
        // Ignore storage errors
      }
      setOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [isOfferFlow]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const formData = new FormData(e.currentTarget);
    const websiteHp = String(formData.get('website_hp') || '').trim();
    const email = String(formData.get('email') || '').trim();

    setError('');
    setSubmitting(true);
    const result = await submitFormApi({
      formType: 'newsletter',
      email,
      website_hp: websiteHp,
      source: 'Offer alerts popup',
      page: window.location.href,
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || 'Unable to subscribe right now.');
      return;
    }

    setNotified(true);
  };

  const goOffers = () => {
    setOpen(false);
    router.push('/offers');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="opop"
          role="dialog"
          aria-modal="true"
          aria-label="Black Friday and Christmas offers"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="opop__box"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, scale: 0.9, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22 }}
          >
            <SnowCanvas count={60} gold />
            <button
              type="button"
              className="opop__x"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
            <div className="opop__head">
              <span className="opop__badge">🔥 Black Friday &amp; 🎄 Christmas</span>
              <h2>
                Our biggest offers <span>of the year</span>
              </h2>
            </div>

            <div className="opop__deals">
              <button type="button" onClick={goOffers}>
                <b>SEO + Website</b>
                <small>1 month</small>
                <em>₹9,999 · $99</em>
              </button>
              <button type="button" onClick={goOffers}>
                <b>Social Media + Ads</b>
                <small>1 month</small>
                <em>₹6,599 · $69</em>
              </button>
              <button type="button" onClick={goOffers} className="is-xmas">
                <b>Website + SEO + SMM</b>
                <small>2 months · Christmas</small>
                <em>₹15,999 · $199</em>
              </button>
            </div>

            <button
              type="button"
              className="btn btn-blue btn-glow opop__cta"
              onClick={goOffers}
            >
              <span>Grab an offer</span> <span className="arr">→</span>
            </button>

            <div className="opop__nl">
              {notified ? (
                <p className="opop__ok">
                  ✓ Subscribed! Check your inbox for our welcome email &amp; offer alerts.
                </p>
              ) : (
                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="website_hp"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="dda-hp"
                  />
                  <label htmlFor="opop-email">
                    🔔 Get offer alerts &amp; our monthly newsletter
                  </label>
                  <div>
                    <input
                      id="opop-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Enter your email"
                      autoComplete="email"
                    />
                    <button type="submit" disabled={submitting}>
                      {submitting ? 'Saving…' : 'Notify me'}
                    </button>
                  </div>
                  {error && (
                    <small style={{ display: 'block', color: '#ffd2d2', marginTop: 6 }}>
                      {error}
                    </small>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
