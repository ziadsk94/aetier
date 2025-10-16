'use client';

import { useState } from 'react';

interface Service {
  id: string;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    id: 'brand-strategy',
    title: 'Brand Strategy & Identity',
    description: 'We build enduring brand platforms that articulate purpose, captivate audiences, and create commercial advantage. This is the foundation upon which influence is built.'
  },
  {
    id: 'digital-experience',
    title: 'Digital Experience & Design',
    description: 'We design and develop timeless digital ecosystems—from websites to applications—that merge clarity, emotion, and utility into a single, seamless expression of the brand.'
  },
  {
    id: 'content-campaigns',
    title: 'Content & Campaigns',
    description: 'We create resonant narratives and execute targeted campaigns that cut through the noise, build cultural relevance, and drive meaningful engagement with your most valuable audiences.'
  }
];

export default function CoreServices() {
  const [openService, setOpenService] = useState<string | null>(null);

  const toggleService = (serviceId: string) => {
    setOpenService(openService === serviceId ? null : serviceId);
  };

  return (
    <section className="py-40 px-16 lg:px-16 md:px-12 bg-parchment">
      <div className="max-w-7xl mx-auto">
        {/* Desktop/Tablet: Asymmetrical Layout */}
        <div className="hidden md:grid grid-cols-12 gap-8">
          
          {/* Section Header (Columns 1-4) */}
          <div className="col-span-4">
            <h2 
              className="font-canela text-ink leading-[1.1] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
            >
              Our Disciplines.
            </h2>
          </div>

          {/* Air Gap (Column 5) */}
          <div className="col-span-1"></div>

          {/* Services List (Columns 6-11) */}
          <div className="col-span-6">
            <div className="space-y-0">
              {services.map((service, index) => (
                <div key={service.id}>
                  {/* Service Item */}
                  <button
                    onClick={() => toggleService(service.id)}
                    className={`w-full text-left py-6 transition-all duration-300 group ${
                      openService === service.id ? 'text-terra' : 'text-ink hover:text-terra'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      {/* Title */}
                      <h3 
                        className="font-canela leading-[1.2] tracking-[-0.01em] transition-colors duration-300"
                        style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
                      >
                        {service.title}
                      </h3>
                      
                      {/* Icon */}
                      <div className="ml-4 flex-shrink-0">
                        <div className="w-6 h-6 flex items-center justify-center">
                          <div 
                            className={`w-4 h-0.5 bg-current transition-all duration-300 ${
                              openService === service.id ? 'rotate-45' : ''
                            }`}
                          ></div>
                          <div 
                            className={`w-4 h-0.5 bg-current transition-all duration-300 absolute ${
                              openService === service.id ? '-rotate-45' : ''
                            }`}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Description (Accordion Content) */}
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      openService === service.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pb-6">
                      <p 
                        className="font-satoshi text-ink leading-[1.6] transition-opacity duration-300"
                        style={{ fontSize: '16px' }}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Horizontal Rule (except for last item) */}
                  {index < services.length - 1 && (
                    <div className="border-t border-fog"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Single Column Stacked Layout */}
        <div className="md:hidden">
          {/* Section Header */}
          <h2 
            className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-12"
            style={{ fontSize: 'clamp(40px, 6vw, 60px)' }}
          >
            Our Disciplines.
          </h2>

          {/* Services List */}
          <div className="space-y-0">
            {services.map((service, index) => (
              <div key={service.id}>
                {/* Service Item */}
                <button
                  onClick={() => toggleService(service.id)}
                  className={`w-full text-left py-6 transition-all duration-300 group ${
                    openService === service.id ? 'text-terra' : 'text-ink hover:text-terra'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {/* Title */}
                    <h3 
                      className="font-canela leading-[1.2] tracking-[-0.01em] transition-colors duration-300"
                      style={{ fontSize: 'clamp(24px, 5vw, 32px)' }}
                    >
                      {service.title}
                    </h3>
                    
                    {/* Icon */}
                    <div className="ml-4 flex-shrink-0">
                      <div className="w-6 h-6 flex items-center justify-center">
                        <div 
                          className={`w-4 h-0.5 bg-current transition-all duration-300 ${
                            openService === service.id ? 'rotate-45' : ''
                          }`}
                        ></div>
                        <div 
                          className={`w-4 h-0.5 bg-current transition-all duration-300 absolute ${
                            openService === service.id ? '-rotate-45' : ''
                          }`}
                        ></div>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Description (Accordion Content) */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    openService === service.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="pb-6">
                    <p 
                      className="font-satoshi text-ink leading-[1.6] transition-opacity duration-300"
                      style={{ fontSize: '16px' }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Horizontal Rule (except for last item) */}
                {index < services.length - 1 && (
                  <div className="border-t border-fog"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
