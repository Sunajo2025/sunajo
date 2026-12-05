import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';
import ContactHeroSection from '@/components/contact/ContactHeroSection';
import ContactSection from '@/components/ContactSection';

export default function ContactPage() {
  return (
    <div className="home-page contact-page">
      <Navbar />
      <ContactHeroSection />
      <ContactSection standalone />
      <Footer />
    </div>
  );
}
