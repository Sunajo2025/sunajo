import Link from 'next/link';

export default function PrivacyHeroSection() {
  return (
    <section className="home-intro" aria-labelledby="privacy-page-title">
      <div className="home-hero services-hero legal-hero">
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-hero-ribbon" />
        </div>
        <div className="home-hero-copy">
          <h1 id="privacy-page-title">Privacy Policy</h1>
          <p className="home-hero-description">
            How Sunajo collects and uses your information, and the choices you have about your data.
          </p>
          <div className="home-actions">
            <a href="#privacy-policy-details" className="site-button site-button-primary">Read the policy <span aria-hidden="true">↓</span></a>
            <Link href="/terms" className="site-button site-button-outline">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
