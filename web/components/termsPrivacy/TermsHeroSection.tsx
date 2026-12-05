import Link from 'next/link';

export default function TermsHeroSection() {
  return (
    <section className="home-intro" aria-labelledby="terms-page-title">
      <div className="home-hero services-hero legal-hero">
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-hero-ribbon" />
        </div>
        <div className="home-hero-copy">
          <h1 id="terms-page-title">Terms &amp; Conditions</h1>
          <p className="home-hero-description">
            What to expect when you use Sunajo’s website, products, and services.
          </p>
          <div className="home-actions">
            <a href="#terms-and-conditions-details" className="site-button site-button-primary">Read the terms <span aria-hidden="true">↓</span></a>
            <Link href="/privacy" className="site-button site-button-outline">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
