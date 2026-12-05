import LegalDocument from './LegalDocument';

const sections = [
  {
    title: 'Information We Collect',
    body: 'We collect personal information such as your name, email, contact number, and event preferences when you register or use our services. We may also collect non-personal data like browser type and device information for analytics.',
  },
  {
    title: 'How We Use Your Data',
    body: 'The information we collect is used to personalize your experience, provide better event recommendations, and improve our services. We may use your email to send updates, offers, or service-related notifications.',
  },
  {
    title: 'Cookies & Tracking',
    body: 'Our platform uses cookies to enhance your browsing experience. Cookies help us understand user behavior, remember preferences, and display relevant content. You can disable cookies in your browser settings anytime.',
  },
  {
    title: 'Data Security',
    body: 'We implement strong security measures, including encryption and restricted access, to safeguard your personal data from unauthorized use, loss, or disclosure.',
  },
  {
    title: 'Third-Party Sharing',
    body: 'We do not sell your data. However, we may share limited information with trusted partners (like payment gateways or service vendors) solely to facilitate your experience.',
  },
  {
    title: 'Your Rights',
    body: 'You have full control over your data. You can access, modify, or request deletion of your personal information anytime by contacting our support team.',
  },
  {
    title: 'Policy Updates',
    body: 'This policy may be updated periodically to reflect changes in our practices. We encourage users to review it regularly for transparency.',
  },
];

export default function PrivacyContent() {
  return (
    <LegalDocument
      id="privacy-policy-details"
      title="Privacy Policy"
      description="Your privacy matters to us. This policy explains how we collect, use, and protect your information when you interact with our products and services."
      sections={sections}
    />
  );
}
