'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ServicesPageClient() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    // Intersection Observer for section animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(entry.target.dataset.sectionId));
          }
        });
      },
      { threshold: 0.3 }
    );

    const sectionElements = sectionRefs.current.filter(Boolean);
    sectionElements.forEach(el => observer.observe(el));

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-parchment">
      <Header />
      
      {/* Page Hero */}
      <section className="py-40 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-7xl mx-auto">
          <div 
            className={`transition-all duration-800 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <h1 
              className="font-canela text-ink leading-[1.1] tracking-[-0.02em] mb-8"
              style={{ fontSize: 'clamp(72px, 8vw, 120px)' }}
            >
              The Anatomy of Impact.
            </h1>
            <p 
              className="font-satoshi text-ink leading-[1.6] max-w-[60ch]"
              style={{ fontSize: '18px' }}
            >
              Our disciplines are designed to work in concert, building brands that are not only seen, but felt and remembered. We integrate strategy, design, and narrative into a single, cohesive force.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Disciplines Section */}
      <section 
        ref={el => sectionRefs.current[0] = el}
        data-section-id="disciplines"
        className="py-40 px-16 lg:px-16 md:px-12 bg-parchment"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Module 1: Brand Strategy & Identity */}
          <div className="mb-40 opacity-100 translate-y-0">
            {/* Desktop/Tablet: Asymmetrical Layout */}
            <div className="hidden md:grid grid-cols-12 gap-8 items-center">
              {/* Visual Element (Columns 1-5) */}
              <div className="col-span-5">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                  <img 
                    src="/assets/images/services/brand-strategy.png"
                    alt="Brand Strategy & Identity visual"
                    className="w-full h-full object-cover opacity-90"
                    onError={(e) => {
                      console.error('Failed to load brand-strategy.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded brand-strategy.png')}
                  />
                </div>
              </div>

              {/* Air Gap (Column 6) */}
              <div className="col-span-1"></div>

              {/* Text Content (Columns 7-11) */}
              <div className="col-span-5">
                <h2 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
                  style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
                >
                  01 / Brand Strategy & Identity
                </h2>
                <p 
                  className="font-satoshi text-ink leading-[1.6] mb-8"
                  style={{ fontSize: '18px' }}
                >
                  Before a brand can resonate, it must have a clear and resonant voice. We begin at the core, defining the foundational principles, narrative, and positioning that will guide every decision. This is the art of building a brand from the inside out.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Brand Architecture
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Audience Research
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Positioning & Messaging
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Naming & Verbal Identity
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Logo & Visual Identity Systems
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Brand Guidelines
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Mobile: Single Column Stacked */}
            <div className="md:hidden">
              {/* Visual Element (Full Width) */}
              <div className="w-full mb-8">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[300px] flex items-center justify-center">
                  <img 
                    src="/assets/images/services/brand-strategy.png"
                    alt="Brand Strategy & Identity visual"
                    className="w-full h-full object-cover opacity-90"
                    onError={(e) => {
                      console.error('Failed to load brand-strategy.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded brand-strategy.png')}
                  />
                </div>
              </div>

              {/* Text Content (Left Aligned) */}
              <div className="w-full">
                <h2 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
                  style={{ fontSize: 'clamp(28px, 6vw, 40px)' }}
                >
                  01 / Brand Strategy & Identity
                </h2>
                <p 
                  className="font-satoshi text-ink leading-[1.6] mb-8"
                  style={{ fontSize: '18px' }}
                >
                  Before a brand can resonate, it must have a clear and resonant voice. We begin at the core, defining the foundational principles, narrative, and positioning that will guide every decision. This is the art of building a brand from the inside out.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Brand Architecture
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Audience Research
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Positioning & Messaging
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Naming & Verbal Identity
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Logo & Visual Identity Systems
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Brand Guidelines
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Module 2: Digital Experience & Design */}
          <div className="mb-40 opacity-100 translate-y-0">
            {/* Desktop/Tablet: Inverted Asymmetrical Layout */}
            <div className="hidden md:grid grid-cols-12 gap-8 items-center">
              {/* Text Content (Columns 2-6) */}
              <div className="col-span-5 col-start-2">
                <h2 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
                  style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
                >
                  02 / Digital Experience & Design
                </h2>
                <p 
                  className="font-satoshi text-ink leading-[1.6] mb-8"
                  style={{ fontSize: '18px' }}
                >
                  A brand's digital presence is its most dynamic and interactive expression. We design and build seamless digital ecosystems that are intuitive, emotive, and impeccably crafted. Our focus is on timeless design and subtle motion that enhances usability without distraction.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      UI/UX Strategy & Design
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Website & App Development
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      E-commerce Platforms
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Interactive Prototypes
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Design Systems
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Motion & Interaction Design
                    </li>
                  </ul>
                </div>
              </div>

              {/* Air Gap (Column 7) */}
              <div className="col-span-1"></div>

              {/* Visual Element (Columns 8-12) */}
              <div className="col-span-5">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                  <img 
                    src="/assets/images/services/digital.png"
                    alt="Digital Experience & Design visual"
                    className="w-full h-full object-cover opacity-90"
                    onError={(e) => {
                      console.error('Failed to load digital.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded digital.png')}
                  />
                </div>
              </div>
            </div>

            {/* Mobile: Single Column Stacked */}
            <div className="md:hidden">
              {/* Visual Element (Full Width) */}
              <div className="w-full mb-8">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[300px] flex items-center justify-center">
                  <img 
                    src="/assets/images/services/digital.png"
                    alt="Digital Experience & Design visual"
                    className="w-full h-full object-cover opacity-90"
                    onError={(e) => {
                      console.error('Failed to load digital.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded digital.png')}
                  />
                </div>
              </div>

              {/* Text Content (Left Aligned) */}
              <div className="w-full">
                <h2 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
                  style={{ fontSize: 'clamp(28px, 6vw, 40px)' }}
                >
                  02 / Digital Experience & Design
                </h2>
                <p 
                  className="font-satoshi text-ink leading-[1.6] mb-8"
                  style={{ fontSize: '18px' }}
                >
                  A brand's digital presence is its most dynamic and interactive expression. We design and build seamless digital ecosystems that are intuitive, emotive, and impeccably crafted. Our focus is on timeless design and subtle motion that enhances usability without distraction.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      UI/UX Strategy & Design
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Website & App Development
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      E-commerce Platforms
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Interactive Prototypes
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Design Systems
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Motion & Interaction Design
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Module 3: Content & Campaigns */}
          <div className="opacity-100 translate-y-0">
            {/* Desktop/Tablet: Asymmetrical Layout (Same as Module 1) */}
            <div className="hidden md:grid grid-cols-12 gap-8 items-center">
              {/* Visual Element (Columns 1-5) */}
              <div className="col-span-5">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                  <img 
                    src="/assets/images/services/content.png"
                    alt="Content & Campaigns visual"
                    className="w-full h-full object-cover opacity-90"
                    onError={(e) => {
                      console.error('Failed to load content.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded content.png')}
                  />
                </div>
              </div>

              {/* Air Gap (Column 6) */}
              <div className="col-span-1"></div>

              {/* Text Content (Columns 7-11) */}
              <div className="col-span-5">
                <h2 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
                  style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
                >
                  03 / Content & Campaigns
                </h2>
                <p 
                  className="font-satoshi text-ink leading-[1.6] mb-8"
                  style={{ fontSize: '18px' }}
                >
                  A great brand platform deserves an equally compelling narrative. We create and distribute content that builds cultural relevance and forges genuine connections. From foundational stories to targeted campaigns, our work is designed to start conversations and inspire action.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Content Strategy
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Campaign Concepting
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Art Direction & Photography
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Copywriting & Tone of Voice
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Social Media Strategy
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Performance Marketing
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Mobile: Single Column Stacked */}
            <div className="md:hidden">
              {/* Visual Element (Full Width) */}
              <div className="w-full mb-8">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[300px] flex items-center justify-center">
                  <img 
                    src="/assets/images/services/content.png"
                    alt="Content & Campaigns visual"
                    className="w-full h-full object-cover opacity-90"
                    onError={(e) => {
                      console.error('Failed to load content.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded content.png')}
                  />
                </div>
              </div>

              {/* Text Content (Left Aligned) */}
              <div className="w-full">
                <h2 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
                  style={{ fontSize: 'clamp(28px, 6vw, 40px)' }}
                >
                  03 / Content & Campaigns
                </h2>
                <p 
                  className="font-satoshi text-ink leading-[1.6] mb-8"
                  style={{ fontSize: '18px' }}
                >
                  A great brand platform deserves an equally compelling narrative. We create and distribute content that builds cultural relevance and forges genuine connections. From foundational stories to targeted campaigns, our work is designed to start conversations and inspire action.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Content Strategy
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Campaign Concepting
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Art Direction & Photography
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Copywriting & Tone of Voice
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Social Media Strategy
                    </li>
                    <li className="font-satoshi text-ink" style={{ fontSize: '16px' }}>
                      Performance Marketing
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concluding CTA */}
      <section 
        ref={el => sectionRefs.current[1] = el}
        data-section-id="cta"
        className="py-40 px-16 lg:px-16 md:px-12 bg-parchment"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="opacity-100 translate-y-0">
            <h2 
              className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-8"
              style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
            >
              Ready to build with intention?
            </h2>
            <Link 
              href="/contact"
              className="group inline-flex items-center font-satoshi text-terra uppercase tracking-[0.05em] transition-all duration-300 hover:translate-x-1"
              style={{ fontSize: '18px' }}
            >
              Begin the Conversation
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
