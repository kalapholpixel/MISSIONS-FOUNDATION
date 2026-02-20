'use client';

import { useState, useEffect } from 'react';
import { getSiteContent } from '@/lib/siteContent';

export default function Contact() {
  const [content, setContent] = useState(getSiteContent());
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await fetch('/api/content');
        if (response.ok) {
          const data = await response.json();
          setContent(data);
        }
      } catch (error) {
        console.error('Error fetching content:', error);
      }
    };

    fetchContent();
    const interval = setInterval(fetchContent, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError('Failed to send message. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white pt-32 pb-16">
        <div className="section-container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{content.contact.hero.title}</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {content.contact.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-dark mb-3">📞 Phone</h3>
                <a href={`tel:${content.contact.info.phone}`} className="text-primary hover:underline text-lg">
                  {content.contact.info.phone}
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold text-dark mb-3">📧 Email</h3>
                <a href={`mailto:${content.contact.info.email}`} className="text-primary hover:underline text-lg">
                  {content.contact.info.email}
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold text-dark mb-3">💬 WhatsApp</h3>
                <a
                  href={`https://wa.me/${content.contact.info.phoneForWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-lg"
                >
                  {content.contact.info.whatsapp}
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold text-dark mb-3">💭 SMS</h3>
                <a
                  href={`sms:${content.contact.info.phoneForSms}`}
                  className="text-primary hover:underline text-lg"
                >
                  {content.contact.info.sms}
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold text-dark mb-3">📍 Address</h3>
                <p className="text-gray-600 text-lg whitespace-pre-line">
                  {content.contact.info.address}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-dark mb-3">🕐 Hours</h3>
                <p className="text-gray-600 whitespace-pre-line">
                  {content.contact.info.hours}
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-light rounded-lg p-8">
                <h2 className="text-2xl font-bold text-dark mb-6">{content.contact.form.title}</h2>

                {submitted && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                    {content.contact.form.successMessage}
                  </div>
                )}

                {error && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-dark mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-dark mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-dark mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-dark mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us more..."
                      rows={6}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className="section bg-light">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-dark mb-8 text-center">{content.contact.map.title}</h2>
          <div className="w-full h-96 bg-gray-300 rounded-lg overflow-hidden">
            <iframe
              src={content.contact.map.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
