import { serviceArtwork } from '@/components/services/serviceArtwork';

const capabilities = [
  {
    title: 'Strategic thinking',
    description: 'We learn what your business needs, then turn those goals into a plan for what to build, who it should serve, and how to measure progress.',
    outline: 'M57 103V65l28-23 25 17 30-30 23 16v58z M57 103h106m-78 0V76m25 27V69m30 34V52 M52 64l5 1m103-36h14v14',
  },
  {
    title: 'Creative design and development',
    description: 'Designers and developers work together on responsive websites and applications that are easy to use and built to perform.',
    outline: serviceArtwork.web,
  },
  {
    title: 'Scalable technology',
    description: 'We build with security and growth in mind so your tools can adapt as your team, customers, and requirements change.',
    outline: serviceArtwork.ai,
  },
  {
    title: 'Measurable impact',
    description: 'We track performance, engagement, and growth to see what is working and where to improve.',
    outline: serviceArtwork.marketing,
  },
];

export default function CapabilitiesDetailsSection() {
  return (
    <section id="capabilities-details" className="capabilities-details" aria-labelledby="capabilities-details-title">
      <h2 id="capabilities-details-title">Core capabilities</h2>
      <div className="capabilities-grid">
        {capabilities.map(({ title, description, outline }) => (
          <article className="capabilities-card" key={title}>
            <div className="home-service-art" aria-hidden="true">
              <svg viewBox="0 0 220 144" fill="none">
                <circle cx="110" cy="72" r="56" className="home-service-art-halo" />
                <path d={outline} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="capabilities-card-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
