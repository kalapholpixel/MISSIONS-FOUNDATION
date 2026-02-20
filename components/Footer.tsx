'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getSiteContent } from '@/lib/siteContent';

export default function Footer() {
  const [content, setContent] = useState(getSiteContent());
  const currentYear = new Date().getFullYear();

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
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-base md:text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {content.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-200 hover:text-white transition-colors text-sm md:text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-bold mb-4 text-base md:text-lg">Get Involved</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/donate" className="text-gray-200 hover:text-white transition-colors text-sm md:text-base">
                  Donate
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-gray-200 hover:text-white transition-colors text-sm md:text-base">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-200 hover:text-white transition-colors text-sm md:text-base">
                  Volunteer
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-bold mb-4 text-base md:text-lg">Follow Us</h4>
            <div className="flex gap-3">
              {[
                { icon: '👍', label: 'Facebook' },
                { icon: '🐦', label: 'Twitter' },
                { icon: '🔗', label: 'LinkedIn' },
                { icon: '📷', label: 'Instagram' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors text-lg"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* About Info */}
          <div>
            <h4 className="font-bold mb-4 text-base md:text-lg">About Us</h4>
            <div className="space-y-1 text-gray-200 text-sm md:text-base">
              {content.footer.contactInfo.split('\n').map((line, index) => (
                line.trim() && <p key={index}>{line}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-700 pt-8 md:pt-10">
          <p className="text-gray-300 text-xs md:text-sm text-center">
            © {currentYear} {content.footer.brand.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
