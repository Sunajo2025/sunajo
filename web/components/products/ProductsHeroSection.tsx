import Link from 'next/link';

export default function ProductsHeroSection() {
  return (
    <section className="home-intro" aria-labelledby="products-title">
      <div className="home-hero services-hero">
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-hero-ribbon" />
        </div>
        <div className="home-hero-copy">
          <h1 id="products-title">Purposeful products for everyday progress.</h1>
          <p className="home-hero-description">
            Bring people together with Epic Aura, and connect communities with support through Karam.
          </p>
          <div className="home-actions">
            <a href="#products-details" className="site-button site-button-outline">Explore products</a>
            <Link href="/contact#contact" className="site-button site-button-primary">Contact us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
