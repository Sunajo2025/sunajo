export default function AboutHeroSection() {
  return (
    <section className="home-intro" aria-labelledby="about-title">
      <div className="home-hero services-hero">
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-hero-ribbon" />
        </div>
        <div className="home-hero-copy">
          <h1 id="about-title">Good work starts with people.</h1>
          <p className="home-hero-description">We build software, automate workflows, and help businesses reach more customers.</p>
          <div className="home-actions">
            <a href="#about-team" className="site-button site-button-primary">Meet the team</a>
          </div>
        </div>
      </div>
    </section>
  );
}
