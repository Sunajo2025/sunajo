import ServiceDetail from './ServiceDetail';

const features = [
  { title: "SEO Optimization", description: "Improve visibility and organic ranking with advanced keyword research and technical SEO." },
  { title: "Global Reach", description: "Expand your presence across markets with region-based campaigns and localization strategies." },
  { title: "Performance Ads", description: "Deliver impactful ROI through PPC, social ads, and smart bidding strategies." },
  { title: "Conversion Tracking", description: "Monitor user behavior in real time and fine-tune strategies for maximum impact." },
];

export default function DigitalMarketingSection() {
  return (
    <ServiceDetail
      id="digital-marketing"
      title="Digital marketing"
      artwork="marketing"
      description={"We craft data-driven digital marketing strategies that attract the right audience, boost brand visibility, and drive conversions. From SEO to paid ads, every campaign is built to deliver measurable growth and engagement."}
      features={features}
    />
  );
}
