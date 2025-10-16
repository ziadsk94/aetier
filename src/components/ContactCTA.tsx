'use client';

import { useState, useEffect, useRef } from 'react';

export default function ContactCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-40 px-16 lg:px-16 md:px-12 bg-parchment"
      style={{ paddingTop: '160px', paddingBottom: '240px' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Desktop/Tablet: Asymmetrical Layout */}
        <div className="hidden md:grid grid-cols-12 gap-8">
          
          {/* Invitation (Columns 1-6) */}
          <div className="col-span-6">
            <h2 
              className={`font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-8 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-5'
              }`}
              style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
            >
              Begin the Conversation.
            </h2>
            
            <p 
              className={`font-satoshi text-ink leading-[1.6] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-5'
              }`}
              style={{ 
                fontSize: '18px',
                transitionDelay: '150ms'
              }}
            >
              We partner with a select group of ambitious brands. If you have a challenge that requires clarity and intention, we would be delighted to hear from you.
            </p>
          </div>

          {/* Air Gap (Columns 7-8) */}
          <div className="col-span-2"></div>

          {/* Action Points (Columns 9-12) */}
          <div className="col-span-4">
            <div 
              className={`space-y-6 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              {/* Primary CTA */}
              <a
                href="mailto:studio@aetier.com"
                className="group block"
                onMouseEnter={() => setHoveredLink('primary')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <div className="relative inline-block">
                  <span 
                    className={`font-satoshi transition-colors duration-300 ${
                      hoveredLink === 'primary' ? 'text-terra' : 'text-ink'
                    }`}
                    style={{ fontSize: '20px' }}
                  >
                    Start a Dialogue
                  </span>
                  <div 
                    className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-300 ease-out ${
                      hoveredLink === 'primary' ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>
              </a>

              {/* Secondary CTA */}
              <a
                href="/schedule"
                className="group block"
                onMouseEnter={() => setHoveredLink('secondary')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <div className="relative inline-block">
                  <span 
                    className={`font-satoshi transition-colors duration-300 ${
                      hoveredLink === 'secondary' ? 'text-terra' : 'text-ink'
                    }`}
                    style={{ fontSize: '20px' }}
                  >
                    Schedule an Introduction
                    <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                  <div 
                    className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-300 ease-out ${
                      hoveredLink === 'secondary' ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile: Single Column Stacked Layout */}
        <div className="md:hidden">
          {/* Invitation */}
          <div className="mb-12">
            <h2 
              className={`font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-8 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-5'
              }`}
              style={{ fontSize: 'clamp(40px, 6vw, 60px)' }}
            >
              Begin the Conversation.
            </h2>
            
            <p 
              className={`font-satoshi text-ink leading-[1.6] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-5'
              }`}
              style={{ 
                fontSize: '18px',
                transitionDelay: '150ms'
              }}
            >
              We partner with a select group of ambitious brands. If you have a challenge that requires clarity and intention, we would be delighted to hear from you.
            </p>
          </div>

          {/* Action Points */}
          <div 
            className={`space-y-6 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* Primary CTA */}
            <a
              href="mailto:studio@aetier.com"
              className="group block"
              onMouseEnter={() => setHoveredLink('primary')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <div className="relative inline-block">
                <span 
                  className={`font-satoshi transition-colors duration-300 ${
                    hoveredLink === 'primary' ? 'text-terra' : 'text-ink'
                  }`}
                  style={{ fontSize: '20px' }}
                >
                  Start a Dialogue
                </span>
                <div 
                  className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-300 ease-out ${
                    hoveredLink === 'primary' ? 'w-full' : 'w-0'
                  }`}
                ></div>
              </div>
            </a>

            {/* Secondary CTA */}
            <a
              href="/schedule"
              className="group block"
              onMouseEnter={() => setHoveredLink('secondary')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <div className="relative inline-block">
                <span 
                  className={`font-satoshi transition-colors duration-300 ${
                    hoveredLink === 'secondary' ? 'text-terra' : 'text-ink'
                  }`}
                  style={{ fontSize: '20px' }}
                >
                  Schedule an Introduction
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
                <div 
                  className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-300 ease-out ${
                    hoveredLink === 'secondary' ? 'w-full' : 'w-0'
                  }`}
                ></div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
