import Image from 'next/image';
import Link from 'next/link';

type ProductShowcaseProps = {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  image: { src: string; alt: string };
  layout: 'split' | 'editorial';
  features: { title: string; description: string }[];
};

export default function ProductShowcase({
  id, name, category, headline, description, image, layout, features,
}: ProductShowcaseProps) {
  const featureList = (
    <ol className="product-features">
      {features.map(({ title, description: featureDescription }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{featureDescription}</p>
        </li>
      ))}
    </ol>
  );

  return (
    <section id={id} className="product-showcase" data-layout={layout} aria-labelledby={id + '-title'}>
      <div className="product-photo">
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 94vw, (max-width: 1280px) 48vw, 620px" />
      </div>
      <div className="product-story">
        <p className="product-category">{category}</p>
        <h2 id={id + '-title'}>{name}</h2>
        <p className="product-headline">{headline}</p>
        <p className="product-description">{description}</p>
        {layout === 'split' && featureList}
        <Link href="/contact#contact" className="site-button product-action">Ask about {name}</Link>
      </div>
      {layout === 'editorial' && featureList}
    </section>
  );
}
