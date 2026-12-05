import Link from 'next/link';

export default function CapabilitiesHeroSection() {
  return (
    <section className="home-intro" aria-labelledby="capabilities-title">
      <div className="home-hero services-hero">
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-hero-ribbon" />
        </div>
        <div className="home-hero-copy">
          <h1 id="capabilities-title">Strategy and technology, made to work together.</h1>
          <p className="home-hero-description">
            Strategy, design, and technology for building digital products and measuring how they perform.
          </p>
          <div className="home-actions">
            <a href="#capabilities-details" className="site-button site-button-outline">Explore capabilities</a>
            <Link href="/contact#contact" className="site-button site-button-primary">Start a project</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
