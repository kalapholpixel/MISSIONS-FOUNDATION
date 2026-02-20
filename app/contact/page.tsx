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
      <section
        className="hero-section text-white pt-32 pb-16"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80")',
        }}
      >
        <div className="section-container text-left">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{content.contact.hero.title}</h1>
          <p className="text-lg md:text-xl max-w-2xl">
            {content.contact.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-12">{content.contact.form.title}</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <div>
              <div className="bg-light rounded-lg p-6 md:p-8">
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
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-dark mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-dark mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="Subject"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-dark mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Your message"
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

            {/* Contact Info */}
            <div>
              <div className="bg-light rounded-lg p-6 md:p-8 sticky top-24">
                <h3 className="text-2xl font-bold text-dark mb-8">Contact Info</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">📧</span>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Email</p>
                      <a href={`mailto:${content.contact.info.email}`} className="text-primary font-semibold hover:underline">
                        {content.contact.info.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">📞</span>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Phone</p>
                      <a href={`tel:${content.contact.info.phone}`} className="text-primary font-semibold hover:underline">
                        {content.contact.info.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">📍</span>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Address</p>
                      <p className="text-dark font-semibold whitespace-pre-line text-sm">
                        {content.contact.info.address}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${content.contact.info.phoneForWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary w-full mt-8"
                >
                  💬 Chat with us on WhatsApp
                </a>

                {/* Social Links */}
                <div className="mt-8 pt-8 border-t border-gray-300">
                  <h4 className="font-bold text-dark mb-4">Follow Us</h4>
                  <div className="flex gap-4">
                    {[
                      { icon: '👍', name: 'Facebook' },
                      { icon: '🐦', name: 'Twitter' },
                      { icon: '🔗', name: 'LinkedIn' },
                      { icon: '📷', name: 'Instagram' },
                    ].map((social) => (
                      <a
                        key={social.name}
                        href="#"
                        className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors text-lg"
                        title={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
