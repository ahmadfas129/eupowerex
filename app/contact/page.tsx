'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0057B8] to-[#003366] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-3xl">
            Get in touch with our team for support, inquiries, or partnership opportunities
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#111827] mb-6">Get in Touch</h2>
              <p className="text-[#6B7280] mb-8">
                Our team is here to help you with any questions about EUPOWEREX services,
                trading platforms, or technical support.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-[#0057B8] mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[#111827] mb-1">Email</h3>
                    <p className="text-[#6B7280]">support@eupowerex.com</p>
                    <p className="text-[#6B7280]">sales@eupowerex.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-[#0057B8] mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[#111827] mb-1">Phone</h3>
                    <p className="text-[#6B7280]">+32 2 123 4567 (Main)</p>
                    <p className="text-[#6B7280]">+32 2 123 4568 (Support)</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-[#0057B8] mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[#111827] mb-1">Address</h3>
                    <p className="text-[#6B7280]">
                      EUPOWEREX Exchange<br />
                      Rue de la Loi 15<br />
                      1000 Brussels, Belgium
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-[#F5F7FA] rounded-lg">
                <h3 className="font-semibold text-[#111827] mb-3">Business Hours</h3>
                <p className="text-[#6B7280]">Monday - Friday: 8:00 AM - 6:00 PM CET</p>
                <p className="text-[#6B7280]">Saturday - Sunday: Closed</p>
                <p className="text-sm text-[#6B7280] mt-3">
                  24/7 emergency support available for enterprise clients
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#F5F7FA] p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-[#111827] mb-6">Send us a Message</h2>
              
              {submitted && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded mb-6">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#111827] mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0057B8] focus:border-transparent"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#111827] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0057B8] focus:border-transparent"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#111827] mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0057B8] focus:border-transparent"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#111827] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0057B8] focus:border-transparent"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0057B8] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#003366] transition flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
