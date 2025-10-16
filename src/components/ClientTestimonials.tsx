'use client';

import { useState, useEffect } from 'react';

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'AETIER has a unique ability to distill complexity into its most elegant and effective form. They didn\'t just give us a new website; they gave us a language and a platform that finally articulated our true value in the market. The clarity they provided has been foundational to our growth.',
    name: 'Julian Hayes',
    title: 'Founder & CEO',
    company: 'Arcsecond'
  },
  {
    id: '2',
    quote: 'Working with AETIER felt less like hiring an agency and more like gaining a strategic partner. Their team is a rare blend of sharp strategic insight and obsessive design craft. The final result was a digital experience that is not only beautiful but performs with quiet, effortless precision.',
    name: 'Elara Vance',
    title: 'Founder',
    company: 'OAK & FIG'
  },
  {
    id: '3',
    quote: 'The process was as refined as the product. From the initial discovery sessions to final delivery, every step was intentional, collaborative, and insightful. AETIER delivered a brand identity that felt both timeless and perfectly suited for the future of our industry.',
    name: 'Marcus Thorne',
    title: 'Head of Brand',
    company: 'Norlan'
  }
];

export default function ClientTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  // Touch handling for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextTestimonial();
    } else if (isRightSwipe) {
      prevTestimonial();
    }
  };

  // Auto-advance (optional)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      className="relative py-40 px-16 lg:px-16 md:px-12 bg-parchment"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="max-w-7xl mx-auto">
        {/* Desktop/Tablet: Full-width testimonial */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Testimonial Content */}
            <div className="text-center py-40">
              {/* Quote with decorative quotation marks */}
              <div className="relative">
                {/* Decorative quotation marks */}
                <div className="absolute -top-8 -left-8 text-stone/30" style={{ fontSize: '120px', lineHeight: '1' }}>
                  "
                </div>
                <div className="absolute -bottom-8 -right-8 text-stone/30" style={{ fontSize: '120px', lineHeight: '1' }}>
                  "
                </div>
                
                {/* Quote text */}
                <blockquote 
                  className="font-canela text-ink leading-[1.4] transition-opacity duration-400"
                  style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
                >
                  {testimonials[currentIndex].quote}
                </blockquote>
              </div>

              {/* Attribution */}
              <div className="mt-8">
                <div className="font-satoshi text-stone font-medium" style={{ fontSize: '16px' }}>
                  {testimonials[currentIndex].name}
                </div>
                <div className="font-satoshi text-stone font-normal mt-1" style={{ fontSize: '16px' }}>
                  {testimonials[currentIndex].title}, {testimonials[currentIndex].company}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Swipe-enabled testimonial */}
        <div className="md:hidden">
          <div className="text-center py-20">
            {/* Quote with decorative quotation marks */}
            <div className="relative">
              {/* Decorative quotation marks */}
              <div className="absolute -top-6 -left-6 text-stone/30" style={{ fontSize: '80px', lineHeight: '1' }}>
                "
              </div>
              <div className="absolute -bottom-6 -right-6 text-stone/30" style={{ fontSize: '80px', lineHeight: '1' }}>
                "
              </div>
              
              {/* Quote text */}
              <blockquote 
                className="font-canela text-ink leading-[1.4] transition-opacity duration-400"
                style={{ fontSize: 'clamp(24px, 5vw, 36px)' }}
              >
                {testimonials[currentIndex].quote}
              </blockquote>
            </div>

            {/* Attribution */}
            <div className="mt-8">
              <div className="font-satoshi text-stone font-medium" style={{ fontSize: '16px' }}>
                {testimonials[currentIndex].name}
              </div>
              <div className="font-satoshi text-stone font-normal mt-1" style={{ fontSize: '16px' }}>
                {testimonials[currentIndex].title}, {testimonials[currentIndex].company}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center space-x-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-terra' : 'bg-fog'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
