'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { serviceArtwork } from './serviceArtwork';

type ServiceDetailProps = {
  id: string;
  title: string;
  artwork: keyof typeof serviceArtwork;
  description: string;
  features: { title: string; description: string }[];
};

export default function ServiceDetail({ id, title, artwork, description, features }: ServiceDetailProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section id={id} className="service-detail" aria-labelledby={id + '-title'}>
      <div className="service-detail-intro">
        <div className="home-service-art service-detail-art" aria-hidden="true">
          <motion.svg viewBox="0 0 220 144" fill="none"
            variants={{ hidden: { y: 16 }, visible: { y: 0 } }}
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible" viewport={{ once: true, amount: .35 }}>
            <circle cx="110" cy="72" r="56" className="home-service-art-halo" />
            <motion.path d={serviceArtwork[artwork]} stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
              variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
              transition={{ duration: .8, ease: 'easeOut' }} />
          </motion.svg>
        </div>
        <div>
          <h2 id={id + '-title'}>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <ul className="service-detail-features">
        {features.map((feature) => (
          <li key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
