import ContactSection from '@/components/ContactSection';
import HomeHeroSection from '@/components/home/HomeHeroSection';
import HomeServicesSection from '@/components/home/HomeServicesSection';
import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { createPageMetadata, siteUrl } from '@/lib/seo';
import { Great_Vibes } from 'next/font/google';

const holidayScript = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-holiday-script',
});

export const metadata = createPageMetadata({
  title: 'IT Consulting & Digital Marketing in Karur',
  description:
    'Sunajo helps businesses in Karur plan IT projects, build websites and apps, automate workflows, and reach customers through digital marketing.',
  path: '/',
});

const homepageUrl = new URL('/', siteUrl).href;
const organizationId = `${homepageUrl}#organization`;
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${homepageUrl}#website`,
      url: homepageUrl,
      name: 'Sunajo',
      alternateName: 'Sunajo Technologies',
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: 'Sunajo Technologies',
      alternateName: 'Sunajo',
      url: homepageUrl,
      logo: new URL('/sunajo_icon.png', siteUrl).href,
      email: 'info@sunajo.com',
      telephone: '+917010437899',
      sameAs: [
        'https://x.com/sunajo_official',
        'https://www.instagram.com/sunajo.in/',
        'https://www.linkedin.com/company/sunajo2025/',
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <div className="home-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <Navbar />
      <HomeHeroSection holidayFontClassName={holidayScript.variable} />
      <HomeServicesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
