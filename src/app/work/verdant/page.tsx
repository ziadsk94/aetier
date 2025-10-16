'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function VerdantCaseStudy() {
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
      
      {/* Case Study Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Full-bleed Visual */}
        <div className="absolute inset-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src="/assets/videos/verdant-hero.mp4" type="video/mp4" />
          </video>
          {/* Subtle dark overlay for text legibility */}
          <div className="absolute inset-0 bg-ink/30"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
          <h1 
            className={`font-canela text-parchment leading-[1.1] tracking-[-0.02em] mb-6 transition-all duration-800 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ fontSize: 'clamp(48px, 12vw, 120px)' }}
          >
            VERDANT
          </h1>
          <p 
            className={`font-satoshi text-parchment leading-[1.6] max-w-[60ch] transition-all duration-800 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
            style={{ 
              fontSize: '18px',
              transitionDelay: '200ms'
            }}
          >
            Crafting a sustainable luxury identity for the conscious consumer through authentic storytelling and premium design.
          </p>
        </div>
      </section>

      {/* Project Overview */}
      <section 
        ref={el => sectionRefs.current[0] = el}
        data-section-id="overview"
        className="py-40 px-16 lg:px-16 md:px-12 bg-parchment"
      >
        <div className="max-w-7xl mx-auto">
          {/* Desktop/Tablet: Asymmetrical Layout */}
          <div className={`hidden md:grid grid-cols-12 gap-8 items-start transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            visibleSections.has('overview')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}>
            
            {/* Left Column: The Challenge */}
            <div className="col-span-7">
              <h2 
                className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
                style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
              >
                The Challenge
              </h2>
              <p 
                className="font-satoshi text-ink leading-[1.6]"
                style={{ fontSize: '18px' }}
              >
                Verdant faced the challenge of positioning itself as a premium sustainable brand in a market saturated with greenwashing. How do you create a luxury identity that feels both authentic to environmental values and aspirational to discerning consumers who demand both quality and conscience?
              </p>
            </div>

            {/* Right Column: Project Details */}
            <div className="col-span-5">
              <div className="space-y-6">
                <div>
                  <span 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] block mb-2"
                    style={{ fontSize: '12px' }}
                  >
                    Client
                  </span>
                  <span 
                    className="font-satoshi text-ink"
                    style={{ fontSize: '16px' }}
                  >
                    Verdant Luxury
                  </span>
                </div>
                <div>
                  <span 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] block mb-2"
                    style={{ fontSize: '12px' }}
                  >
                    Services
                  </span>
                  <span 
                    className="font-satoshi text-ink"
                    style={{ fontSize: '16px' }}
                  >
                    Brand Identity, Packaging Design, Digital Strategy
                  </span>
                </div>
                <div>
                  <span 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] block mb-2"
                    style={{ fontSize: '12px' }}
                  >
                    Year
                  </span>
                  <span 
                    className="font-satoshi text-ink"
                    style={{ fontSize: '16px' }}
                  >
                    2025
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile: Single Column Stacked */}
          <div className={`md:hidden transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            visibleSections.has('overview')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}>
            <h2 
              className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
              style={{ fontSize: 'clamp(28px, 6vw, 40px)' }}
            >
              The Challenge
            </h2>
            <p 
              className="font-satoshi text-ink leading-[1.6] mb-8"
              style={{ fontSize: '18px' }}
            >
              Verdant faced the challenge of positioning itself as a premium sustainable brand in a market saturated with greenwashing. How do you create a luxury identity that feels both authentic to environmental values and aspirational to discerning consumers who demand both quality and conscience?
            </p>
            
            <div className="space-y-6">
              <div>
                <span 
                  className="font-satoshi text-stone uppercase tracking-[0.1em] block mb-2"
                  style={{ fontSize: '12px' }}
                >
                  Client
                </span>
                <span 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  Verdant Luxury
                </span>
              </div>
              <div>
                <span 
                  className="font-satoshi text-stone uppercase tracking-[0.1em] block mb-2"
                  style={{ fontSize: '12px' }}
                >
                  Services
                </span>
                <span 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  Brand Identity, Packaging Design, Digital Strategy
                </span>
              </div>
              <div>
                <span 
                  className="font-satoshi text-stone uppercase tracking-[0.1em] block mb-2"
                  style={{ fontSize: '12px' }}
                >
                  Year
                </span>
                <span 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  2025
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase: The Solution */}
      <section 
        ref={el => sectionRefs.current[1] = el}
        data-section-id="showcase"
        className="py-40 px-16 lg:px-16 md:px-12 bg-parchment"
      >
        <div className="max-w-7xl mx-auto">
          <div className="transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] opacity-100 translate-y-0">
            
            {/* Full-width Brand Identity Image */}
            <div className="mb-20">
              <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                  <img 
                    src="/assets/images/featured/verdant/verdant-1.png"
                    alt="Verdant brand identity in natural setting"
                    className="w-full h-auto"
                    onError={(e) => {
                      console.error('Failed to load verdant-1.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded verdant-1.png')}
                  />
              </div>
            </div>

            {/* Two-column Packaging Section */}
            <div className="grid grid-cols-12 gap-8 items-center mb-20">
              <div className="col-span-6">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[300px] flex items-center justify-center">
                  <img 
                    src="/assets/images/featured/verdant/verdant-packaging.png"
                    alt="Verdant packaging design details"
                    className="w-full h-auto"
                    onError={(e) => {
                      console.error('Failed to load verdant-packaging.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded verdant-packaging.png')}
                  />
                </div>
              </div>
              <div className="col-span-6">
                <h3 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-4"
                  style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
                >
                  Sustainable Luxury
                </h3>
                <p 
                  className="font-satoshi text-ink leading-[1.6]"
                  style={{ fontSize: '18px' }}
                >
                  We created a packaging system that feels both premium and responsible. Every material choice tells a story of sustainability, while the tactile experience reinforces the luxury positioning through thoughtful details and refined finishes.
                </p>
              </div>
            </div>

            {/* Digital Experience Mockup */}
            <div className="mb-20">
              <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                  <img 
                    src="/assets/images/featured/verdant/verdant-2.png"
                    alt="Verdant digital experience design"
                    className="w-full h-auto"
                    onError={(e) => {
                      console.error('Failed to load verdant-2.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded verdant-2.png')}
                  />
              </div>
              <p 
                className="font-satoshi text-stone mt-4"
                style={{ fontSize: '14px' }}
              >
                The digital experience balances environmental storytelling with luxury commerce, creating an immersive journey that educates while it sells.
              </p>
            </div>

            {/* Brand Detail Section */}
            <div className="grid grid-cols-12 gap-8 items-center">
              <div className="col-span-8">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[300px] flex items-center justify-center">
                  <img 
                    src="/assets/images/featured/verdant/verdant-3.png"
                    alt="Verdant brand detail and typography"
                    className="w-full h-auto"
                    onError={(e) => {
                      console.error('Failed to load verdant-3.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded verdant-3.png')}
                  />
                </div>
              </div>
              <div className="col-span-4">
                <h3 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-4"
                  style={{ fontSize: 'clamp(20px, 2.5vw, 24px)' }}
                >
                  Authentic Storytelling
                </h3>
                <p 
                  className="font-satoshi text-ink leading-[1.6]"
                  style={{ fontSize: '16px' }}
                >
                  Every element of the brand system reinforces the authentic sustainability narrative, from the organic typography choices to the earth-toned color palette that feels both natural and sophisticated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Impact */}
      <section 
        ref={el => sectionRefs.current[2] = el}
        data-section-id="impact"
        className="py-40 px-16 lg:px-16 md:px-12 bg-parchment"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            visibleSections.has('impact')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}>
            
            {/* Client Testimonial */}
            <blockquote 
              className="font-canela text-ink leading-[1.2] tracking-[-0.015em] mb-12"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
            >
              "AETIER helped us transcend the typical sustainable brand positioning. We now have an identity that feels both authentically green and genuinely luxurious."
            </blockquote>
            <cite 
              className="font-satoshi text-stone block mb-16"
              style={{ fontSize: '16px' }}
            >
              — Marcus Chen, Founder, Verdant Luxury
            </cite>

            {/* Key Results */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div 
                  className="font-satoshi text-ink font-bold mb-2"
                  style={{ fontSize: '32px' }}
                >
                  +200%
                </div>
                <div 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  Brand Recognition
                </div>
              </div>
              <div className="text-center">
                <div 
                  className="font-satoshi text-ink font-bold mb-2"
                  style={{ fontSize: '32px' }}
                >
                  +85%
                </div>
                <div 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  Premium Pricing Acceptance
                </div>
              </div>
              <div className="text-center">
                <div 
                  className="font-satoshi text-ink font-bold mb-2"
                  style={{ fontSize: '32px' }}
                >
                  3x
                </div>
                <div 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  Social Media Engagement
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Navigation */}
      <section 
        ref={el => sectionRefs.current[3] = el}
        data-section-id="navigation"
        className="py-20 px-16 lg:px-16 md:px-12 bg-parchment border-t border-fog"
      >
        <div className="max-w-7xl mx-auto">
          <div className={`transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            visibleSections.has('navigation')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}>
            <Link 
              href="/work/norlan"
              className="group flex items-center justify-center space-x-4"
            >
              <div className="text-center">
                <div 
                  className="font-satoshi text-stone uppercase tracking-[0.1em] mb-2"
                  style={{ fontSize: '12px' }}
                >
                  Next Project
                </div>
                <div 
                  className="font-canela text-ink group-hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '32px' }}
                >
                  Norlan
                </div>
              </div>
              <span 
                className="font-satoshi text-ink group-hover:text-terra transition-all duration-300 group-hover:translate-x-1"
                style={{ fontSize: '24px' }}
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
