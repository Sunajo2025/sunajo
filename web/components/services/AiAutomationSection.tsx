import ServiceDetail from './ServiceDetail';

const features = [
  { title: "AI-Powered Insights", description: "Use machine learning to analyze data, predict trends, and make informed business decisions in real time." },
  { title: "Smart Workflow Automation", description: "Automate repetitive business processes to save time, reduce errors, and increase operational efficiency." },
  { title: "Intelligent Chatbots", description: "Deliver 24/7 customer support with conversational AI that understands and responds naturally." },
  { title: "Predictive Analytics", description: "Forecast performance and optimize strategies with AI models tailored to your business needs." },
];

export default function AiAutomationSection() {
  return (
    <ServiceDetail
      id="service-details"
      title="AI automation"
      artwork="ai"
      description={"Empower your workflows with intelligent automation. Our AI solutions streamline repetitive tasks, enhance decision-making, and help businesses operate faster, smarter, and more efficiently — unlocking the true potential of digital intelligence."}
      features={features}
    />
  );
}
