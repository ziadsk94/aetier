'use client';

import { useState, useEffect, useRef } from 'react';

interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

const processSteps: ProcessStep[] = [
  {
    id: 'discovery',
    number: '01',
    title: 'Discovery & Immersion',
    description: 'We begin by listening. Through deep-dive workshops and research, we immerse ourselves in your world to understand the core challenge, the audience, and the unique opportunity.'
  },
  {
    id: 'strategy',
    number: '02',
    title: 'Strategy & Definition',
    description: 'With a clear understanding, we define the strategic signal. We craft a focused plan, a core narrative, and a clear brand platform that will guide every subsequent creative decision.'
  },
  {
    id: 'design',
    number: '03',
    title: 'Design & Creation',
    description: 'This is where strategy takes form. Our team of designers and technologists build the visual identity and digital experiences with an obsessive focus on craft, clarity, and emotional resonance.'
  },
  {
    id: 'delivery',
    number: '04',
    title: 'Delivery & Evolution',
    description: 'We launch with precision and remain your strategic partner. We analyze performance, gather insights, and identify opportunities for growth, ensuring the work remains relevant and impactful over time.'
  }
];

export default function OurProcess() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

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

  useEffect(() => {
    const stepObservers = stepRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(processSteps[index].id);
          }
        },
        { 
          threshold: 0.5,
          rootMargin: '-20% 0px -20% 0px'
        }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      stepObservers.forEach(observer => observer?.disconnect());
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-40 px-16 lg:px-16 md:px-12 bg-parchment"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <h2 
          className={`font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-20 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-5'
          }`}
          style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
        >
          The Path to Clarity.
        </h2>

        {/* Process Steps */}
        <div className="space-y-0">
          {processSteps.map((step, index) => (
            <div key={step.id}>
              {/* Process Step */}
              <div 
                ref={el => stepRefs.current[index] = el}
                className={`transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + (index * 150)}ms` }}
              >
                <div className="py-12">
                  <div className="flex items-start">
                    {/* Step Number */}
                    <div className="flex-shrink-0 mr-8">
                      <span 
                        className={`font-canela transition-colors duration-500 ${
                          activeStep === step.id ? 'text-terra' : 'text-stone'
                        }`}
                        style={{ fontSize: '72px', lineHeight: '1' }}
                      >
                        {step.number}
                      </span>
                    </div>

                    {/* Step Content */}
                    <div className="flex-1">
                      {/* Step Title */}
                      <h3 
                        className="font-canela text-ink leading-[1.2] tracking-[-0.01em] mb-4"
                        style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
                      >
                        {step.title}
                      </h3>

                      {/* Step Description */}
                      <p 
                        className="font-satoshi text-ink leading-[1.6]"
                        style={{ fontSize: '16px' }}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Horizontal Rule (except for last item) */}
              {index < processSteps.length - 1 && (
                <div className="border-t border-fog"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
