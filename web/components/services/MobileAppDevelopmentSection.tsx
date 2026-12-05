import ServiceDetail from './ServiceDetail';

const features = [
  { title: "Cross-Platform Apps", description: "Build once, deploy anywhere — from Android to iOS with optimized performance." },
  { title: "Intuitive UI/UX", description: "Our designers focus on creating clean interfaces that feel effortless to use." },
  { title: "Secure Architecture", description: "Robust data encryption and user authentication ensure total app security." },
  { title: "High Performance", description: "Optimized coding ensures fast, fluid, and reliable mobile experiences." },
];

export default function MobileAppDevelopmentSection() {
  return (
    <ServiceDetail
      id="mobile-app-development"
      title="Mobile app development"
      artwork="mobile"
      description={"Our mobile app solutions are crafted to deliver smooth performance, intuitive design, and powerful functionality. Whether it's Android, iOS, or cross-platform — we ensure your app drives engagement, reliability, and scalability."}
      features={features}
    />
  );
}
