import Link from 'next/link';

export default function ServicesHeroSection() {
  return (
    <section className="home-intro" aria-labelledby="services-title">
      <div className="home-hero services-hero">
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-hero-ribbon" />
        </div>
        <div className="home-hero-copy">
          <h1 id="services-title">Digital experiences that move you forward.</h1>
          <p className="home-hero-description">
            Build the software your business needs, automate repetitive work, and reach more customers.
          </p>
          <div className="home-actions">
            <a href="#services-overview" className="site-button site-button-outline">Explore services</a>
            <Link href="/contact#contact" className="site-button site-button-primary">Start a project</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
