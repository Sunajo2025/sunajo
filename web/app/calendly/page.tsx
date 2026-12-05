import CalendlyBookingSection from '@/components/calendly/CalendlyBookingSection';
import CalendlyHeroSection from '@/components/calendly/calendlyHeroSection';
import Footer from '@/components/Footer';
import Navbar from '@/components/NavBar';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Book a Project Discovery Call',
  description:
    'Schedule a conversation with Sunajo about your business goals, IT project, website, app, automation, or marketing campaign.',
  path: '/calendly',
});

export default function CalendlyPage() {
  return (
   <>
   <Navbar/>
   <CalendlyHeroSection/>
    <CalendlyBookingSection/>
    <Footer/>
   </>
  );
}
