import CareersIntroductionSection from './CareersIntroductionSection';

const values = [
  { title: 'Team first', description: 'We work across disciplines and share responsibility for the outcome.' },
  { title: 'Creative freedom', description: 'We make room to try a different approach when it could make the work better.' },
  { title: 'Keep learning', description: 'We build skills through mentorship, learning sessions, and hands-on projects.' },
  { title: 'Local roots, global reach', description: 'We bring our perspective to work made for users in different markets.' },
];

export default function CareersContentSection() {
  return (
    <section id="CareersContentSection" className="careers-shell careers-culture" aria-labelledby="careers-culture-title">
      <CareersIntroductionSection />
      <ul className="careers-values">
        {values.map(({ title, description }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
