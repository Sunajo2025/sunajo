import ProductShowcase from './ProductShowcase';

const features = [
  { title: 'Identify community needs', description: 'Use AI and data to understand where support is needed and help direct resources.' },
  { title: 'Connect people and organizations', description: 'Bring together skilled volunteers, NGOs, and local communities to work on shared challenges.' },
  { title: 'Build long-term skills', description: 'Provide tools, training, and digital support so individuals and families can become more self-reliant.' },
];

export default function ProductKaramSection() {
  return (
    <ProductShowcase
      id="product-karam"
      name="Karam"
      category="Social impact"
      headline="Bring the right support closer."
      layout="editorial"
      description="Karam connects NGOs, skilled volunteers, and communities with technology and training that help people rebuild, learn, and grow."
      image={{ src: '/products/karam.jpg', alt: 'Two people passing a blue notebook across a shared table' }}
      features={features}
    />
  );
}
