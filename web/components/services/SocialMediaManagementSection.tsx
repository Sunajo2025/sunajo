import ServiceDetail from './ServiceDetail';

const features = [
  { title: "Content Strategy", description: "Curated and consistent social media plans that align with your business goals." },
  { title: "Analytics & Growth", description: "Data-backed insights to monitor performance and refine engagement strategies." },
  { title: "Community Engagement", description: "We help foster authentic connections with your audience to build brand loyalty." },
  { title: "24/7 Monitoring", description: "Real-time responses and engagement tracking to keep your brand always active." },
];

export default function SocialMediaManagementSection() {
  return (
    <ServiceDetail
      id="social-media-management"
      title="Social media management"
      artwork="social"
      description={"Build meaningful connections, enhance your online presence, and grow your audience through data-driven strategies. Our expert team crafts content that resonates with your brand voice and keeps your followers engaged."}
      features={features}
    />
  );
}
