'use client';

import { useState, useEffect, useRef } from 'react';

export default function BrandPhilosophy() {
  const [isVisible, setIsVisible] = useState(false);
  const [showUnderline, setShowUnderline] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Trigger underline animation 500ms after text appears
          setTimeout(() => {
            setShowUnderline(true);
          }, 500);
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
    >
      <div className="max-w-7xl mx-auto">
        {/* Desktop/Tablet: Asymmetrical Layout */}
        <div className="hidden md:grid grid-cols-12 gap-4 items-start">
          
          {/* Headline (Columns 1-7) */}
          <div className="col-span-7">
            <h2 
              className={`font-canela text-ink leading-[1.1] tracking-[-0.015em] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-5'
              }`}
              style={{
                fontSize: 'clamp(48px, 6vw, 80px)'
              }}
            >
              The Art of Reduction.
            </h2>
          </div>

          {/* Paragraph (Columns 8-12) - Moved from 9-12 to 8-12 for tighter composition */}
          <div className="col-span-5">
            <p 
              className={`font-satoshi text-ink leading-[1.6] max-w-[45ch] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-5'
              }`}
              style={{ 
                fontSize: 'clamp(16px, 2.5vw, 18px)',
                transitionDelay: '150ms'
              }}
            >
              In a landscape of digital excess, we pursue subtraction. Our work isn't about adding more; it's about{' '}
              <span className="relative inline-block">
                refining to the essential
                <span 
                  className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-1000 ease-out ${
                    showUnderline ? 'w-full' : 'w-0'
                  }`}
                  style={{ transitionDelay: showUnderline ? '0ms' : '0ms' }}
                ></span>
              </span>
              . We strip away the superficial to reveal the potent core of a brand's message, creating work that is not just seen, but felt and remembered.
            </p>
          </div>
        </div>

        {/* Mobile: Single Column Stacked Layout */}
        <div className="md:hidden">
          {/* Statement Headline */}
          <h2 
            className={`font-canela text-ink leading-[1.1] tracking-[-0.015em] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] mb-6 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-5'
            }`}
            style={{
              fontSize: 'clamp(40px, 6vw, 60px)'
            }}
          >
            The Art of Reduction.
          </h2>

          {/* Supporting Paragraph */}
          <p 
            className={`font-satoshi text-ink leading-[1.6] max-w-[45ch] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-5'
            }`}
            style={{ 
              fontSize: 'clamp(16px, 2.5vw, 18px)',
              transitionDelay: '150ms'
            }}
          >
            In a landscape of digital excess, we pursue subtraction. Our work isn't about adding more; it's about{' '}
            <span className="relative inline-block">
              refining to the essential
              <span 
                className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-1000 ease-out ${
                  showUnderline ? 'w-full' : 'w-0'
                }`}
                style={{ transitionDelay: showUnderline ? '0ms' : '0ms' }}
              ></span>
            </span>
            . We strip away the superficial to reveal the potent core of a brand's message, creating work that is not just seen, but felt and remembered.
          </p>
        </div>
      </div>
    </section>
  );
}
