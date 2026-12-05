import Navbar from '@/components/NavBar';
import Footer from '@/components/Footer';
import ProductsHeroSection from '@/components/products/ProductsHeroSection';
import ProductEpicAuraSection from '@/components/products/ProductEpicAuraSection';
import ProductKaramSection from '@/components/products/ProductKaramSection';

export default function ProductsPage() {
  return (
    <div className="home-page products-page">
      <Navbar />
      <ProductsHeroSection />
      <div className="product-shell">
        <ProductEpicAuraSection />
        <div className="product-story-bridge">
          <p>Epic Aura brings people together for events. Karam brings volunteers and organizations together to help communities.</p>
          <a href="#product-karam" className="home-text-link">Explore Karam</a>
        </div>
        <ProductKaramSection />
      </div>
      <Footer />
    </div>
  );
}
