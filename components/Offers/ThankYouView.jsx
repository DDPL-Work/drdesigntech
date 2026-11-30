'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { WHATSAPP_BASE } from '@/components/Offers/offersData';

const subscribeThankYou = (callback) => {
  window.addEventListener('dd-enquiry-change', callback);
  window.addEventListener('dd-thanks-change', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('dd-enquiry-change', callback);
    window.removeEventListener('dd-thanks-change', callback);
    window.removeEventListener('storage', callback);
  };
};

const getEnquirySnapshot = () => {
  try {
    return sessionStorage.getItem('dd-enquiry') || '';
  } catch {
    return '';
  }
};

const getThanksSnapshot = () => {
  try {
    return sessionStorage.getItem('dd-thanks') || '';
  } catch {
    return '';
  }
};

function parseJsonSafe(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Shared confirmation view matching the dd-one / co-done card design.
 */
export default function ThankYouView({ prefer = 'enquiry' }) {
  const rawEnquiry = useSyncExternalStore(subscribeThankYou, getEnquirySnapshot, () => '');
  const rawThanks = useSyncExternalStore(subscribeThankYou, getThanksSnapshot, () => '');

  const enquiry = parseJsonSafe(rawEnquiry);
  const thanks = parseJsonSafe(rawThanks);
  const active = prefer === 'thanks' ? thanks || enquiry || {} : enquiry || thanks || {};

  const isPackage = active.kind === 'package';
  const firstName = String(active.name || '').trim().split(/\s+/)[0];

  const fallbackWaText = `Hi Dr. Design, I just submitted an enquiry${
    active.service ? ` for ${active.service}` : ''
  }${active.name ? ` (Name: ${active.name})` : ''}.`;
  const waHref = active.wa || `${WHATSAPP_BASE}?text=${encodeURIComponent(fallbackWaText)}`;

  return (
    <section className="sec co-wrap">
      <div className="wrap">
        <motion.div
          className="co-card dd-one"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="co-done">
            <motion.span
              className="co-done__tick"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            >
              ✓
            </motion.span>
            {isPackage ? (
              <h1>Thank you{firstName ? `, ${firstName}` : ''}!</h1>
            ) : (
              <h1>Thank you for your enquiry!</h1>
            )}
            {isPackage ? (
              <p>
                Your package enquiry{active.plan ? ' for ' : ''}
                {active.plan && <b>{active.plan}</b>} has been received. Our team will connect
                with you within <b>15 minutes</b>.
              </p>
            ) : (
              <p>We have received your details and will get back to you shortly.</p>
            )}
            {isPackage && (
              <p className="dd-note">
                Working hours: Mon–Sat, 10 AM – 6 PM IST. Enquiries sent outside these hours are
                answered first thing the next working day.
              </p>
            )}
            <div className="co-done__btns">
              <Link href="/" className="btn btn-blue btn-glow">
                <span>Back to home</span> <span className="arr">→</span>
              </Link>
              <a
                className="btn btn-neu"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
  </section>
  );
}
