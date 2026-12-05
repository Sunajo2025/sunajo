import Link from 'next/link';

export default function ContactHeroSection() {
  return (
    <section className="home-intro" aria-labelledby="contact-page-title">
      <div className="home-hero services-hero">
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-hero-ribbon" />
        </div>
        <div className="home-hero-copy">
          <h1 id="contact-page-title">Let’s make your next idea real.</h1>
          <p className="home-hero-description">Tell us what you want to build, automate, or improve.</p>
          <div className="home-actions">
            <a href="#contact" className="site-button site-button-primary">Start an inquiry</a>
            <Link href="/calendly" className="site-button site-button-outline">Book a call</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
