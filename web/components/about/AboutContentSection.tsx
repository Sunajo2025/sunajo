import { Code2, GitPullRequest, ShieldCheck, Users } from 'lucide-react';

const principles = [
  {
    title: 'Choose technology with purpose',
    description: 'We start with what the project needs and choose tools that help solve the problem.',
    icon: Code2,
  },
  {
    title: 'Build with security in mind',
    description: 'We consider data protection from the start and use secure development practices throughout the project.',
    icon: ShieldCheck,
  },
  {
    title: 'Work closely with clients',
    description: 'We agree on goals early, share progress, and ask for feedback as decisions are made.',
    icon: Users,
  },
  {
    title: 'Deliver in stages',
    description: 'We break projects into manageable steps so teams can test ideas and adjust as they learn.',
    icon: GitPullRequest,
  },
];

export default function AboutContentSection() {
  return (
    <section className="about-shell about-principles" aria-labelledby="about-principles-title">
      <h2 id="about-principles-title">How we work</h2>
      <ul>
        {principles.map(({ title, description, icon: Icon }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <Icon aria-hidden="true" size={25} strokeWidth={1.55} />
          </li>
        ))}
      </ul>
    </section>
  );
}
