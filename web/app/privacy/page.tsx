import Navbar from '@/components/NavBar'
import Footer from '@/components/Footer'
import PrivacyHeroSection from '@/components/termsPrivacy/PrivacyHeroSection'
import PrivacyContent from '@/components/termsPrivacy/PrivacyContent'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: 'Read how Sunajo handles personal information shared through this website.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <div className="home-page legal-page">
      <Navbar />
      <PrivacyHeroSection />
      <PrivacyContent />
      <Footer />
    </div>
  )
}
