'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '@/components/layout/PageHero';
import Reveal from '@/components/ui/Reveal';
import Newsletter from '@/components/Home/Newsletter';
import { servicePageData, servicePageList } from './servicePageData';
import { serviceRoutes, WHATSAPP_PHONE, WHATSAPP_URL } from './servicesData';
import { openWhatsApp } from '@/utils/whatsapp';
import { openLeadModal } from '@/utils/events';
import CallToAction from '../Home/CallToAction';

const Arr = () => (
  <span className="arr" aria-hidden="true">
    →
  </span>
);

const Sym = ({ name, size = 34 }) => (
  <img
    src={`/assets/icons/${name}.svg`}
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    className="sym"
    draggable="false"
  />
);

export default function ServiceDetailPage({ id }) {
  const A = servicePageData[id];
  const [open, setOpen] = useState(0);

  if (!A) return null;

  const others = servicePageList.filter((o) => o.id !== id);
  const short = A.cardTitle.replace(' Development', '').replace(' Management', '');
  const waMessage = `Hi Dr. Design, I have an enquiry about ${A.cardTitle}.`;

  return (
    <div className="svp">
      <PageHero
        crumb={A.cardTitle}
        eyebrow={A.eyebrow}
        title={A.title}
        hl={A.hl}
        intro={A.intro}
        icons={A.icons}
      >
        <button type="button" className="btn btn-blue btn-glow" onClick={() => openLeadModal('quote')}>
          Get a free quote <Arr />
        </button>
        <a
          href={WHATSAPP_URL}
          className="btn btn-ghost-w"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => openWhatsApp(WHATSAPP_PHONE, waMessage, e)}
        >
          Ask on WhatsApp
        </a>
      </PageHero>

      {/* Intro / pain points */}
      <section className="sec">
        <div className="wrap svp-intro">
          <Reveal className="svp-intro__media neu">
            <img src={A.pageImage || A.image} alt={`${A.cardTitle} by Dr. Design`} loading="lazy" />
            <span className="svp-intro__icon">
              <img src={A.icon} alt="" />
            </span>
          </Reveal>
          <div className="svp-intro__copy">
            <Reveal as="span" className="eyebrow">
              Sound familiar?
            </Reveal>
            <Reveal as="h2" className="h2">
              “{A.quote}”
            </Reveal>
            <Reveal as="ul" className="svp-pain">
              {A.pain.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </Reveal>
            <Reveal as="p" className="lead">
              {A.description}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="sec svp-band">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div className="head center">
            <Reveal as="span" className="eyebrow center">
              What we do
            </Reveal>
            <Reveal as="h2" className="h2">
              {short} <span className="hl">services</span>
            </Reveal>
          </div>
          <div className="svp-grid">
            {A.offerings.map(([icon, label, desc], u) => (
              <Reveal key={label} className="svp-card neu lift" delay={(u % 3) * 0.08}>
                <span className="svp-card__ic neu-s">
                  <Sym name={icon} />
                </span>
                <h3>{label}</h3>
                <p>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="sec">
        <div className="wrap svp-inc">
          <div className="svp-inc__copy">
            <Reveal as="span" className="eyebrow">
              What&apos;s included
            </Reveal>
            <Reveal as="h2" className="h2">
              Everything you need, <span className="hl">handled by one team</span>
            </Reveal>
            <Reveal as="ul" className="svp-checks">
              {A.included.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </Reveal>
          </div>
          <Reveal className="svp-tools neu">
            <span className="svp-tools__k">Tools &amp; platforms we use</span>
            <div className="svp-tools__list">
              {A.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <div className="svp-tools__note">
              <b>Why Dr. Design</b>
              <span>
                6+ years in software engineering · 300+ projects · HQ in Dehradun with an office in Delhi · support Monday to Saturday, 10 AM – 6 PM IST.
              </span>
            </div>
            <button type="button" className="btn btn-blue btn-glow" onClick={() => openLeadModal('quote')}>
              Get a free quote <Arr />
            </button>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="sec svp-band">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div className="head center">
            <Reveal as="span" className="eyebrow center">
              How it works
            </Reveal>
            <Reveal as="h2" className="h2">
              Our <span className="hl">{A.process.length}-step</span> process
            </Reveal>
          </div>
          <ol className="svp-steps">
            {A.process.map(([title, desc], c) => (
              <Reveal as="li" key={title} className="svp-step neu" delay={c * 0.07}>
                <span className="svp-step__n">{String(c + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Proof / recent work */}
      {A.work.length > 0 && (
        <section className="sec">
          <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <div className="head center">
              <Reveal as="span" className="eyebrow center">
                Proof
              </Reveal>
              <Reveal as="h2" className="h2">
                Recent <span className="hl">{short.toLowerCase()} work</span>
              </Reveal>
            </div>
            <div className="svp-work">
              {A.work.map((o, l) => (
                <Reveal
                  as="a"
                  key={o.t}
                  href={o.href}
                  className={`svp-w neu lift${o.img ? '' : ' svp-w--stat'}`}
                  delay={(l % 4) * 0.07}
                >
                  {o.img ? (
                    <span className="svp-w__img">
                      <img src={o.img} alt={o.t} loading="lazy" />
                    </span>
                  ) : (
                    <span className="svp-w__stat">{o.stat}</span>
                  )}
                  <span className="svp-w__tag">{o.tag}</span>
                  <b>{o.t}</b>
                  <span className="svp-w__go">
                    {o.img ? 'View project' : 'Read case study'} <Arr />
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="sec">
        <div className="wrap split" style={{ gap: 48 }}>
          <div className="split__side" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Reveal as="span" className="eyebrow">
              FAQs
            </Reveal>
            <Reveal as="h2" className="h2">
              {short} <span className="hl">questions</span>
            </Reveal>
            <Reveal as="p" className="lead">
              Didn&apos;t find your answer? Ask us — we reply within one business day.
            </Reveal>
            <Reveal className="row" style={{ gap: 12 }}>
              <button type="button" className="btn btn-blue btn-glow" onClick={() => openLeadModal('quote')}>
                Get a free quote
              </button>
              <a
                href={WHATSAPP_URL}
                className="btn btn-neu"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => openWhatsApp(WHATSAPP_PHONE, waMessage, e)}
              >
                Ask on WhatsApp
              </a>
            </Reveal>
          </div>
          <div style={{ flex: '999 1 560px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {A.faqs.map(([q, a], c) => (
              <Reveal key={q} className={`faq neu-s${open === c ? ' on' : ''}`} delay={c * 0.05}>
                <button type="button" aria-expanded={open === c} onClick={() => setOpen(open === c ? -1 : c)}>
                  <span>{q}</span>
                  <span className="faq__pm neu-s" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === c && (
                    <motion.div
                      className="faq__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="sec svp-band">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div className="head center">
            <Reveal as="span" className="eyebrow center">
              More from Dr. Design
            </Reveal>
            <Reveal as="h2" className="h2">
              Explore our <span className="hl">other services</span>
            </Reveal>
          </div>
          <div className="svp-more">
            {others.map((o, l) => (
              <Reveal
                as="a"
                key={o.id}
                href={serviceRoutes[o.id]}
                className="svp-more__a neu-s lift"
                delay={(l % 3) * 0.06}
              >
                <img src={o.icon} alt="" width="34" height="34" />
                <span>
                  <b>{o.cardTitle}</b>
                  <small>{o.quote}</small>
                </span>
                <Arr />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
      <Newsletter />
    </div>
  );
}
