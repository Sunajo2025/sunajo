import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';
import CapabilitiesHeroSection from '@/components/capabilities/CapabilitiesHeroSection';
import CapabilitiesIntroSection from '@/components/capabilities/CapabilitiesIntroSection';
import CapabilitiesDetailsSection from '@/components/capabilities/CapabilitiesDetailsSection';
import InnovationApproachSection from '@/components/capabilities/InnovationApproachSection';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Digital Product Strategy & Development',
  description:
    'Turn business goals into digital products with Sunajo’s strategy, UX and visual design, web and app development, AI automation, and ongoing optimization.',
  path: '/capabilities',
});

export default function CapabilitiesPage() {
  return (
    <div className="home-page capabilities-page">
      <Navbar />
      <CapabilitiesHeroSection />
      <div className="capabilities-shell">
        <CapabilitiesIntroSection />
        <CapabilitiesDetailsSection />
      </div>
      <InnovationApproachSection />
      <Footer />
    </div>
  );
}
