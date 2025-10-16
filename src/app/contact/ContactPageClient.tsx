'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactPageClient() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-parchment">
      <Header />
      
      {/* Contact Page Content */}
      <section className="py-40 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-7xl mx-auto">
          <div 
            className={`transition-all duration-800 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            
            {/* Desktop/Tablet: Asymmetrical Layout */}
            <div className="hidden md:grid grid-cols-12 gap-8 items-start">
              
              {/* Left Zone: Page Header (Columns 1-5) */}
              <div className="col-span-5">
                <h1 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.02em] mb-8"
                  style={{ fontSize: 'clamp(72px, 8vw, 120px)' }}
                >
                  Let's Begin.
                </h1>
                
                {/* Visual Element */}
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] mb-8 flex items-center justify-center">
                  <img 
                    src="/assets/images/contact/connection-visual.jpg"
                    alt="Connection and conversation visual"
                    className="w-full h-full object-cover opacity-90"
                    onError={(e) => {
                      console.error('Failed to load connection-visual.jpg:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded connection-visual.jpg')}
                  />
                </div>
                
                <p 
                  className="font-satoshi text-ink leading-[1.6]"
                  style={{ fontSize: '18px' }}
                >
                  Our studio is located in the heart of the city, but our partnerships are global. For new business inquiries, collaborations, or to simply start a dialogue, please use the channels below. We review every submission with care.
                </p>
              </div>

              {/* Air Gap (Columns 6-7) */}
              <div className="col-span-2"></div>

              {/* Right Zone: Contact Points (Columns 8-11) */}
              <div className="col-span-4">
                <div className="space-y-12">
                  
                  {/* New Business */}
                  <div>
                    <div 
                      className="font-satoshi text-stone uppercase tracking-[0.1em] mb-3"
                      style={{ fontSize: '12px' }}
                    >
                      New Projects
                    </div>
                    <a 
                      href="mailto:studio@aetier.com"
                      className="font-canela text-ink hover:text-terra transition-all duration-300 hover:underline"
                      style={{ fontSize: '24px' }}
                    >
                      studio@aetier.com
                    </a>
                  </div>

                  {/* General Inquiries */}
                  <div>
                    <div 
                      className="font-satoshi text-stone uppercase tracking-[0.1em] mb-3"
                      style={{ fontSize: '12px' }}
                    >
                      General Inquiries
                    </div>
                    <a 
                      href="mailto:info@aetier.com"
                      className="font-canela text-ink hover:text-terra transition-all duration-300 hover:underline"
                      style={{ fontSize: '24px' }}
                    >
                      info@aetier.com
                    </a>
                  </div>

                  {/* Social Channels */}
                  <div>
                    <div 
                      className="font-satoshi text-stone uppercase tracking-[0.1em] mb-3"
                      style={{ fontSize: '12px' }}
                    >
                      Follow Our Journal
                    </div>
                    <div className="space-y-2">
                      <a 
                        href="https://linkedin.com/company/aetier"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-canela text-ink hover:text-terra transition-all duration-300 hover:underline"
                        style={{ fontSize: '24px' }}
                      >
                        LinkedIn
                      </a>
                      <a 
                        href="https://instagram.com/aetier"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-canela text-ink hover:text-terra transition-all duration-300 hover:underline"
                        style={{ fontSize: '24px' }}
                      >
                        Instagram
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile: Single Column Stacked */}
            <div className="md:hidden">
              
              {/* Headline */}
              <h1 
                className="font-canela text-ink leading-[1.1] tracking-[-0.02em] mb-8"
                style={{ fontSize: 'clamp(48px, 10vw, 72px)' }}
              >
                Let's Begin.
              </h1>
              
              {/* Descriptive Paragraph */}
              <p 
                className="font-satoshi text-ink leading-[1.6] mb-8"
                style={{ fontSize: '18px' }}
              >
                Our studio is located in the heart of the city, but our partnerships are global. For new business inquiries, collaborations, or to simply start a dialogue, please use the channels below. We review every submission with care.
              </p>
              
              {/* Abstract Visual (Full Width) */}
              <div className="relative overflow-hidden rounded-lg bg-fog min-h-[300px] mb-12 flex items-center justify-center">
                <img 
                  src="/assets/images/contact/connection-visual.jpg"
                  alt="Connection and conversation visual"
                  className="w-full h-full object-cover opacity-90"
                  onError={(e) => {
                    console.error('Failed to load connection-visual.jpg:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                  onLoad={() => console.log('Loaded connection-visual.jpg')}
                />
              </div>
              
              {/* Contact Points (Cleanly Stacked and Left-Aligned) */}
              <div className="space-y-8">
                
                {/* New Business */}
                <div>
                  <div 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] mb-3"
                    style={{ fontSize: '12px' }}
                  >
                    New Projects
                  </div>
                  <a 
                    href="mailto:studio@aetier.com"
                    className="font-canela text-ink hover:text-terra transition-all duration-300 hover:underline"
                    style={{ fontSize: '24px' }}
                  >
                    studio@aetier.com
                  </a>
                </div>

                {/* General Inquiries */}
                <div>
                  <div 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] mb-3"
                    style={{ fontSize: '12px' }}
                  >
                    General Inquiries
                  </div>
                  <a 
                    href="mailto:info@aetier.com"
                    className="font-canela text-ink hover:text-terra transition-all duration-300 hover:underline"
                    style={{ fontSize: '24px' }}
                  >
                    info@aetier.com
                  </a>
                </div>

                {/* Social Channels */}
                <div>
                  <div 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] mb-3"
                    style={{ fontSize: '12px' }}
                  >
                    Follow Our Journal
                  </div>
                  <div className="space-y-2">
                    <a 
                      href="https://linkedin.com/company/aetier"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-canela text-ink hover:text-terra transition-all duration-300 hover:underline"
                      style={{ fontSize: '24px' }}
                    >
                      LinkedIn
                    </a>
                    <a 
                      href="https://instagram.com/aetier"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-canela text-ink hover:text-terra transition-all duration-300 hover:underline"
                      style={{ fontSize: '24px' }}
                    >
                      Instagram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
