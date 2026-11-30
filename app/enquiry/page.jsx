'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ENQUIRY_SERVICES, saveOfferThanks } from '@/components/Offers/offersData';

export default function EnquiryPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: ENQUIRY_SERVICES[0],
    message: '',
  });
  const [errors, setErrors] = useState({});

  const handleField = (key) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone / WhatsApp number';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = `New enquiry from website
Name: ${form.name}
Phone: ${form.phone}${form.email ? `\nEmail: ${form.email}` : ''}
Service: ${form.service}${form.message ? `\nMessage: ${form.message}` : ''}`;

    saveOfferThanks('enquiry', message, {
      name: form.name,
      phone: form.phone,
      email: form.email,
      service: form.service,
    });
    router.push('/thank-you');
  };

  const renderInput = (key, label, type, placeholder, required, autoComplete) => (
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
        <motion.form
          className="co-card dd-one"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Send us an enquiry</h1>
          <p className="co-lead">
            Tell us what you need and we will get back to you shortly. Takes under a minute.
          </p>
          <div className="co-fields">
            {renderInput('name', 'Full name', 'text', 'Your name', true, 'name')}
            {renderInput('phone', 'Phone / WhatsApp', 'tel', '+91 98xxx xxxxx', true, 'tel')}
            {renderInput('email', 'Email', 'email', 'you@company.com', false, 'email')}
            <label className="co-f">
              <span>Service</span>
              <select value={form.service} onChange={handleField('service')}>
                {ENQUIRY_SERVICES.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>
            <label className="co-f co-f--full">
              <span>Your requirement</span>
              <textarea
                rows={4}
                value={form.message}
                onChange={handleField('message')}
                placeholder="Your business, what you need, timeline…"
              />
            </label>
          </div>
          <button type="submit" className="btn btn-blue btn-glow co-next">
            <span>Submit enquiry</span> <span className="arr">→</span>
          </button>
          <p className="co-safe">🔒 Your details are only used to reply to your enquiry.</p>
        </motion.form>
      </div>
    </section>
  );
}
