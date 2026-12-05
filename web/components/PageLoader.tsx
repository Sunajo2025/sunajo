import Image from 'next/image';

export default function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <div className="home-hero-art" aria-hidden="true">
        <div className="home-hero-ribbon" />
      </div>
      <div className="page-loader-content" aria-hidden="true">
        <Image src="/logo.png" alt="" width={120} height={40} />
        <div className="page-loader-track" />
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
