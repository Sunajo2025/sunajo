import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';

export default function ContactVisual() {
  return (
    <aside className="contact-artwork" aria-label="Other ways to contact Sunajo">
      <div className="contact-visual">
        <Image
          src="/contact/blue-glass.jpg"
          alt=""
          fill
          sizes="(max-width: 832px) 95vw, (max-width: 1400px) 52vw, 900px"
        />
      </div>
      <div className="contact-visual-details">
        <ul className="contact-methods">
          <li>
            <a href="mailto:info@sunajo.com"><Mail size={16} aria-hidden="true" />info@sunajo.com</a>
          </li>
          <li>
            <a href="tel:+917010437899"><Phone size={16} aria-hidden="true" />+91 70104 37899</a>
          </li>
        </ul>
        <Link href="/calendly" className="site-button">
          Book a free call <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
