'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import { openWhatsApp } from '@/utils/whatsapp';
import { WHATSAPP_PHONE, WHATSAPP_URL } from './servicesData';

export default function ServiceDetailSection({ svc, heading = "What's included" }) {
  return (
    <section className="sec service-detail" aria-labelledby={`service-detail-${svc.id}`}>
      <div className="wrap max-w-[1200px] mx-auto px-4">
        <Reveal as="h2"         id={`service-detail-${svc.id}`} className="h2 m-0 mb-6">
          {heading}
        </Reveal>

        <Reveal as="p" className="lead m-0 mb-8 text-lg leading-[1.7] text-[#44546a]" delay={0.08}>
          {svc.description}
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Reveal as="h3" className="text-[20px] font-bold text-[#0e1b2e] mb-3" delay={0.14}>
              Deliverables
            </Reveal>
            <ul className="space-y-3 text-[#44546a] leading-[1.7] list-disc pl-6">
              {svc.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <Reveal as="h3" className="text-[20px] font-bold text-[#0e1b2e] mb-3" delay={0.14}>
              Capabilities
            </Reveal>
            <ul className="space-y-3 text-[#44546a] leading-[1.7] list-disc pl-6">
              {svc.pts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="mt-4">
              <span className="eyebrow inline-block mb-3">Tech stack</span>
              <div className="svc-tools">
                {svc.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Reveal
          className="row flex flex-wrap items-center justify-center gap-4 pt-8"
          delay={0.2}
        >
          <Link
            href={`/reach-to-us?service=${svc.id}#contact`}
            className="btn btn-blue"
          >
            <span>Get a free plan</span> <span className="arr" aria-hidden="true">→</span>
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
        </Reveal>
      </div>
    </section>
  );
}
