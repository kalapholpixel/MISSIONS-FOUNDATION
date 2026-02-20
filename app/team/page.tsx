'use client';

import { useEffect, useState } from 'react';
import { getSiteContent } from '@/lib/siteContent';

export default function Team() {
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

  // Team member images (can be replaced with real photos)
  const teamImages = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c006ae30?w=400&q=80',
    'https://images.unsplash.com/photo-1507041957456-9c397ce39c97?w=400&q=80',
  ];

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
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Team</h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Meet the dedicated individuals who are driving MOUNTAINS FOUNDATION forward.
          </p>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="section">
        <div className="section-container">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Our Team</h2>
            <p className="text-gray-600 text-lg max-w-3xl">
              Meet the dedicated individuals who are the driving force behind MOUNTAINS FOUNDATION. Our team is passionate about making a difference and committed to bringing these our mandate to lives in need.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {content.about.team.members.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div 
                  className="h-64 bg-cover bg-center"
                  style={{
                    backgroundImage: `url("${teamImages[index % teamImages.length]}")`,
                  }}
                />
                <div className="p-6">
                  <h3 className="text-lg md:text-xl font-bold text-dark mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-3">{member.title}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
