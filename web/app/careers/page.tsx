import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';
import CareersHeroSection from '@/components/careers/CareersHeroSection';
import CareersContentSection from '@/components/careers/CareersContentSection';
import NoOpeningsSection from '@/components/careers/NoOpeningsSection';
import WhyWorkWithUsSection from '@/components/careers/WhyWorkWithUsSection';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Careers',
  description:
    'Explore life at Sunajo and opportunities to work with designers, developers, and marketers building digital products and campaigns.',
  path: '/careers',
});

export default function CareersPage() {
  return (
    <div className="home-page careers-page">
      <Navbar />
      <CareersHeroSection />
      <CareersContentSection />
      <WhyWorkWithUsSection />
      <NoOpeningsSection />
      <Footer />
    </div>
  );
}
