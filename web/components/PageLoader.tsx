import Image from 'next/image';

import logo from '@/public/logo.png';

export default function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <div className="home-hero-art" aria-hidden="true">
        <div className="home-hero-ribbon" />
      </div>
      <div className="page-loader-content" aria-hidden="true">
        <Image src={logo} alt="" width={120} height={40} loading="eager" />
        <div className="page-loader-track" />
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
