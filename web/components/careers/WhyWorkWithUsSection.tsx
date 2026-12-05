const opportunities = [
  { title: 'Develop your craft', description: 'Learn from teammates and put new skills to use on real projects.' },
  { title: 'Try new tools', description: 'Explore ideas and technologies across software, AI automation, and digital marketing.' },
  { title: 'Work across disciplines', description: 'Build alongside people with different skills and perspectives in a culture of collaboration and respect.' },
];

export default function WhyWorkWithUsSection() {
  return (
    <section className="careers-work" aria-labelledby="careers-work-title">
      <div className="careers-shell">
        <h2 id="careers-work-title">Why work with us?</h2>
        <ul>
          {opportunities.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
