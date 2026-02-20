'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getSiteContent } from '@/lib/siteContent';

const StatCounter = ({ end, label }: { end: number; label: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count < end) {
      const timer = setTimeout(() => {
        setCount(Math.min(count + Math.ceil(end / 50), end));
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [count, end]);

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
        {count.toLocaleString()}+
      </div>
      <p className="text-gray-600 font-medium">{label}</p>
    </div>
  );
};

export default function Home() {
  const [content, setContent] = useState(getSiteContent());

  useEffect(() => {
    // Fetch updated content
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
    // Poll for changes every 2 seconds
    const interval = setInterval(fetchContent, 2000);
    return () => clearInterval(interval);
  }, []);

  const { stats, services, testimonials } = content.home;

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-primary via-blue-500 to-secondary flex items-center justify-center pt-16 sm:pt-20">
        <div className="section-container text-center text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 animate-fade-in-up">
            {content.home.hero.headline.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < content.home.hero.headline.split('\n').length - 1 && <br />}
              </span>
            ))}
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-2xl mb-6 sm:mb-8 text-blue-100 max-w-2xl mx-auto animate-fade-in-up px-2">
            {content.home.hero.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up px-2">
            {content.home.hero.ctaButtons.map((btn, i) => (
              <Link
                key={i}
                href={btn.href}
                className={btn.style === 'primary' ? 'btn btn-primary text-lg' : 'btn bg-white text-primary hover:bg-blue-50 text-lg'}
              >
                {btn.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section bg-light">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-dark">
                {content.home.about.title}
              </h2>
              {content.home.about.description.map((desc, i) => (
                <p key={i} className="text-gray-600 mb-4 text-lg leading-relaxed">
                  {desc}
                </p>
              ))}
              <Link href={content.home.about.ctaHref} className="btn btn-secondary">
                {content.home.about.ctaLabel}
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gradient-to-br from-primary to-secondary rounded-lg h-96 flex items-center justify-center">
                <span className="text-7xl">{content.home.about.icon}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics Section */}
      <section className="section bg-white">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-dark">
            {content.home.impact.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.home.impact.stats.map((stat, index) => (
              <div key={index} className="bg-light rounded-lg p-8">
                <StatCounter end={stat.end} label={stat.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Help Section */}
      <section className="section bg-light">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-dark">
            {content.home.services.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.home.services.items.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-dark">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-white">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-dark">
            {content.home.testimonials.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.home.testimonials.items.map((testimonial, index) => (
              <div
                key={index}
                className="bg-light rounded-lg p-8 border-l-4 border-primary"
              >
                <div className="text-5xl mb-4">{testimonial.avatar}</div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-dark">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section bg-gradient-to-r from-primary to-secondary">
        <div className="section-container text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {content.home.cta.heading}
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            {content.home.cta.description}
          </p>
          <Link href={content.home.cta.buttonHref} className="btn bg-white text-primary hover:bg-blue-50 text-lg">
            {content.home.cta.buttonLabel}
          </Link>
        </div>
      </section>
    </>
  );
}
