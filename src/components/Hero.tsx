'use client';

import { useState, useEffect } from 'react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen w-full bg-parchment overflow-hidden">
      {/* Desktop/Tablet: 12-Column Grid Container */}
      <div className="h-full max-w-7xl mx-auto px-16 lg:px-16 md:px-12 hidden md:grid grid-cols-12 gap-4 items-center">
        
        {/* Left Zone - Typographic Content (Columns 1-5) */}
        <div className="col-span-5 flex flex-col justify-center space-y-8">
          
          {/* Primary Headline */}
          <h1 
            className={`font-canela text-ink leading-[1.1] tracking-[-0.02em] transition-all duration-600 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              fontSize: 'clamp(72px, 8vw, 120px)',
              transitionDelay: '500ms'
            }}
          >
            Signal Over Noise.
          </h1>

          {/* Descriptive Paragraph */}
          <div 
            className={`transition-all duration-500 ease-out ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <p 
              className="font-satoshi text-ink leading-[1.6] max-w-[45ch]"
              style={{ fontSize: 'clamp(16px, 2.5vw, 18px)' }}
            >
              We distill complexity into clarity, creating resonant brand strategies for leaders of category-defining companies.
            </p>
          </div>

          {/* Call-to-Action */}
          <div 
            className={`transition-all duration-500 ease-out ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <a 
              href="/process"
              className="group inline-flex items-center font-satoshi text-terra uppercase tracking-[0.05em] transition-all duration-300 hover:translate-x-1"
              style={{ fontSize: '16px' }}
            >
              View Our Process
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        {/* Empty Columns 6-7 for Air Gap */}
        <div className="col-span-2"></div>

        {/* Right Zone - Visual Element (Columns 8-11) */}
        <div className="col-span-4 flex justify-center items-center">
          <div 
            className={`relative w-full max-w-md h-[80vh] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isLoaded 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-[0.98]'
            }`}
            style={{ 
              transitionDelay: '200ms'
            }}
          >
            {/* Atmospheric Video */}
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-95"
            >
              <source src="/assets/videos/hero-vid.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Empty Column 12 for Air Gap */}
        <div className="col-span-1"></div>
      </div>

      {/* Mobile: Single Column Stacked Layout */}
      <div className="md:hidden h-full flex flex-col">
        {/* Visual Element (Top) - Full Width */}
        <div className="w-full h-[60vh] flex justify-center items-center">
          <div 
            className={`relative w-full h-full max-w-sm mx-auto transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isLoaded 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-[0.98]'
            }`}
            style={{ 
              transitionDelay: '200ms'
            }}
          >
            {/* Atmospheric Video */}
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-95"
            >
              <source src="/assets/videos/hero-vid.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Typographic Content (Bottom) */}
        <div className="flex-1 flex flex-col justify-center px-6 pt-12">
          {/* Primary Headline */}
          <h1 
            className={`font-canela text-ink leading-[1.1] tracking-[-0.02em] transition-all duration-600 ease-[cubic-bezier(0.4,0,0.2,1)] mb-6 ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              fontSize: 'clamp(40px, 8vw, 60px)',
              transitionDelay: '500ms'
            }}
          >
            Signal Over Noise.
          </h1>

          {/* Descriptive Paragraph */}
          <div 
            className={`transition-all duration-500 ease-out mb-8 ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <p 
              className="font-satoshi text-ink leading-[1.6]"
              style={{ fontSize: '16px' }}
            >
              We distill complexity into clarity, creating resonant brand strategies for leaders of category-defining companies.
            </p>
          </div>

          {/* Call-to-Action */}
          <div 
            className={`transition-all duration-500 ease-out ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <a 
              href="/process"
              className="group inline-flex items-center font-satoshi text-terra uppercase tracking-[0.05em] transition-all duration-300 hover:translate-x-1"
              style={{ fontSize: '16px' }}
            >
              View Our Process
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Affordance */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center">
          <div 
            className="w-px bg-stone animate-breathe"
            style={{ height: '24px' }}
          ></div>
        </div>
      </div>

    </section>
  );
}
