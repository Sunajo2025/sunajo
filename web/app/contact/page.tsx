import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';
import ContactHeroSection from '@/components/contact/ContactHeroSection';
import ContactSection from '@/components/ContactSection';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Contact Our Team',
  description:
    'Contact Sunajo to discuss IT consulting, a website or mobile app, AI automation, or digital marketing for your business.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="home-page contact-page">
      <Navbar />
      <ContactHeroSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
