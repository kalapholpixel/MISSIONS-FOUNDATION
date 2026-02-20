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
      <section className="bg-gradient-to-br from-primary to-secondary text-white pt-32 pb-16">
        <div className="section-container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{content.about.hero.title}</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {content.about.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-dark">{content.about.story.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              {content.about.story.paragraphs.map((para, i) => (
                <p key={i} className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            <div className="bg-gradient-to-br from-primary to-secondary rounded-lg h-96 flex items-center justify-center">
              <span className="text-7xl">{content.about.story.icon}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section bg-light">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-primary">{content.about.missionVision.mission.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {content.about.missionVision.mission.description}
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-secondary">{content.about.missionVision.vision.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.about.values.items.map((value, index) => (
              <div key={index} className="bg-light rounded-lg p-8 text-center">
                <h3 className="text-xl font-bold mb-3 text-primary">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-light">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-dark">{content.about.team.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.about.team.members.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-br from-primary to-secondary h-40 flex items-center justify-center">
                  <span className="text-6xl">{member.avatar}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-dark mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-3">{member.title}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
