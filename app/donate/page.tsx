'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSiteContent } from '@/lib/siteContent';

export default function Donate() {
  const router = useRouter();
  const [content, setContent] = useState(getSiteContent());
  const [amount, setAmount] = useState(1000); // in cents
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState('1000');
  const [paystackKey, setPaystackKey] = useState('');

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

    // Get Paystack public key from environment
    const key = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;
    if (!key) {
      console.error('Paystack public key not found');
    }
    setPaystackKey(key || '');

    return () => clearInterval(interval);
  }, []);

  const handlePresetAmount = (value: number) => {
    setAmount(value);
    setSelectedAmount(value.toString());
  };

  const handleCustomAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(100, Math.floor(parseFloat(e.target.value) * 100 || 0));
    setAmount(value);
    setSelectedAmount('custom');
  };

  const handlePayment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!donorName || !donorEmail) {
      alert('Please fill in all required fields');
      return;
    }

    if (amount < 100) {
      alert('Minimum donation is $1');
      return;
    }

    setLoading(true);

    try {
      // Initialize payment with backend
      const response = await fetch('/api/donations/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount,
          email: donorEmail,
          name: donorName,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to initialize payment');
      }

      const { authorization_url, reference } = await response.json();

      // Redirect to Paystack payment page
      if (authorization_url) {
        window.location.href = authorization_url;
      } else {
        alert('Failed to initialize payment');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Failed to process payment. Please try again.');
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="hero-section text-white pt-32 pb-16"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1559027615-cd432e73cbd2?w=1200&q=80")',
        }}
      >
        <div className="section-container text-left">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{content.donate.hero.title}</h1>
          <p className="text-lg md:text-xl max-w-2xl">
            {content.donate.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="section">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-12">Support Our Cause</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Donation Form */}
            <div>
              <div className="bg-light rounded-lg p-6 md:p-8 h-fit sticky top-24">
                <h3 className="text-xl md:text-2xl font-bold text-dark mb-6">Make a Donation</h3>

                <form onSubmit={handlePayment} className="space-y-6">
                  {/* Preset Amounts */}
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-3">
                      Select Amount
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {content.donate.form.presetAmounts.map((preset) => (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => handlePresetAmount(preset.value)}
                          className={`py-3 rounded-lg font-semibold transition-all text-sm md:text-base ${
                            selectedAmount === preset.value.toString()
                              ? 'bg-primary text-white'
                              : 'bg-white text-dark border-2 border-gray-300 hover:border-primary'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setSelectedAmount('custom')}
                        className={`py-3 rounded-lg font-semibold transition-all text-sm md:text-base col-span-2 ${
                          selectedAmount === 'custom'
                            ? 'bg-primary text-white'
                            : 'bg-white text-dark border-2 border-gray-300 hover:border-primary'
                        }`}
                      >
                        Custom
                      </button>
                    </div>
                  </div>

                  {/* Custom Amount */}
                  <div>
                    <label htmlFor="customAmount" className="block text-sm font-semibold text-dark mb-2">
                      Custom Amount (USD)
                    </label>
                    <input
                      type="number"
                      id="customAmount"
                      value={amount / 100}
                      onChange={handleCustomAmount}
                      min="1"
                      step="0.01"
                      placeholder="Enter amount"
                    />
                  </div>

                  {/* Donor Name */}
                  <div>
                    <label htmlFor="donorName" className="block text-sm font-semibold text-dark mb-2">
                      Donor Name
                    </label>
                    <input
                      type="text"
                      id="donorName"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  {/* Donor Email */}
                  <div>
                    <label htmlFor="donorEmail" className="block text-sm font-semibold text-dark mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="donorEmail"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-dark mb-2">
                      Message (Optional: Allowcases)
                    </label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your message here"
                      rows={3}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full disabled:opacity-50 text-base md:text-lg"
                  >
                    💳 Donate → Paystack
                  </button>

                  {/* Trust Badge */}
                  <div className="text-center text-xs text-gray-500">
                    ✓ Powered by Paystack
                  </div>
                </form>
              </div>
            </div>

            {/* Why Donate */}
            <div>
              <div
                className="rounded-lg h-80 md:h-96 bg-cover bg-center mb-8"
                style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80")',
                }}
              />

              <h3 className="text-2xl font-bold text-dark mb-6">Why Your Donation Matters</h3>

              <div className="space-y-6">
                {content.donate.whyDonate.items.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="text-4xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <h4 className="text-lg font-bold text-dark mb-2">{item.title}</h4>
                      <p className="text-gray-600 text-sm md:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & FAQ Section */}
      <section className="section bg-light">
        <div className="section-container">
          {/* Security Banner */}
          <div className="bg-white rounded-lg p-8 md:p-10 mb-12 border-l-4 border-green-500">
            <div className="flex gap-4 items-start">
              <div className="text-4xl flex-shrink-0">🔒</div>
              <div>
                <h3 className="text-2xl font-bold text-dark mb-4">Your Donation is Secure & Protected</h3>
                <ul className="space-y-2 text-gray-600 text-sm md:text-base">
                  <li>✓ All your data is encrypted using secure 256-bit SSL encryption</li>
                  <li>✓ Safe and secure transactions processed through Paystack</li>
                  <li>✓ Your payment information is never stored on our servers</li>
                </ul>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">{content.donate.faq.title}</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {content.donate.faq.items.map((item, i) => (
              <div key={i} className="bg-white rounded-lg p-6 md:p-8 shadow-sm">
                <h3 className="text-lg md:text-xl font-bold text-dark mb-3">{item.question}</h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
