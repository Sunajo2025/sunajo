import ServiceDetail from './ServiceDetail';

const features = [
  { title: "Video Advertisements", description: "Engaging promotional and storytelling videos crafted to capture attention instantly." },
  { title: "Graphic Campaigns", description: "Eye-catching designs tailored for social media, print, and digital displays." },
  { title: "Cross-Platform Ads", description: "Optimized ad formats for mobile, desktop, and OTT platforms ensuring seamless reach." },
  { title: "Brand Storytelling", description: "Create emotional connections with your audience through compelling brand visuals." },
];

export default function AdvertisementCreationSection() {
  return (
    <ServiceDetail
      id="advertisement-creation"
      title="Advertisement creation"
      artwork="ads"
      description={"We design visually stunning and emotionally captivating ads that tell your brand’s story, connect with audiences, and boost conversions across all platforms."}
      features={features}
    />
  );
}
