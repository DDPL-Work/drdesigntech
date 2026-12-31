'use client';

import { useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  OFFER_PLANS,
  readSessionJson,
  writeSessionJson,
  saveOfferThanks,
} from '@/components/Offers/offersData';
import {
  CheckoutSteps,
  OrderSummary,
  NoPlanSelected,
} from '@/components/Offers/CheckoutChrome';
import { submitFormApi } from '@/utils/api';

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
    website_hp: '',
    ...initialDetails,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleField = (key) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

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

    setSubmitting(true);
    setSubmitError('');
    writeSessionJson('dd-bf-details', form);
    let orderId = readSessionJson('dd-bf-id');
    if (!orderId) {
      const prefix = plan.more ? 'PK' : plan.season === 'christmas' ? 'XM' : 'BF';
      const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
      const randStr = Math.random().toString(36).slice(2, 6).toUpperCase();
      orderId = `${prefix}-${dateStr}-${randStr}`;
      writeSessionJson('dd-bf-id', orderId);
    }

    const message = `Package enquiry ${orderId}
Plan: ${plan.title} — ${plan.price[order.region]}${plan.gst ? ` ${plan.gst}` : ''}
Name: ${form.name}
Business: ${form.business}
Email: ${form.email}
Phone: ${form.phone}${form.website ? `\nWebsite: ${form.website}` : ''}${
      form.notes ? `\nNotes: ${form.notes}` : ''
    }`;

    const apiRes = await submitFormApi({
      formType: 'package',
      orderId,
      planId: plan.id,
      planTitle: plan.title,
      price: plan.price[order.region],
      gst: plan.gst || '',
      duration: plan.dur || (plan.season === 'christmas' ? '2 months' : '1 month'),
      region: order.region === 'india' ? 'India (₹)' : 'International ($)',
      name: form.name.trim(),
      business: form.business.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      website: form.website.trim(),
      notes: form.notes.trim(),
      website_hp: form.website_hp,
      source: 'Offers checkout',
      page: window.location.href,
    });

    if (!apiRes.ok && (apiRes.status === 400 || apiRes.status === 403 || apiRes.status === 429)) {
      setSubmitting(false);
      setSubmitError(apiRes.error || 'Unable to submit right now. Please try again.');
      return;
    }

    saveOfferThanks('package', message, {
      name: form.name,
      plan: plan.title,
      phone: form.phone,
      email: form.email,
      business: form.business,
    });
    setSubmitting(false);
    router.push('/thank-you');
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
              Share your details to send your package enquiry — our team connects with you within 15
              minutes.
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
            <input
              type="text"
              name="website_hp"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="dda-hp"
              value={form.website_hp}
              onChange={handleField('website_hp')}
            />
            {submitError && (
              <p className="co-err" role="alert" style={{ color: '#d9304f', fontWeight: 700, marginBottom: 10 }}>
                {submitError}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-blue btn-glow co-next"
            >
              <span>{submitting ? 'Submitting…' : 'Submit package enquiry'}</span>{' '}
              {!submitting && <span className="arr">→</span>}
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
