'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import Newsletter from '@/components/Home/Newsletter';
import SnowCanvas from '@/components/Offers/SnowCanvas';
import SantaWatching from '@/components/Offers/SantaWatching';
import {
  OFFER_PLANS,
  XMAS_PLAN,
  WHATSAPP_BASE,
  writeSessionJson,
} from '@/components/Offers/offersData';
import { openLeadModal } from '@/utils/events';

export default function OffersPage() {
  const router = useRouter();
  const [region, setRegion] = useState('india');

  const claimOffer = (plan) => {
    writeSessionJson('dd-bf-order', {
      plan: plan.id,
      region: plan.more ? 'india' : region,
    });
    router.push('/checkout');
  };

  return (
    <>
      <section className="bf-hero">
        <div className="bf-hero__glow" aria-hidden="true" />
        <SnowCanvas count={150} gold />
        <div className="bf-snowcap" aria-hidden="true" />
        <div className="wrap bf-hero__in">
          <motion.span
            className="bf-badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            🔥 Limited-time offer
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            <span className="bf-black">BLACK</span>{' '}
            <span className="bf-friday">FRIDAY</span>{' '}
            <span className="bf-sale">SALE</span>
          </motion.h1>
          <motion.div
            className="bf-xmas"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 200, damping: 14 }}
          >
            <span aria-hidden="true">🎄</span> &amp; <b>Christmas Offer</b>{' '}
            <span aria-hidden="true">❄️</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            Website, SEO, social media and ads — real growth work at our lowest prices of the year.
          </motion.p>
          <motion.div
            className="bf-hero__chips"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <span>
              From <b>$69</b> worldwide
            </span>
            <span>
              From <b>₹6,599</b> in India
            </span>
            <span>🎄 Christmas combo inside</span>
          </motion.div>
        </div>
      </section>

      <SantaWatching />

      <section className="sec bf-plans">
        <div className="wrap">
          <div className="head center">
            <Reveal as="span" className="eyebrow center">
              Black Friday offers
            </Reveal>
            <Reveal as="h2" className="h2">
              Pick your <span className="hl">growth plan</span>
            </Reveal>
            <Reveal
              className="bf-toggle"
              role="tablist"
              aria-label="Choose your region"
            >
              {[
                ['india', '🇮🇳 India (₹)'],
                ['intl', '🌍 International ($)'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={region === key}
                  className={region === key ? 'on' : ''}
                  onClick={() => setRegion(key)}
                >
                  {region === key && (
                    <motion.span layoutId="bfpill" className="bf-toggle__pill" />
                  )}
                  <span>{label}</span>
                </button>
              ))}
            </Reveal>
          </div>

          <div className="bf-grid">
            {OFFER_PLANS.filter((plan) => !plan.season && !plan.more).map((plan, idx) => (
              <Reveal
                key={plan.id}
                className={`bf-card${idx === 0 ? ' is-feat' : ''}`}
                delay={idx * 0.1}
              >
                <span className="bf-card__tag">{plan.tag}</span>
                <span className="bf-card__ic" aria-hidden="true">
                  {plan.icon}
                </span>
                <h3>{plan.title}</h3>
                <p className="bf-card__sub">{plan.sub}</p>
                <div className="bf-price">
                  <AnimatePresence mode="wait">
                    <motion.b
                      key={region}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.25 }}
                    >
                      {plan.price[region]}
                    </motion.b>
                  </AnimatePresence>
                  <span>/ 1 month</span>
                </div>
                <ul>
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn-blue btn-glow bf-card__cta"
                  onClick={() => claimOffer(plan)}
                >
                  <span>Claim this offer</span> <span className="arr">→</span>
                </button>
                <button
                  type="button"
                  className="bf-card__ask"
                  onClick={() => openLeadModal('quote')}
                >
                  Ask a question first
                </button>
              </Reveal>
            ))}
          </div>

          {XMAS_PLAN && (
            <Reveal className="xm">
              <SnowCanvas count={70} />
              <div className="xm__copy">
                <span className="xm__badge">🎄 Christmas offer</span>
                <h2>
                  The <span>Christmas growth combo</span>
                </h2>
                <p>
                  Website design, SEO and social media management together for 2 months — one
                  team, one plan, one festive price.
                </p>
                <div className="xm__price">
                  <AnimatePresence mode="wait">
                    <motion.b
                      key={region}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.25 }}
                    >
                      {XMAS_PLAN.price[region]}
                    </motion.b>
                  </AnimatePresence>
                  <span>/ 2 months</span>
                </div>
                <div className="xm__btns">
                  <button
                    type="button"
                    className="btn btn-blue btn-glow xm__cta"
                    onClick={() => claimOffer(XMAS_PLAN)}
                  >
                    <span>Claim Christmas offer</span> <span className="arr">→</span>
                  </button>
                  <button
                    type="button"
                    className="xm__ask"
                    onClick={() => openLeadModal('quote')}
                  >
                    Ask a question first
                  </button>
                </div>
              </div>
              <ul className="xm__list">
                {XMAS_PLAN.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          )}

          <div className="mo" id="offers-more">
            <div className="head center">
              <Reveal as="span" className="eyebrow center">
                More offers
              </Reveal>
              <Reveal as="h2" className="h2">
                Websites, ads &amp; <span className="hl">social media packages</span>
              </Reveal>
              <Reveal as="p" className="mo__lead">
                Fixed India pricing in ₹. Claim an offer, share your details and our team
                connects with you within 15 minutes.
              </Reveal>
            </div>

            <div className="mo-grid">
              {OFFER_PLANS.filter((plan) => plan.more).map((plan, idx) => (
                <Reveal key={plan.id} className="bf-card mo-card" delay={idx * 0.08}>
                  <span className="bf-card__tag">{plan.tag}</span>
                  <span className="bf-card__ic" aria-hidden="true">
                    {plan.icon}
                  </span>
                  <h3>{plan.title}</h3>
                  <p className="bf-card__sub">{plan.sub}</p>
                  <div className="bf-price mo-price">
                    <b>{plan.price.india}</b>
                    <span>{plan.gst}</span>
                  </div>
                  <ul>
                    {plan.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="btn btn-blue btn-glow bf-card__cta"
                    onClick={() => claimOffer(plan)}
                  >
                    <span>Claim this offer</span> <span className="arr">→</span>
                  </button>
                  <button
                    type="button"
                    className="bf-card__ask"
                    onClick={() => openLeadModal('quote')}
                  >
                    Ask a question first
                  </button>
                </Reveal>
              ))}
            </div>

            <Reveal as="p" className="mo__enq">
              Need something different? <Link href="/enquiry">Send us an enquiry →</Link>
            </Reveal>
          </div>

          <Reveal className="bf-notes">
            <p>
              ✓ India pricing applies to businesses based in India; international pricing applies
              everywhere else.
            </p>
            <p>
              ✓ Ad budget is paid directly to Meta / Google and is not included in the plan price.
            </p>
            <p>
              ✓ Exact scope, pages and deliverables are confirmed in a short call before we start.
            </p>
          </Reveal>

          <Reveal className="bf-cta">
            <div>
              <b>Not sure which plan fits?</b>
              <span>
                Tell us about your business and we’ll recommend the right one — free.
              </span>
            </div>
            <a
              href={`${WHATSAPP_BASE}?text=${encodeURIComponent(
                "Hi Dr. Design, I'd like help choosing a Black Friday plan."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-blue btn-glow"
            >
              <span>Chat on WhatsApp</span> <span className="arr">→</span>
            </a>
          </Reveal>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
