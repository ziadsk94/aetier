'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface Project {
  id: string;
  clientName: string;
  tagline: string;
  services: string[];
  imageUrl: string;
  caseStudyUrl: string;
}

const projects: Project[] = [
  {
    id: '1',
    clientName: 'LUMINA',
    tagline: 'Reimagining a heritage skincare brand for a digital-first audience.',
    services: ['BRAND STRATEGY', 'DIGITAL EXPERIENCE', 'E-COMMERCE'],
    imageUrl: '/assets/images/featured/lumina.png',
    caseStudyUrl: '/work/lumina'
  },
  {
    id: '2',
    clientName: 'VERDANT',
    tagline: 'Crafting a sustainable luxury identity for the conscious consumer.',
    services: ['BRAND IDENTITY', 'PACKAGING DESIGN', 'DIGITAL STRATEGY'],
    imageUrl: '/assets/images/featured/verdant.png',
    caseStudyUrl: '/work/verdant'
  },
  {
    id: '3',
    clientName: 'NORLAN',
    tagline: 'Building a premium audio brand that speaks to discerning listeners.',
    services: ['BRAND STRATEGY', 'PRODUCT DESIGN', 'DIGITAL EXPERIENCE'],
    imageUrl: '/assets/images/featured/norlan.png',
    caseStudyUrl: '/work/norlan'
  }
];

export default function WorkPageClient() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-parchment">
      <Header />
      
      {/* Work Header */}
      <section className="py-40 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-7xl mx-auto">
          <h1 
            className="font-canela text-ink leading-[1.1] tracking-[-0.02em] mb-8"
            style={{ fontSize: 'clamp(72px, 8vw, 120px)' }}
          >
            Case Studies.
          </h1>
          <p 
            className="font-satoshi text-ink leading-[1.6] max-w-[60ch]"
            style={{ fontSize: '18px' }}
          >
            A curated archive of our strategic brand work. Each project represents a unique challenge, a distinct voice, and a lasting impact.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-32">
            {projects.map((project, index) => (
              <div
                key={project.id}
                data-project-id={project.id}
                className="opacity-100 translate-y-0"
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <Link 
                  href={project.caseStudyUrl}
                  className="group block"
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className={`grid grid-cols-12 gap-8 items-center ${
                    index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
                  }`}>
                    
                    {/* Visual Element */}
                    <div className={`col-span-12 md:col-span-7 ${
                      index % 2 === 1 ? 'md:col-start-6' : ''
                    }`}>
                      <div className="relative overflow-hidden rounded-lg bg-fog min-h-[500px] flex items-center justify-center">
                        <img 
                          src={project.imageUrl}
                          alt={project.clientName}
                          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    </div>

                    {/* Text Content */}
                    <div className={`col-span-12 md:col-span-5 ${
                      index % 2 === 1 ? 'md:col-start-1' : ''
                    }`}>
                      <div className="space-y-6">
                        <h2 
                          className="font-canela text-ink leading-[1.1] tracking-[-0.015em] group-hover:text-terra transition-colors duration-300"
                          style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
                        >
                          {project.clientName}
                        </h2>
                        
                        <p 
                          className="font-satoshi text-ink leading-[1.6]"
                          style={{ fontSize: '18px' }}
                        >
                          {project.tagline}
                        </p>
                        
                        <div className="flex flex-wrap gap-3">
                          {project.services.map((service, serviceIndex) => (
                            <span 
                              key={serviceIndex}
                              className="font-satoshi text-stone border border-stone px-3 py-1 rounded-full"
                              style={{ fontSize: '12px' }}
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center space-x-2 group-hover:translate-x-2 transition-transform duration-300">
                          <span 
                            className="font-satoshi text-terra"
                            style={{ fontSize: '16px' }}
                          >
                            View Case Study
                          </span>
                          <span 
                            className="font-satoshi text-terra transition-transform duration-300 group-hover:translate-x-1"
                            style={{ fontSize: '16px' }}
                          >
                            →
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
