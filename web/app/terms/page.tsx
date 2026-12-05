import Navbar from '@/components/NavBar'
import Footer from '@/components/Footer'
import TermsHeroSection from '@/components/termsPrivacy/TermsHeroSection'
import TermsAndConditionsSection from '@/components/termsPrivacy/TermsAndConditionsSection'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Terms & Conditions',
  description: 'Review the terms that apply when using the Sunajo website and services.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <div className="home-page legal-page">
      <Navbar />
      <TermsHeroSection />
      <TermsAndConditionsSection />
      <Footer />
    </div>
  )
}
