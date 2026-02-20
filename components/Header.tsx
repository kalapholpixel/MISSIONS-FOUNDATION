'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getSiteContent } from '@/lib/siteContent';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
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
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="section-container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">{content.nav.logo}</span>
          </div>
          <span className="font-bold text-xl text-dark hidden sm:inline">
            {content.siteName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {content.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-dark hover:text-primary transition-colors font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/donate" className="btn btn-primary">
            Donate Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-dark transition-all ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-dark transition-all ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-dark transition-all ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
            <div className="flex flex-col p-4 gap-4">
              {content.nav.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-dark hover:text-primary transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/donate" className="btn btn-primary w-full text-center">
                Donate Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
