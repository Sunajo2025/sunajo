'use client';

import Link from 'next/link';
import { serviceArtwork } from '@/components/services/serviceArtwork';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    title: 'Web development',
    description: 'Build a website around what your customers and team need to do.',
    outline: serviceArtwork.web,
  },
  {
    title: 'Mobile app development',
    description: 'Create an iOS or Android app that fits how people use your service.',
    outline: serviceArtwork.mobile,
  },
  {
    title: 'AI automation',
    description: 'Connect your tools and automate repetitive tasks to cut down on manual work.',
    outline: serviceArtwork.ai,
  },
  {
    title: 'Digital marketing',
    description: 'Reach more customers with campaigns, social media management, and ad creative.',
    outline: serviceArtwork.marketing,
  },
];

export default function HomeServicesSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 65%', 'end end'],
  });
  const sequence = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: .002 });
  const motionStyle = { position: 'relative' as const, '--service-scroll': sequence };

  return (
    <motion.section className="home-services" style={reducedMotion ? undefined : motionStyle} aria-labelledby="home-services-title">
      <div ref={trackRef} className="home-service-track">
        <div className="home-service-shell">
          <div className="home-section-heading">
            <h2 id="home-services-title">What we do</h2>
            <Link href="/services" className="home-text-link">View all services</Link>
          </div>
          <div className="home-service-grid">
            {services.map(({ title, description, outline }) => (
              <article className="home-service-card" key={title}>
                <div className="home-service-art">
                  <svg viewBox="0 0 220 144" fill="none" aria-hidden="true">
                    <circle cx="110" cy="72" r="56" className="home-service-art-halo" />
                    <path d={outline} pathLength="1" className="home-service-outline" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="home-service-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="home-service-route">
            <div className="home-service-wire" aria-hidden="true">
              <span className="home-service-wire-flow" />
              <span className="home-service-wire-junction" />
              <span className="home-service-wire-signal" />
            </div>
            <div className="home-service-route-content">
              <a href="#contact" className="site-button site-button-primary">Contact us</a>
              <ol aria-label="How to get started">
                <li>Send your brief</li>
                <li>Hear from our team</li>
                <li>Plan your delivery</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
