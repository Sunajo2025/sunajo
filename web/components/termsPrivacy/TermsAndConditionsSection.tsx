import LegalDocument from './LegalDocument';

const sections = [
  {
    title: 'Acceptance of Terms',
    body: 'By accessing or using our platform, you agree to comply with these terms. If you disagree with any part, please discontinue use of our services immediately.',
  },
  {
    title: 'User Responsibilities',
    body: 'Users are expected to provide accurate details and maintain ethical communication when connecting with vendors, clients, or temporary workers through our applications.',
  },
  {
    title: 'Vendor & Service Conduct',
    body: 'Vendors and partners must follow professional standards and deliver services as promised. Misrepresentation, fraud, or misconduct will result in account suspension or termination.',
  },
  {
    title: 'Payment & Transactions',
    body: 'All transactions must be completed securely through our approved channels. We are not responsible for losses from unauthorized or external payment activities.',
  },
  {
    title: 'Limitation of Liability',
    body: 'While we strive to provide a seamless experience, we are not liable for indirect damages, vendor disputes, or unforeseen service interruptions.',
  },
  {
    title: 'Modifications to Terms',
    body: 'We may update these terms periodically to reflect business or legal changes. Continued use after updates implies your acceptance of the revised conditions.',
  },
  {
    title: 'Contact & Support',
    body: 'For any questions regarding our terms or your account, please reach out to our support team through official communication channels listed on our website.',
  },
];

export default function TermsAndConditionsSection() {
  return (
    <LegalDocument
      id="terms-and-conditions-details"
      title="Terms & Conditions"
      description="These Terms & Conditions outline the rules, responsibilities, and mutual trust that govern your use of our products and services."
      sections={sections}
    />
  );
}
