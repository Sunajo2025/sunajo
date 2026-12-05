import ServiceDetail from './ServiceDetail';

const features = [
  { title: "Responsive Design", description: "Seamless experiences across all screen sizes and devices." },
  { title: "Modern Tech Stack", description: "Developed using React, Node.js, and scalable APIs." },
  { title: "Performance Optimized", description: "Faster load times for smoother user experiences." },
  { title: "SEO & Accessibility", description: "Ensuring visibility and usability for all audiences." },
];

export default function WebDevelopmentSection() {
  return (
    <ServiceDetail
      id="web-development"
      title="Web development"
      artwork="web"
      description={"We specialize in building responsive, high-performance, and visually stunning web applications. Our team blends design precision with cutting-edge technologies like React, Node.js, and MongoDB to create digital products that not only look amazing but deliver measurable business results."}
      features={features}
    />
  );
}
