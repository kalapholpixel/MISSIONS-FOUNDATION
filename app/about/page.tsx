'use client';

import { useEffect, useState } from 'react';
import { getSiteContent } from '@/lib/siteContent';

export default function About() {
  const [content, setContent] = useState(getSiteContent());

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
  return (
    <>
      {/* Hero Section */}
      <section
        className="hero-section text-white pt-32 pb-16"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1517677129300-07d980c0ff58?w=1200&q=80")',
        }}
      >
        <div className="section-container text-left">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{content.about.hero.title}</h1>
          <p className="text-lg md:text-xl max-w-2xl">
            {content.about.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-dark">{content.about.story.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              {content.about.story.paragraphs.map((para, i) => (
                <p key={i} className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            <div
              className="rounded-lg h-80 md:h-96 bg-cover bg-center"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80")',
              }}
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section bg-light">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-primary text-white rounded-lg p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">{content.about.missionVision.mission.title}</h3>
              <p className="text-base md:text-lg leading-relaxed opacity-95">
                {content.about.missionVision.mission.description}
              </p>
            </div>
            <div className="bg-secondary text-white rounded-lg p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">{content.about.missionVision.vision.title}</h3>
              <p className="text-base md:text-lg leading-relaxed opacity-95">
                {content.about.missionVision.vision.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-dark">{content.about.values.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {content.about.values.items.map((value, index) => {
              // Icon mapping for core values
              const icons = ['❤️', '🎯', '💪', '🔒'];
              return (
                <div key={index} className="text-center">
                  <div className="text-5xl mb-4">{icons[index]}</div>
                  <h3 className="text-lg md:text-xl font-bold mb-3 text-dark">{value.title}</h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}
