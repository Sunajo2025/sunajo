const services = [
  { id: 'service-details', label: 'AI automation' },
  { id: 'web-development', label: 'Web development' },
  { id: 'mobile-app-development', label: 'Mobile app development' },
  { id: 'social-media-management', label: 'Social media management' },
  { id: 'digital-marketing', label: 'Digital marketing' },
  { id: 'advertisement-creation', label: 'Advertisement creation' },
];

export default function ServiceIntroSection() {
  return (
    <nav id="services-overview" className="services-overview" aria-label="Jump to a service">
      <ul>
        {services.map(({ id, label }) => (
          <li key={id}><a href={'#' + id}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
