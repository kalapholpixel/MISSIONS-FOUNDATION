'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get('reference');
  const status = searchParams.get('status');

  useEffect(() => {
    // Verify payment on page load if reference exists
    if (reference && status === 'success') {
      const verifyPayment = async () => {
        try {
          await fetch('/api/donations/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reference }),
          });
        } catch (error) {
          console.error('Failed to verify payment:', error);
        }
      };

      verifyPayment();
    }
  }, [reference, status]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary flex items-center justify-center pt-20 pb-20">
      <div className="section-container max-w-2xl">
        <div className="bg-white rounded-lg p-8 md:p-12 text-center shadow-2xl">
          {status === 'success' ? (
            <>
              <div className="text-6xl mb-6">✓</div>
              <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
                Thank You!
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Your donation has been received and processed successfully.
              </p>

              {reference && (
                <div className="bg-light rounded-lg p-6 mb-8">
                  <p className="text-sm text-gray-500 mb-2">Transaction Reference</p>
                  <p className="text-lg font-mono font-bold text-primary">{reference}</p>
                </div>
              )}

              <div className="bg-light rounded-lg p-8 mb-8 text-left">
                <h2 className="text-2xl font-bold text-dark mb-4">What Happens Next?</h2>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">1.</span>
                    <span>A confirmation email has been sent to your inbox with receipt details</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">2.</span>
                    <span>Your donation will be processed and allocated to our programs</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">3.</span>
                    <span>We'll keep you updated on the impact of your generous contribution</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 border-l-4 border-secondary rounded-lg p-6 mb-8">
                <p className="text-green-800">
                  <strong>💚 Your generosity matters!</strong> You're now part of our mission to change lives, one step at a time.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/" className="btn btn-primary">
                  Back to Home
                </Link>
                <Link href="/about" className="btn btn-outline">
                  Learn More About Us
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="text-6xl mb-6">⚠️</div>
              <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
                {status === 'failed' ? 'Payment Failed' : 'Something Went Wrong'}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {status === 'failed'
                  ? 'Unfortunately, your payment could not be processed. Please try again.'
                  : 'We encountered an error while processing your donation.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/donate" className="btn btn-primary">
                  Try Again
                </Link>
                <Link href="/contact" className="btn btn-outline">
                  Contact Support
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Impact Preview */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Your Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 text-center text-white">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="font-bold mb-2">Education</h3>
              <p className="text-sm text-blue-100">
                Helps fund scholarships and educational programs
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 text-center text-white">
              <div className="text-4xl mb-3">💼</div>
              <h3 className="font-bold mb-2">Business</h3>
              <p className="text-sm text-blue-100">
                Supports entrepreneurs in starting ventures
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 text-center text-white">
              <div className="text-4xl mb-3">🤝</div>
              <h3 className="font-bold mb-2">Community</h3>
              <p className="text-sm text-blue-100">
                Creates lasting positive change in communities
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ThankYou() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ThankYouContent />
    </Suspense>
  );
}
