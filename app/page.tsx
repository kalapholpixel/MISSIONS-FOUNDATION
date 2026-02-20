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
      <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
        {count > 999999 ? (count / 1000000).toFixed(1) + 'M+' : count > 999 ? (count / 1000).toFixed(0) + 'K+' : count.toLocaleString() + '+'}
      </div>
      <p className="text-blue-100 font-medium text-sm sm:text-base">{label}</p>
    </div>
  );
};

export default function Home() {
  const [content, setContent] = useState(getSiteContent());
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % content.home.testimonials.items.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + content.home.testimonials.items.length) % content.home.testimonials.items.length);
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="hero-section min-h-screen flex items-center justify-center pt-24 pb-12"
        style={{backgroundImage: 'url(https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80)'}}
      >
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 animate-fade-in-up leading-tight">
                {content.home.hero.headline.split('\n')[0]}
                <br />
                <span className="italic font-light">{content.home.hero.headline.split('\n')[1]}</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl mb-8 text-blue-100 animate-fade-in-up max-w-xl">
                {content.home.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up">
                {content.home.hero.ctaButtons.map((btn, i) => (
                  <Link
                    key={i}
                    href={btn.href}
                    className={btn.style === 'primary' ? 'btn btn-primary text-base sm:text-lg' : 'btn bg-secondary text-white hover:bg-green-600 text-base sm:text-lg'}
                  >
                    {btn.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="hidden md:block">
              {/* Image placeholder on desktop */}
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-dark">
                {content.home.about.title}
              </h2>
              {content.home.about.description.map((desc, i) => (
                <p key={i} className="text-gray-600 mb-4 text-base md:text-lg leading-relaxed">
                  {desc}
                </p>
              ))}
              <Link href={content.home.about.ctaHref} className="btn btn-secondary">
                {content.home.about.ctaLabel}
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <div
                className="rounded-lg h-96 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1517457373614-b7152f80f0c8?w=600&q=80")',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics Section */}
      <section className="section bg-gradient-to-r from-primary via-blue-600 to-blue-700">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            {content.home.impact.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.home.impact.stats.map((stat, index) => (
              <div key={index} className="border-r border-blue-500 last:border-r-0 py-8">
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
          <div className="flex items-center gap-4 md:gap-8">
            {/* Previous Button */}
            <button
              onClick={prevTestimonial}
              className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-light rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
              aria-label="Previous testimonial"
            >
              ‹
            </button>

            {/* Testimonial Carousel */}
            <div className="flex-1 bg-light rounded-lg p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start">
              {content.home.testimonials.items[currentTestimonial] && (
                <>
                  <div className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-5xl md:text-6xl">
                    {content.home.testimonials.items[currentTestimonial].avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-600 mb-6 italic text-sm md:text-base leading-relaxed">
                      "{content.home.testimonials.items[currentTestimonial].text}"
                    </p>
                    <p className="font-semibold text-dark">– {content.home.testimonials.items[currentTestimonial].name}</p>
                    <p className="text-sm text-gray-500">{content.home.testimonials.items[currentTestimonial].title}</p>
                  </div>
                </>
              )}
            </div>

            {/* Next Button */}
            <button
              onClick={nextTestimonial}
              className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-light rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
              aria-label="Next testimonial"
            >
              ›
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {content.home.testimonials.items.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentTestimonial ? 'bg-primary w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section bg-cover bg-center relative" style={{backgroundImage: 'linear-gradient(rgba(30, 58, 138, 0.7), rgba(30, 58, 138, 0.7)), url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80)'}}>
        <div className="section-container text-center text-white">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
            {content.home.cta.heading}
          </h2>
          <p className="text-base md:text-lg lg:text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            {content.home.cta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href={content.home.cta.buttonHref} className="btn btn-primary text-base sm:text-lg">
              {content.home.cta.buttonLabel}
            </Link>
            <Link href="/contact" className="btn bg-secondary text-white hover:bg-green-600 text-base sm:text-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
