import React from 'react';
import { Shield, Lock, Eye, FileText, X } from 'lucide-react';
import "../style/privacy.css"; 

const PrivacyModal = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-amber-50/90 border border-amber-200 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-lg p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-amber-800 hover:text-amber-900 transition"
          onClick={onClose}
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-8 text-amber-900">
          Privacy Policy
        </h1>

        {/* Intro */}
        <div className="bg-amber-50/50 backdrop-blur-sm border border-amber-200 rounded-xl p-8 mb-8">
          <p className="text-amber-800 mb-6 leading-relaxed">
            At LAW GPT, we understand that legal documents contain highly sensitive
            and confidential information. Your privacy and data security are our
            top priorities. This policy explains how we collect, use, and protect
            your information.
          </p>
          <p className="text-sm text-amber-700">Last updated: December 2024</p>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          <Section
            icon={<Shield className="w-6 h-6 text-amber-600 mr-3" />}
            title="Data Protection"
            items={[
              'All uploaded documents are encrypted using AES-256 encryption',
              'Data is transmitted over secure HTTPS connections',
              'We employ industry-standard security measures to protect your information',
              'Regular security audits and penetration testing ensure system integrity',
            ]}
          />
          <Section
            icon={<FileText className="w-6 h-6 text-amber-600 mr-3" />}
            title="Document Handling"
            items={[
              'Documents are processed in secure, isolated environments',
              'Files are automatically deleted from our servers after 30 days',
              'No human employees have access to your document content',
              'AI processing occurs in encrypted memory spaces',
            ]}
          />
          <Section
            icon={<Eye className="w-6 h-6 text-amber-600 mr-3" />}
            title="Information Collection"
            items={[
              'We collect only the minimum information necessary to provide our services',
              'Account information includes email address and encrypted passwords',
              'Usage analytics help us improve service quality (anonymized data only)',
              'We never sell or share your personal information with third parties',
            ]}
          />
          <Section
            icon={<Lock className="w-6 h-6 text-amber-600 mr-3" />}
            title="Your Rights"
            items={[
              'Right to access: Request copies of your personal data',
              'Right to rectification: Correct inaccurate personal data',
              'Right to erasure: Request deletion of your personal data',
              'Right to data portability: Transfer your data to another service',
              'Right to object: Opt out of certain data processing activities',
            ]}
          />

          {/* Contact */}
          <div className="bg-amber-50/50 backdrop-blur-sm border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-amber-900 mb-4">
              Contact Us
            </h2>
            <p className="text-amber-800 mb-4">
              If you have any questions about this Privacy Policy or our data
              practices, please contact us:
            </p>
            <div className="text-amber-800 space-y-2">
              <p>Email: privacy@lawgpt.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: Legal District, New York, NY 10001</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Section = ({ icon, title, items }) => (
  <div className="bg-amber-50/50 backdrop-blur-sm border border-amber-200 rounded-xl p-6">
    <div className="flex items-center mb-4">
      {icon}
      <h2 className="text-xl font-semibold text-amber-900">{title}</h2>
    </div>
    <div className="text-amber-800 space-y-3">
      {items.map((item, i) => (
        <p key={i}>• {item}</p>
      ))}
    </div>
  </div>
);

export default PrivacyModal;
