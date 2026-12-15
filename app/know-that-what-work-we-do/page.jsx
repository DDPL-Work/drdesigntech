'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import PageHero from '@/components/layout/PageHero';
import ServiceCard from '@/components/Services/ServiceCard';
import { services, serviceRoutes } from '@/components/Services/servicesData';
import TopServices from '@/components/Home/TopServices';
import EngagePartners from '@/components/Home/EngagePartners';
import HowWeWork from '@/components/Home/HowWeWork';
import CallToAction from '@/components/Home/CallToAction';
import Newsletter from '@/components/Home/Newsletter';

export default function ServicesPage() {
  return (
    <>
      {/* 1. Page Hero Banner */}
      <PageHero
        crumb="Services"
        eyebrow="What we do"
        title="One partner for every layer of your"
        hl="digital growth"
        intro="Websites, mobile apps, AI chatbots, ERP, search marketing and geospatial solutions — planned as one strategy for businesses across India."
        icons={['web', 'app', 'chat', 'erp', 'seo', 'social', 'ads', 'geo']}
      >
        <Link href="/reach-to-us#contact" className="btn btn-sun">
          <span>Get a free plan</span> <span className="arr" aria-hidden="true">→</span>
        </Link>
      </PageHero>

      {/* 2. Detailed Service Rows Section */}
      <section className="sec" aria-labelledby="services-detail-heading">
        <div className="wrap max-w-[1400px] mx-auto px-4">
          <h2 id="services-detail-heading" className="sr-only">Our Core Services Breakdown</h2>

          {/* Jump Navigation Bar */}
          <motion.nav
            className="svc-jump"
            aria-label="Jump to a service"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {services.map((svc) => (
              <Link
                key={svc.id}
                href={serviceRoutes[svc.id]}
                className="svc-jump__a neu-s"
              >
                <img src={svc.icon} alt="" width="22" height="22" />
                {svc.title}
              </Link>
            ))}
          </motion.nav>

          {/* List of Detailed Service Rows */}
          <div className="svc-list">
            {services.map((svc, idx) => (
              <ServiceCard
                key={svc.id}
                svc={svc}
                idx={idx}
                isRev={idx % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. 360° Interactive Coverflow Carousel */}
      <TopServices
        eyebrow="Explore"
        title={
          <>
            Swipe through <span className="hl">our services</span>
          </>
        }
        lead={null}
        showCta={false}
      />

      {/* 4. Digital Technology Partners */}
      <div className="sec">
        <EngagePartners />
      </div>

      {/* 5. How We Work */}
      <HowWeWork />

      {/* 6. Call To Action */}
      <CallToAction />

      {/* 7. Pre-footer Newsletter */}
      <Newsletter />
    </>
  );
}
