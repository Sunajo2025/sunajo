import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';
import ServicesHeroSection from '@/components/services/ServicesHeroSection';
import ServiceIntroSection from '@/components/services/ServiceIntroSection';
import WebDevelopmentSection from '@/components/services/WebDevelopmentSection';
import MobileAppDevelopmentSection from '@/components/services/MobileAppDevelopmentSection';
import SocialMediaManagementSection from '@/components/services/SocialMediaManagementSection';
import DigitalMarketingSection from '@/components/services/DigitalMarketingSection';
import AdvertisementCreationSection from '@/components/services/AdvertisementCreationSection';
import AiAutomationSection from '@/components/services/AiAutomationSection';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Web Development, AI Automation & Marketing Services',
  description:
    'Explore Sunajo’s web and app development, AI automation, SEO, paid advertising, and social media services for businesses in Karur and Tamil Nadu.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <div className="home-page services-page">
      <Navbar />
      <ServicesHeroSection />
      <div className="home-service-shell">
        <ServiceIntroSection />
        <AiAutomationSection />
        <WebDevelopmentSection />
        <MobileAppDevelopmentSection />
        <SocialMediaManagementSection />
        <DigitalMarketingSection />
        <AdvertisementCreationSection />
      </div>
      <Footer />
    </div>
  );
}
