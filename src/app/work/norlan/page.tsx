'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NorlanCaseStudy() {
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
            <source src="/assets/videos/norlan-hero.mp4" type="video/mp4" />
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
            NORLAN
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
            Building a premium audio brand that speaks to discerning listeners through sophisticated design and uncompromising quality.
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
                Norlan needed to establish itself in the crowded premium audio market dominated by established brands. How do you create a brand identity that conveys both technical excellence and emotional resonance for audiophiles who value both performance and aesthetic sophistication?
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
                    Norlan Audio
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
                    Brand Strategy, Product Design, Digital Experience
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
              Norlan needed to establish itself in the crowded premium audio market dominated by established brands. How do you create a brand identity that conveys both technical excellence and emotional resonance for audiophiles who value both performance and aesthetic sophistication?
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
                  Norlan Audio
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
                  Brand Strategy, Product Design, Digital Experience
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
            
            {/* Full-width Product Hero Image */}
            <div className="mb-20">
              <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                  <img 
                    src="/assets/images/featured/norlan/norlan-1.png"
                    alt="Norlan premium audio product in studio setting"
                    className="w-full h-auto"
                    onError={(e) => {
                      console.error('Failed to load norlan-1.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded norlan-1.png')}
                  />
              </div>
            </div>

            {/* Two-column Brand Identity Section */}
            <div className="grid grid-cols-12 gap-8 items-center mb-20">
              <div className="col-span-6">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[300px] flex items-center justify-center">
                  <img 
                    src="/assets/images/featured/norlan/norlan-packging.png"
                    alt="Norlan brand identity and typography system"
                    className="w-full h-auto"
                    onError={(e) => {
                      console.error('Failed to load norlan-packging.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded norlan-packging.png')}
                  />
                </div>
              </div>
              <div className="col-span-6">
                <h3 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-4"
                  style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
                >
                  Technical Sophistication
                </h3>
                <p 
                  className="font-satoshi text-ink leading-[1.6]"
                  style={{ fontSize: '18px' }}
                >
                  We developed a brand system that balances technical precision with emotional appeal. The typography and visual language communicate both the engineering excellence and the premium experience that discerning audiophiles expect.
                </p>
              </div>
            </div>

            {/* Product Design Showcase */}
            <div className="mb-20">
              <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                  <img 
                    src="/assets/images/featured/norlan/norlan-laptop.png"
                    alt="Norlan product design and engineering details"
                    className="w-full h-auto"
                    onError={(e) => {
                      console.error('Failed to load norlan-laptop.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded norlan-laptop.png')}
                  />
              </div>
              <p 
                className="font-satoshi text-stone mt-4"
                style={{ fontSize: '14px' }}
              >
                Every design decision prioritizes both acoustic performance and aesthetic refinement, creating products that are as beautiful as they are functional.
              </p>
            </div>

            {/* Digital Experience Detail */}
            <div className="grid grid-cols-12 gap-8 items-center">
              <div className="col-span-8">
                <div className="relative overflow-hidden rounded-lg bg-fog min-h-[300px] flex items-center justify-center">
                  <img 
                    src="/assets/images/featured/norlan/norlan-4.png"
                    alt="Norlan digital experience and interface design"
                    className="w-full h-auto"
                    onError={(e) => {
                      console.error('Failed to load norlan-4.png:', e);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Loaded norlan-4.png')}
                  />
                </div>
              </div>
              <div className="col-span-4">
                <h3 
                  className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-4"
                  style={{ fontSize: 'clamp(20px, 2.5vw, 24px)' }}
                >
                  Immersive Experience
                </h3>
                <p 
                  className="font-satoshi text-ink leading-[1.6]"
                  style={{ fontSize: '16px' }}
                >
                  The digital experience reflects the same attention to detail found in the physical products, creating a cohesive brand journey that speaks to the sophisticated tastes of audio enthusiasts.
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
              "AETIER understood that our customers don't just buy audio equipment—they invest in experiences. The brand they created perfectly captures both our technical excellence and our commitment to aesthetic sophistication."
            </blockquote>
            <cite 
              className="font-satoshi text-stone block mb-16"
              style={{ fontSize: '16px' }}
            >
              — David Kim, CEO, Norlan Audio
            </cite>

            {/* Key Results */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div 
                  className="font-satoshi text-ink font-bold mb-2"
                  style={{ fontSize: '32px' }}
                >
                  +180%
                </div>
                <div 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  Premium Market Share
                </div>
              </div>
              <div className="text-center">
                <div 
                  className="font-satoshi text-ink font-bold mb-2"
                  style={{ fontSize: '32px' }}
                >
                  +65%
                </div>
                <div 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  Average Order Value
                </div>
              </div>
              <div className="text-center">
                <div 
                  className="font-satoshi text-ink font-bold mb-2"
                  style={{ fontSize: '32px' }}
                >
                  4.8/5
                </div>
                <div 
                  className="font-satoshi text-ink"
                  style={{ fontSize: '16px' }}
                >
                  Customer Satisfaction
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
              href="/work"
              className="group flex items-center justify-center space-x-4"
            >
              <div className="text-center">
                <div 
                  className="font-satoshi text-stone uppercase tracking-[0.1em] mb-2"
                  style={{ fontSize: '12px' }}
                >
                  All Projects
                </div>
                <div 
                  className="font-canela text-ink group-hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '32px' }}
                >
                  View All Work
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
