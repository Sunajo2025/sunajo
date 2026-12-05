import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';
import CapabilitiesHeroSection from '@/components/capabilities/CapabilitiesHeroSection';
import CapabilitiesIntroSection from '@/components/capabilities/CapabilitiesIntroSection';
import CapabilitiesDetailsSection from '@/components/capabilities/CapabilitiesDetailsSection';
import InnovationApproachSection from '@/components/capabilities/InnovationApproachSection';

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
