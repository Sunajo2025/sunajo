'use client';

import { useState, type FormEvent } from 'react';
import ContactVisual from './contact/ContactVisual';
import emailjs from 'emailjs-com';

export default function ContactSection() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    phoneNumber: '',
    projectDetails: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check if fields are empty
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.companyName.trim() || 
        !formData.phoneNumber.trim() || !formData.projectDetails.trim()) {
      alert('⚠️ Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccess(false);

    // Replace with your actual EmailJS keys
    const SERVICE_ID = 'service_qfgdwoj';
    const TEMPLATE_ID = 'template_u5dqgyl';
    const PUBLIC_KEY = '6n6UJoZUeE_-7JkJs';

    const templateParams = {
      from_name: formData.fullName,
      from_email: formData.email,
      company_name: formData.companyName,
      phone_number: formData.phoneNumber,
      selected_service: selectedService || 'Not specified',
      selected_budget: selectedBudget || 'Not specified',
      message: formData.projectDetails,
    };

    try {
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      console.log('SUCCESS:', result.text);
      
      setSubmitSuccess(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          companyName: '',
          phoneNumber: '',
          projectDetails: '',
        });
        setSubmitSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('FAILED:', error);
      alert('❌ Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="contact-section"
    >
      <div className="contact-shell max-w-7xl mx-auto w-full z-10">
        <div className="contact-layout grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <ContactVisual />

          {/* Right Column - Form */}
          <div>
            <form className="contact-form space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
              <div className="contact-form-heading">
                <h2 id="contact-title">Tell us about your project.</h2>
                <p>Share your goals and any details that can help us understand the project.</p>
              </div>
              {/* Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="contact-name" className="text-white text-sm sm:text-base mb-2 block">Full name*</label>
                  <input
                    id="contact-name" autoComplete="name"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-royalblue transition-colors"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-white text-sm sm:text-base mb-2 block">Email*</label>
                  <input
                    id="contact-email" autoComplete="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-royalblue transition-colors"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              {/* Company Name & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="contact-company" className="text-white text-sm sm:text-base mb-2 block">Company Name*</label>
                  <input
                    id="contact-company" autoComplete="organization"
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-royalblue transition-colors"
                    placeholder="Enter your company name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="text-white text-sm sm:text-base mb-2 block">Phone Number*</label>
                  <input
                    id="contact-phone" autoComplete="tel"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="w-full px-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-royalblue transition-colors"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label htmlFor="contact-details" className="text-white text-sm sm:text-base mb-2 block">Project details*</label>
                <textarea
                    id="contact-details" autoComplete="off"
                  rows={4}
                  value={formData.projectDetails}
                  onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                  className="w-full px-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-royalblue transition-colors resize-none"
                  placeholder="Tell us about your project"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || submitSuccess}
                className="w-full cursor-pointer py-3.5 sm:py-4 bg-white hover:bg-gray-100 text-gray-900 rounded-full font-medium transition-all hover:scale-[1.02] transform text-sm sm:text-base disabled:opacity-90 disabled:cursor-not-allowed disabled:hover:scale-100 relative overflow-hidden"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : submitSuccess ? (
                  <span className="flex items-center justify-center gap-2 animate-successPulse">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Inquiry sent
                  </span>
                ) : (
                  'Submit inquiry'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }

        @keyframes successPulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.05);
          }
        }
        .animate-successPulse {
          animation: successPulse 0.6s ease-out;
        }
      `}</style>
    </section>
  );
}
