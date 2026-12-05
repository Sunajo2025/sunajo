import ContactSection from '@/components/ContactSection';
import HomeHeroSection from '@/components/home/HomeHeroSection';
import HomeServicesSection from '@/components/home/HomeServicesSection';
import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="home-page">
      <Navbar />
      <HomeHeroSection />
      <HomeServicesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
