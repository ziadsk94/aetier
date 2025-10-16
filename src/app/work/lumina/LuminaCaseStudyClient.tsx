'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function LuminaCaseStudyClient() {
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
            <source src="/assets/videos/lumina-hero.mp4" type="video/mp4" />
          </video>
          {/* Subtle dark overlay for text legibility */}
          <div className="absolute inset-0 bg-ink/30"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-16 lg:px-16 md:px-12">
          <div className="max-w-4xl mx-auto">
            <h1 
              className="font-canela text-parchment leading-[1.1] tracking-[-0.02em] mb-6"
              style={{ fontSize: 'clamp(48px, 12vw, 120px)' }}
            >
              LUMINA
            </h1>
            <p 
              className="font-satoshi text-parchment leading-[1.6]"
              style={{ fontSize: '18px' }}
            >
              Reimagining a heritage skincare brand for a digital-first audience
            </p>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section 
        ref={el => sectionRefs.current[0] = el}
        data-section-id="overview"
        className="py-20 px-16 lg:px-16 md:px-12 bg-parchment"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Challenge Narrative */}
            <div className="col-span-12 md:col-span-7">
              <h2 
                className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6"
                style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}
              >
                The Challenge
              </h2>
              <p 
                className="font-satoshi text-ink leading-[1.7]"
                style={{ fontSize: '18px' }}
              >
                Lumina Skincare had built a loyal following over decades, but their digital presence felt disconnected from their premium positioning. The challenge was to bridge the gap between their heritage craftsmanship and the expectations of a modern, digitally-native audience while maintaining the brand's core values of quality and authenticity.
              </p>
            </div>

            {/* Right Column: Project Details */}
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <div className="space-y-6">
                <div>
                  <div 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] mb-2"
                    style={{ fontSize: '12px' }}
                  >
                    Client
                  </div>
                  <div 
                    className="font-satoshi text-ink"
                    style={{ fontSize: '16px' }}
                  >
                    Lumina Skincare
                  </div>
                </div>
                
                <div>
                  <div 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] mb-2"
                    style={{ fontSize: '12px' }}
                  >
                    Services
                  </div>
                  <div 
                    className="font-satoshi text-ink"
                    style={{ fontSize: '16px' }}
                  >
                    Brand Strategy, Digital Experience, E-commerce
                  </div>
                </div>
                
                <div>
                  <div 
                    className="font-satoshi text-stone uppercase tracking-[0.1em] mb-2"
                    style={{ fontSize: '12px' }}
                  >
                    Year
                  </div>
                  <div 
                    className="font-satoshi text-ink"
                    style={{ fontSize: '16px' }}
                  >
                    2025
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase */}
      <section 
        ref={el => sectionRefs.current[1] = el}
        data-section-id="showcase"
        className="py-20 px-16 lg:px-16 md:px-12 bg-parchment"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Full-width Website Image */}
          <div className="mb-20">
            <div className="relative overflow-hidden rounded-lg bg-fog min-h-[600px] flex items-center justify-center">
              <img 
                src="/assets/images/featured/lumina/lumina-website.png"
                alt="Lumina website design"
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Failed to load lumina-website.png:', e);
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={() => console.log('Loaded lumina-website.png')}
              />
            </div>
          </div>

          {/* Two-column Logo and Description */}
          <div className="grid grid-cols-12 gap-8 items-center mb-20">
            <div className="col-span-12 md:col-span-6">
              <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                <img 
                  src="/assets/images/featured/lumina/lumina-logo.png"
                  alt="Lumina logo design"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error('Failed to load lumina-logo.png:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                  onLoad={() => console.log('Loaded lumina-logo.png')}
                />
              </div>
            </div>
            <div className="col-span-12 md:col-span-6">
              <h3 
                className="font-canela text-ink leading-[1.1] mb-4"
                style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
              >
                Identity Refinement
              </h3>
              <p 
                className="font-satoshi text-ink leading-[1.6]"
                style={{ fontSize: '16px' }}
              >
                We refined the Lumina identity to feel more contemporary while preserving its heritage. The new logo system works seamlessly across digital and physical touchpoints, creating a cohesive brand experience that feels both premium and accessible.
              </p>
            </div>
          </div>

          {/* Mobile Experience */}
          <div className="mb-20">
            <div className="relative overflow-hidden rounded-lg bg-fog min-h-[500px] flex items-center justify-center">
              <img 
                src="/assets/images/featured/lumina/lumina-mobile.png"
                alt="Lumina mobile experience"
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Failed to load lumina-mobile.png:', e);
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={() => console.log('Loaded lumina-mobile.png')}
              />
            </div>
          </div>

          {/* Micro-interactions Detail */}
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-12 md:col-span-8">
              <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
                <img 
                  src="/assets/images/featured/lumina/lumina-micro.png"
                  alt="Lumina micro-interactions"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error('Failed to load lumina-micro.png:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                  onLoad={() => console.log('Loaded lumina-micro.png')}
                />
              </div>
            </div>
            <div className="col-span-12 md:col-span-4">
              <p 
                className="font-satoshi text-stone italic"
                style={{ fontSize: '14px' }}
              >
                Subtle animations and micro-interactions enhance the premium feel while maintaining usability across all devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Impact */}
      <section 
        ref={el => sectionRefs.current[2] = el}
        data-section-id="impact"
        className="py-20 px-16 lg:px-16 md:px-12 bg-parchment"
      >
        <div className="max-w-4xl mx-auto text-center">
          <blockquote 
            className="font-canela text-ink leading-[1.2] mb-12"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          >
            "AETIER transformed our digital presence while honoring our heritage. The results speak for themselves."
          </blockquote>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div 
                className="font-satoshi text-ink font-bold mb-2"
                style={{ fontSize: '32px' }}
              >
                +150%
              </div>
              <div 
                className="font-satoshi text-ink"
                style={{ fontSize: '16px' }}
              >
                Social Engagement
              </div>
            </div>
            <div className="text-center">
              <div 
                className="font-satoshi text-ink font-bold mb-2"
                style={{ fontSize: '32px' }}
              >
                +40%
              </div>
              <div 
                className="font-satoshi text-ink"
                style={{ fontSize: '16px' }}
              >
                Conversion Rate
              </div>
            </div>
            <div className="text-center">
              <div 
                className="font-satoshi text-ink font-bold mb-2"
                style={{ fontSize: '32px' }}
              >
                2x
              </div>
              <div 
                className="font-satoshi text-ink"
                style={{ fontSize: '16px' }}
              >
                Return on Ad Spend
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
          <div className="opacity-100 translate-y-0">
            <Link 
              href="/work/verdant"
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
                  VERDANT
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
