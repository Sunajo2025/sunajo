export default function CareersHeroSection() {
  return (
    <section className="home-intro" aria-labelledby="careers-title">
      <div className="home-hero careers-hero">
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-hero-ribbon" />
        </div>
        <div className="home-hero-copy">
          <h1 id="careers-title">Do your best work.<br />Build what’s next.</h1>
          <p className="home-hero-description">
            Work alongside designers, developers, and marketers building software and campaigns for real businesses.
          </p>
          <div className="home-actions">
            <a href="#careers-roles" className="site-button site-button-primary">View opportunities</a>
            <a href="#CareersContentSection" className="site-button site-button-outline">Life at Sunajo</a>
          </div>
        </div>
      </div>
    </section>
  );
}
