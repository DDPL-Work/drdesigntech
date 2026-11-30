'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  OFFER_PLANS,
  PAYMENT_LINKS,
  WHATSAPP_BASE,
  CONTACT_EMAIL,
  readSessionJson,
} from '@/components/Offers/offersData';
import {
  CheckoutSteps,
  OrderSummary,
  NoPlanSelected,
} from '@/components/Offers/CheckoutChrome';

const emptySubscribe = () => () => {};

function PaymentContent({ order, plan, details, orderId }) {
  const router = useRouter();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (plan && !details) {
      router.replace('/checkout');
    }
  }, [plan, details, router]);

  if (!details) return null;

  const region = order.region;
  const amount = plan.price[region];
  const payUrl = PAYMENT_LINKS[plan.id]?.[region] || '';
  const durationLabel = plan.dur || (plan.season === 'christmas' ? '2 months' : '1 month');
  const seasonLabel = plan.more
    ? 'Package'
    : plan.season === 'christmas'
      ? 'Christmas'
      : 'Black Friday';

  const summaryBody = `${seasonLabel} order ${orderId}
Plan: ${plan.title} (${durationLabel}) — ${amount}
Name: ${details.name}
Business: ${details.business}
Email: ${details.email}
Phone: ${details.phone}${details.website ? `\nWebsite: ${details.website}` : ''}${
    details.notes ? `\nNotes: ${details.notes}` : ''
  }`;

  const makeWhatsAppHref = (extra) =>
    `${WHATSAPP_BASE}?text=${encodeURIComponent(`${summaryBody}${extra ? `\n\n${extra}` : ''}`)}`;

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `${seasonLabel} order ${orderId} — ${plan.title}`
  )}&body=${encodeURIComponent(summaryBody)}`;

  const markDone = () => {
    setTimeout(() => setDone(true), 800);
  };

  return (
    <section className="sec co-wrap">
      <div className="wrap">
        <CheckoutSteps at={done ? 3 : 2} />
        <div className="co-grid">
          <motion.div
            className="co-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {done ? (
              <div className="co-done">
                <motion.span
                  className="co-done__tick"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                >
                  ✓
                </motion.span>
                <h1>Thank you, {details.name.split(' ')[0]}!</h1>
                <p>
                  Your {seasonLabel} order <b>{orderId}</b> for <b>{plan.title}</b> is in. Once
                  payment is confirmed, our team will contact you on <b>{details.phone}</b> to
                  schedule your kickoff call — Mon–Sat, 10 AM – 6 PM IST.
                </p>
                <div className="co-done__btns">
                  <a
                    className="btn btn-blue btn-glow"
                    href={makeWhatsAppHref('I have completed the payment — sharing the screenshot.')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Send payment screenshot</span> <span className="arr">→</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-neu"
                    onClick={() => setDone(false)}
                  >
                    Back to payment options
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h1>Payment</h1>
                <p className="co-lead">
                  Order <b>{orderId}</b> for <b>{details.business}</b>. Choose how you’d like to
                  pay {amount}.
                </p>
                <div className="co-pay">
                  {payUrl && (
                    <a
                      className="co-opt is-main"
                      href={payUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={markDone}
                    >
                      <span className="co-opt__ic">💳</span>
                      <span>
                        <b>Pay {amount} online</b>
                        <small>
                          {region === 'india'
                            ? 'UPI, cards, net banking & wallets'
                            : 'Cards & PayPal'}{' '}
                          · secure checkout
                        </small>
                      </span>
                      <i>→</i>
                    </a>
                  )}
                  <a
                    className={`co-opt${!payUrl ? ' is-main' : ''}`}
                    href={makeWhatsAppHref('Please send me the payment link / details.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={markDone}
                  >
                    <span className="co-opt__ic co-opt__ic--wa">✆</span>
                    <span>
                      <b>{payUrl ? 'Pay by bank transfer' : 'Confirm order & get payment link'}</b>
                      <small>
                        Your order is sent to us on WhatsApp — we reply with{' '}
                        {region === 'india' ? 'UPI / bank details' : 'a secure payment link'} within
                        working hours
                      </small>
                    </span>
                    <i>→</i>
                  </a>
                  <a
                    className="co-opt co-opt--mini"
                    href={mailtoHref}
                    onClick={markDone}
                  >
                    <span>✉️ Prefer email? Send this order to {CONTACT_EMAIL}</span>
                  </a>
                </div>

                <div className="co-review">
                  <b>Your details</b>
                  <div>
                    <span>Name</span>
                    {details.name}
                  </div>
                  <div>
                    <span>Business</span>
                    {details.business}
                  </div>
                  <div>
                    <span>Email</span>
                    {details.email}
                  </div>
                  <div>
                    <span>Phone</span>
                    {details.phone}
                  </div>
                  <Link href="/checkout">Edit details</Link>
                </div>

                <p className="co-safe">
                  🔒 We never ask for card details on this site — payments go through a secure
                  gateway, UPI or bank transfer. GST invoice provided.
                </p>
              </>
            )}
          </motion.div>

          <OrderSummary plan={plan} region={region} />
        </div>
      </div>
    </section>
  );
}

export default function PaymentPage() {
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  if (!isClient) return null;

  const order = readSessionJson('dd-bf-order');
  const plan = order && OFFER_PLANS.find((item) => item.id === order.plan);
  if (!plan) return <NoPlanSelected />;

  const details = readSessionJson('dd-bf-details');
  const orderId = readSessionJson('dd-bf-id') || '';

  return <PaymentContent order={order} plan={plan} details={details} orderId={orderId} />;
}
