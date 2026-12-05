const steps = [
  {
    title: 'Research and discovery',
    description: 'We learn about your goals, audience, and challenges before deciding what to build.',
  },
  {
    title: 'Strategic planning',
    description: 'We agree on priorities and define what success looks like so the team can make decisions against the same goals.',
  },
  {
    title: 'Design and development',
    description: 'Our designers and developers turn the plan into a working product and refine how it looks, feels, and performs.',
  },
  {
    title: 'Optimization and growth',
    description: 'We review performance after launch and use what we learn to guide further improvements.',
  },
];

export default function InnovationApproachSection() {
  return (
    <section id="capabilities-approach" className="capabilities-approach" aria-labelledby="capabilities-approach-title">
      <div className="capabilities-shell capabilities-approach-inner">
        <h2 id="capabilities-approach-title">How we work</h2>
        <div className="capabilities-steps">
          {steps.map(({ title, description }, index) => (
            <details key={title} name="capability-workflow" open={index === 0}>
              <summary>{title}</summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
