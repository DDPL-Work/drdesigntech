'use client';

import { useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  OFFER_PLANS,
  readSessionJson,
  writeSessionJson,
} from '@/components/Offers/offersData';
import {
  CheckoutSteps,
  OrderSummary,
  NoPlanSelected,
} from '@/components/Offers/CheckoutChrome';

const emptySubscribe = () => () => {};

function CheckoutForm({ order, plan, initialDetails }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    business: '',
    email: '',
    phone: '',
    website: '',
    notes: '',
    ...initialDetails,
  });
  const [errors, setErrors] = useState({});

  const handleField = (key) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name';
    if (form.business.trim().length < 2) {
      nextErrors.business = 'Please enter your business name';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone / WhatsApp number';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    writeSessionJson('dd-bf-details', form);
    if (!readSessionJson('dd-bf-id')) {
      const prefix = plan.season === 'christmas' ? 'XM' : 'BF';
      const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
      const randStr = Math.random().toString(36).slice(2, 6).toUpperCase();
      writeSessionJson('dd-bf-id', `${prefix}-${dateStr}-${randStr}`);
    }
    router.push('/payment');
  };

  const renderInput = (key, label, type = 'text', placeholder = '', required = true, autoComplete) => (
    <label className={`co-f${errors[key] ? ' is-err' : ''}`}>
      <span>
        {label}
        {required && <em>*</em>}
      </span>
      <input
        type={type}
        value={form[key]}
        onChange={handleField(key)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
      />
      {errors[key] && <small>{errors[key]}</small>}
    </label>
  );

  return (
    <section className="sec co-wrap">
      <div className="wrap">
        <CheckoutSteps at={1} />
        <div className="co-grid">
          <motion.form
            className="co-card"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>Your details</h1>
            <p className="co-lead">
              Tell us who you are so we can set up your plan. Takes under a minute.
            </p>
            <div className="co-fields">
              {renderInput('name', 'Full name', 'text', 'Your name', true, 'name')}
              {renderInput(
                'business',
                'Business name',
                'text',
                'Your company or brand',
                true,
                'organization'
              )}
              {renderInput('email', 'Email', 'email', 'you@company.com', true, 'email')}
              {renderInput('phone', 'Phone / WhatsApp', 'tel', '+91 98xxx xxxxx', true, 'tel')}
              {renderInput('website', 'Current website (if any)', 'url', 'https://', false, 'url')}
              <label className="co-f co-f--full">
                <span>Anything we should know?</span>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={handleField('notes')}
                  placeholder="Your goals, target city, products…"
                />
              </label>
            </div>
            <button type="submit" className="btn btn-blue btn-glow co-next">
              <span>Proceed to payment</span> <span className="arr">→</span>
            </button>
            <p className="co-safe">🔒 Your details are only used to set up your plan.</p>
          </motion.form>

          <OrderSummary plan={plan} region={order.region} />
        </div>
      </div>
    </section>
  );
}

export default function CheckoutPage() {
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  if (!isClient) return null;

  const order = readSessionJson('dd-bf-order');
  const plan = order && OFFER_PLANS.find((item) => item.id === order.plan);
  if (!plan) return <NoPlanSelected />;

  const initialDetails = readSessionJson('dd-bf-details') || {};
  return <CheckoutForm order={order} plan={plan} initialDetails={initialDetails} />;
}
