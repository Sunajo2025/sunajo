import ProductShowcase from './ProductShowcase';

const features = [
  { title: 'Plan every detail', description: 'Keep timelines, schedules, and tasks on track with clear overviews and reminders.' },
  { title: 'Connect with vendors', description: 'Browse Gold and Silver vendors for catering, decoration, photography, and other event services.' },
  { title: 'Manage events in one place', description: 'Track bookings, payments, guest lists, and progress in one dashboard.' },
];

export default function ProductEpicAuraSection() {
  return (
    <ProductShowcase
      id="products-details"
      name="Epic Aura"
      category="Event management"
      headline="Plan the whole event in one place."
      layout="split"
      description="Plan weddings, parties, and conferences in one place, from the first schedule through vendor bookings and guest coordination."
      image={{ src: '/products/epic-aura.jpg', alt: 'An event table with white flowers and cobalt linens' }}
      features={features}
    />
  );
}
