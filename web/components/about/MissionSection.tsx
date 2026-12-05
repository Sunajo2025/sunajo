import Image from 'next/image';

export default function MissionSection() {
  return (
    <section id="AboutContentSection" className="about-mission" aria-labelledby="about-mission-title">
      <div className="about-shell">
        <h2 id="about-mission-title">Mission and vision</h2>
        <div className="about-mission-grid">
          <div className="about-mission-statement about-mission-purpose">
            <h3>Our mission</h3>
            <p>Build software people can use confidently, from intuitive interfaces to applications that grow with a business.</p>
          </div>
          <div className="about-mission-photo about-mission-design">
            <Image src="/about/mission-design.jpg" alt="Hands reviewing interface sketches around a table" fill sizes="(max-width: 832px) 50vw, 33vw" />
          </div>
          <div className="about-mission-photo about-mission-stairway">
            <Image src="/about/mission-stairway.jpg" alt="A sunlit white stairway against a cobalt wall" fill sizes="(max-width: 832px) 100vw, 33vw" />
          </div>
          <div className="about-mission-photo about-mission-collaboration">
            <Image src="/about/mission-collaboration.jpg" alt="People collaborating around a laptop and blue notebook" fill sizes="(max-width: 832px) 50vw, 33vw" />
          </div>
          <div className="about-mission-statement about-mission-vision">
            <h3>Our vision</h3>
            <p>Become a trusted technology partner for businesses worldwide by making digital tools simpler and more useful.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
