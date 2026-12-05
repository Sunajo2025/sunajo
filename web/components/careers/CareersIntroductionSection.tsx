import Link from 'next/link';

export default function CareersIntroductionSection() {
  return (
    <div className="careers-culture-intro">
      <h2 id="careers-culture-title">Life at Sunajo</h2>
      <p>We share ideas early, tackle challenges together, and learn from the work we ship.</p>
      <Link href="/about" className="home-text-link">Meet the team</Link>
    </div>
  );
}
