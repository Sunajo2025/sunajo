'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

const tagline = ['Build.', 'Automate.', 'Grow.'];

const overview = [
  { title: '6 services', detail: 'Development and marketing', href: '/services' },
  { title: '2 products', detail: 'Built by Sunajo', href: '/products' },
  { title: 'Web & mobile', detail: 'Custom sites and apps', href: '/services' },
  { title: 'AI automation', detail: 'Tools that work together', href: '/services#service-details' },
  { title: 'Digital marketing', detail: 'Campaigns, social, and ads', href: '/services' },
];

export default function HomeHeroSection({ holidayFontClassName }: { holidayFontClassName: string }) {
  const introRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const frame = frameRef.current;
    if (!intro || !frame) return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 32rem) and (width > 48rem)');
    let pendingFrame = 0;

    const update = () => {
      pendingFrame = 0;
      intro.dataset.scrolled = String(window.scrollY > 8);
      const stickyTop = parseFloat(getComputedStyle(frame).top) || 0;
      const { height, top } = intro.getBoundingClientRect();
      const travel = height - frame.getBoundingClientRect().height;
      const progress = motion.matches && travel > 0
        ? Math.min(1, Math.max(0, (stickyTop - top) / travel))
        : 0;
      const stage = Math.min(tagline.length - 1, Math.floor(progress * tagline.length));
      intro.dataset.stage = String(stage);
      intro.style.setProperty('--hero-art-offset', String(progress * 7) + '%');
    };

    const schedule = () => {
      if (!pendingFrame) pendingFrame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    return () => {
      window.cancelAnimationFrame(pendingFrame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, []);
  return (
    <section ref={introRef} className={`home-intro home-intro--landing ${holidayFontClassName}`} aria-labelledby="home-title" data-stage="0">
      <div ref={frameRef} className="home-intro-frame">
        <div className="home-hero">
          <div className="home-hero-art" aria-hidden="true">
            <div className="home-hero-ribbon" />
          </div>
          <div className="home-holiday-ornaments" aria-hidden="true"><span /><span /></div>
          <div className="home-hero-top">
            <div className="home-hero-copy">
              <h1 id="home-title">
                <span className="sr-only">Build, automate, and grow.</span>
                <span className="home-tagline-static" aria-hidden="true">Build, automate,<br />{' '}and grow.</span>
                <span className="home-tagline-steps" aria-hidden="true">
                  {tagline.map((phrase, index) => <span key={phrase} data-phrase={index}>{phrase}</span>)}
                </span>
              </h1>
              <p className="home-hero-description">
                Sunajo plans and builds websites and apps, automates repetitive work, and helps businesses reach more customers.
              </p>
            </div>
            <p className="home-holiday-greeting">
              <span className="home-holiday-christmas">Merry Christmas</span>
              <span className="home-holiday-script">Welcome,</span>{' '}
              <strong>2027</strong>
            </p>
          </div>
          <div className="home-hero-bottom">
            <div className="home-actions">
              <Link href="/services" className="site-button site-button-outline">Explore services</Link>
              <a href="#contact" className="site-button site-button-primary">Start a project</a>
            </div>
            <Link href="/products" className="home-hero-products">
              <span>Built by Sunajo</span>
              Epic Aura &amp; Karam
            </Link>
          </div>
        </div>
        <nav className="home-overview" aria-label="Sunajo at a glance">
          {overview.map(({ title, detail, href }) => (
            <Link href={href} key={title}>
              <strong>{title}</strong>
              <span>{detail}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
