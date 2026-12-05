import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Linkedin, Twitter } from 'lucide-react';
import logo from '@/public/logo.png';
import shoreline from '@/public/footer-shoreline.jpg';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Image className="site-footer-art" src={shoreline} alt="" fill sizes="100vw" />
      <div className="site-shell">
        <div className="site-footer-grid">
          <div>
            <Link href="/" className="site-brand">
              <Image src={logo} alt="Sunajo home" width={120} height={40} />
            </Link>
            <p>Software development, AI automation, and digital marketing.</p>
          </div>
          <nav aria-label="Footer">
            <h2>Explore</h2>
            <ul>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/capabilities">Capabilities</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </nav>
          <div>
            <h2><Link href="/contact">Contact us</Link></h2>
            <ul className="site-footer-contact">
              <li><a href="mailto:info@sunajo.com">info@sunajo.com</a></li>
              <li><a href="tel:+917010437899">+91 70104 37899</a></li>
            </ul>
            <div className="site-socials">
              <a href="https://x.com/sunajo_official" aria-label="Sunajo on X"><Twitter size={18} /></a>
              <a href="https://www.instagram.com/sunajo.in/tagged/?hl=en" aria-label="Sunajo on Instagram"><Instagram size={18} /></a>
              <a href="https://www.linkedin.com/company/sunajo2025/" aria-label="Sunajo on LinkedIn"><Linkedin size={18} /></a>
            </div>
          </div>
        </div>
        <div className="site-footer-bottom">
          <p>&copy; {new Date().getFullYear()} Sunajo</p>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
