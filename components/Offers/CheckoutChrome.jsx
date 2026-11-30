'use client';

import Link from 'next/link';

export function CheckoutSteps({ at }) {
  return (
    <ol className="co-steps" aria-label="Checkout steps">
      {['Choose plan', 'Your details', 'Confirmation'].map((label, idx) => (
        <li key={label} className={idx < at ? 'done' : idx === at ? 'on' : ''}>
          <span>{idx < at ? '✓' : idx + 1}</span>
          {label}
        </li>
      ))}
    </ol>
  );
}

export function OrderSummary({ plan, region, children }) {
  return (
    <aside className="co-sum">
      <span className="co-sum__k">
        {plan.more
          ? 'Package enquiry'
          : plan.season === 'christmas'
            ? '🎄 Christmas order'
            : 'Black Friday order'}
      </span>
      <div className="co-sum__plan">
        <span aria-hidden="true">{plan.icon}</span>
        <div>
          <b>{plan.title}</b>
          <small>{plan.sub}</small>
        </div>
      </div>
      <ul>
        {plan.items.slice(0, 4).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="co-sum__row">
        <span>Region</span>
        <b>{region === 'india' ? 'India (₹)' : 'International ($)'}</b>
      </div>
      <div className="co-sum__row">
        <span>Duration</span>
        <b>{plan.dur || (plan.season === 'christmas' ? '2 months' : '1 month')}</b>
      </div>
      <div className="co-sum__total">
        <span>Total</span>
        <b>
          {plan.price[region]}
          {plan.gst && <small className="co-sum__gst">{plan.gst}</small>}
        </b>
      </div>
      {children}
      <Link href="/offers" className="co-sum__change">
        ← Change plan
      </Link>
    </aside>
  );
}

export function NoPlanSelected() {
  return (
    <section className="sec co-wrap">
      <div className="wrap co-empty">
        <h1>No plan selected</h1>
        <p>Choose an offer first.</p>
        <Link href="/offers" className="btn btn-blue btn-glow">
          <span>See offers</span> <span className="arr">→</span>
        </Link>
      </div>
    </section>
  );
}
