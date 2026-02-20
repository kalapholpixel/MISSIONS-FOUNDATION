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
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 sticky top-0 z-50 shadow-lg">
      <nav className="section-container flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <span className="text-blue-900 font-bold text-xl">{content.nav.logo}</span>
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-sm md:text-base text-white block leading-tight">
              MOUNTAINS
            </span>
            <span className="font-bold text-xs md:text-sm text-blue-100">
              FOUNDATION
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {content.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white hover:text-blue-100 transition-colors font-medium text-sm"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/donate" className="btn bg-accent text-white hover:bg-orange-600 text-sm px-6">
            Donate
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-white transition-all ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-white transition-all ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-white transition-all ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-16 left-0 right-0 bg-blue-800 border-t border-blue-700 md:hidden shadow-lg">
            <div className="flex flex-col p-4 gap-3">
              {content.nav.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white hover:text-blue-100 transition-colors font-medium text-sm py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/donate" className="btn bg-accent text-white hover:bg-orange-600 w-full text-center text-sm">
                Donate
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
