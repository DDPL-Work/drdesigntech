'use client';

import Link from 'next/link';
import { LEGAL_UPDATED } from './legalData';

export default function LegalPageView({ page }) {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(`lg-${id}`);
    if (target) {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 110,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <section className="ph-hero dda-lg-hero">
        <div className="wrap max-w-[1400px] mx-auto px-4">
          <div className="ph-hero__panel">
            <div className="ph-hero__mesh" aria-hidden="true" />
            <div className="ph-hero__grid" aria-hidden="true" />
            <div className="ph-hero__copy">
              <nav className="ph-crumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{page.crumb}</span>
              </nav>

              <span className="ph-eyebrow">
                {page.eyebrow} · Last updated {LEGAL_UPDATED}
              </span>

              <h1>
                {page.titleStart} <span className="ph-hl">{page.titleHl}</span>
              </h1>

              <p>{page.lead}</p>

              <div className="row flex flex-wrap items-center" style={{ gap: 12 }}>
                <Link href={page.other.href} className="btn btn-neu">
                  {page.other.crumb}{' '}
                  <span className="arr" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap dda-lg">
          <aside className="dda-lg-toc neu">
            <b>On this page</b>
            <ol>
              {page.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#lg-${sec.id}`} onClick={(e) => scrollToSection(e, sec.id)}>
                    {sec.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <article className="dda-lg-body">
            {page.sections.map((sec, idx) => (
              <section key={sec.id} className="dda-lg-sec neu-s" id={`lg-${sec.id}`}>
                <h2>
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  {sec.title}
                </h2>
                {sec.content}
              </section>
            ))}

            <p className="dda-lg-foot">
              This page is general information about how we work and is not legal advice.{' '}
              {page.footerCrossText}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
