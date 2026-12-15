'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import { openWhatsApp } from '@/utils/whatsapp';
import { WHATSAPP_PHONE, WHATSAPP_URL, serviceRoutes } from './servicesData';

export default function ServiceCard({ svc, idx = 0, isRev = false }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, []);

  return (
    <motion.article
      id={svc.id}
      data-service-id={svc.id}
      className={`svc-row${isRev ? ' svc-row--rev' : ''}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        id={`services-${svc.id}`}
        className="sr-only"
        aria-hidden="true"
        style={{ scrollMarginTop: 120 }}
      />

      <motion.div
        className="svc-row__media neu relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95, x: isRev ? 24 : -24 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        {!imgLoaded && (
          <div className="svc-row__skeleton" aria-hidden="true" />
        )}

        <img
          ref={imgRef}
          src={svc.pageImage || svc.image}
          alt={`${svc.title} by Dr. Design`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`transition-opacity duration-500 ease-out relative z-[1] ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {!svc.pageImage && !svc.bakedQuote && (
          <motion.span
            className="svc-row__quote z-[2]"
            initial={{ opacity: 0, scale: 0.85, y: -6 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
          >
            “{svc.quote}”
          </motion.span>
        )}

        <motion.span
          className="svc-row__icon z-[2]"
          initial={{ scale: 0, rotate: -25 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.2 }}
        >
          <img src={svc.icon} alt="" />
        </motion.span>
      </motion.div>

      <Reveal className="svc-row__copy" delay={0.12}>
        <span className="eyebrow self-start">
          {String(idx + 1).padStart(2, '0')} · Service
        </span>
        <h2
          className="h2 m-0 font-sans font-extrabold text-[#0e1b2e] leading-tight"
          style={{ fontSize: 'clamp(26px, 3vw, 38px)' }}
        >
          {svc.title}
        </h2>
        <p className="lead m-0 text-base sm:text-[17px] leading-[1.7] text-[#44546a]">
          {svc.description}
        </p>

        <ul className="svc-pts">
          {svc.pts.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="svc-tools">
          {svc.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>

        <div className="row flex flex-wrap items-center" style={{ gap: 12 }}>
          <Link
            href={serviceRoutes[svc.id] || `/know-that-what-work-we-do/${svc.id}`}
            className="btn btn-blue"
          >
            <span>View details</span> <span className="arr" aria-hidden="true">→</span>
          </Link>
          <Link
            href={`/reach-to-us?service=${svc.id}#contact`}
            className="btn btn-neu"
          >
            Get a free plan
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) =>
              openWhatsApp(
                WHATSAPP_PHONE,
                `Hi Dr. Design, I have an enquiry about ${svc.title}.`,
                e
              )
            }
            className="btn btn-neu"
          >
            Ask on WhatsApp
          </a>
        </div>
      </Reveal>
    </motion.article>
  );
}
