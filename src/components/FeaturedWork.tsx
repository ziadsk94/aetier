'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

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
  }
];

export default function FeaturedWork() {
  const [visibleProjects, setVisibleProjects] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectId = entry.target.getAttribute('data-project-id');
            if (projectId) {
              setVisibleProjects(prev => new Set([...prev, projectId]));
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    const projectElements = sectionRef.current?.querySelectorAll('[data-project-id]');
    projectElements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-40 px-16 lg:px-16 md:px-12 bg-parchment"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <h2 
          className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-20"
          style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
        >
          Select Engagements.
        </h2>

        {/* Project List */}
        <div className="space-y-40">
          {projects.map((project, index) => (
            <div
              key={project.id}
              data-project-id={project.id}
              className={`transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                visibleProjects.has(project.id)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Desktop/Tablet: Alternating Asymmetrical Layout */}
              <div className={`hidden md:grid grid-cols-12 gap-8 items-center ${
                index % 2 === 0 ? '' : 'grid-flow-col-dense'
              }`}>
                
                {/* Project 1: Visual Left, Text Right */}
                {index % 2 === 0 ? (
                  <>
                    {/* Visual (Columns 1-6) */}
                    <div className="col-span-6">
                      <Link href={project.caseStudyUrl} className="group block">
                        <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-hover:scale-[1.02] cursor-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiNmOGY3ZjUiIHN0cm9rZT0iIzFhMWExYSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KPHBhdGggZD0iTTEwIDhMMTYgMTJMMTAgMTYiIHN0cm9rZT0iIzFhMWExYSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K'),pointer]">
                          <div className="aspect-[4/3]">
                            <img 
                              src={project.imageUrl}
                              alt={`${project.clientName} project visual`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </Link>
                    </div>

                    {/* Air Gap (Column 7) */}
                    <div className="col-span-1"></div>

                    {/* Text Block (Columns 8-11) */}
                    <div className="col-span-5">
                      <h3 
                        className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-4"
                        style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
                      >
                        {project.clientName}
                      </h3>
                      <p className="font-satoshi text-ink leading-[1.6] mb-6" style={{ fontSize: '18px' }}>
                        {project.tagline}
                      </p>
                      <div className="flex flex-wrap gap-4 mb-6">
                        {project.services.map((service, serviceIndex) => (
                          <span 
                            key={serviceIndex}
                            className="font-satoshi text-stone uppercase tracking-[0.1em]"
                            style={{ fontSize: '12px' }}
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                      <Link 
                        href={project.caseStudyUrl}
                        className="group inline-flex items-center font-satoshi text-ink transition-all duration-300 hover:text-terra"
                        style={{ fontSize: '16px' }}
                      >
                        View Case Study
                        <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </Link>
                    </div>
                  </>
                ) : (
                  /* Project 2: Text Left, Visual Right */
                  <>
                    {/* Text Block (Columns 2-5) */}
                    <div className="col-span-5 col-start-2">
                      <h3 
                        className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-4"
                        style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
                      >
                        {project.clientName}
                      </h3>
                      <p className="font-satoshi text-ink leading-[1.6] mb-6" style={{ fontSize: '18px' }}>
                        {project.tagline}
                      </p>
                      <div className="flex flex-wrap gap-4 mb-6">
                        {project.services.map((service, serviceIndex) => (
                          <span 
                            key={serviceIndex}
                            className="font-satoshi text-stone uppercase tracking-[0.1em]"
                            style={{ fontSize: '12px' }}
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                      <Link 
                        href={project.caseStudyUrl}
                        className="group inline-flex items-center font-satoshi text-ink transition-all duration-300 hover:text-terra"
                        style={{ fontSize: '16px' }}
                      >
                        View Case Study
                        <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </Link>
                    </div>

                    {/* Air Gap (Column 6) */}
                    <div className="col-span-1"></div>

                    {/* Visual (Columns 7-12) */}
                    <div className="col-span-6">
                      <Link href={project.caseStudyUrl} className="group block">
                        <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-hover:scale-[1.02] cursor-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiNmOGY3ZjUiIHN0cm9rZT0iIzFhMWExYSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KPHBhdGggZD0iTTEwIDhMMTYgMTJMMTAgMTYiIHN0cm9rZT0iIzFhMWExYSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K'),pointer]">
                          <div className="aspect-[4/3]">
                            <img 
                              src={project.imageUrl}
                              alt={`${project.clientName} project visual`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </Link>
                    </div>
                  </>
                )}
              </div>

              {/* Mobile: Single Column Stacked Layout */}
              <div className="md:hidden">
                {/* Visual First */}
                <Link href={project.caseStudyUrl} className="group block mb-8">
                  <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-active:scale-[1.02]">
                    <div className="aspect-[4/3]">
                      <img 
                        src={project.imageUrl}
                        alt={`${project.clientName} project visual`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </Link>

                {/* Text Block Below */}
                <div>
                  <h3 
                    className="font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-4"
                    style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}
                  >
                    {project.clientName}
                  </h3>
                  <p className="font-satoshi text-ink leading-[1.6] mb-6" style={{ fontSize: '18px' }}>
                    {project.tagline}
                  </p>
                  <div className="flex flex-wrap gap-4 mb-6">
                    {project.services.map((service, serviceIndex) => (
                      <span 
                        key={serviceIndex}
                        className="font-satoshi text-stone uppercase tracking-[0.1em]"
                        style={{ fontSize: '12px' }}
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                  <Link 
                    href={project.caseStudyUrl}
                    className="group inline-flex items-center font-satoshi text-ink transition-all duration-300 hover:text-terra"
                    style={{ fontSize: '16px' }}
                  >
                    View Case Study
                    <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section CTA */}
        <div className="text-center mt-20">
          <Link 
            href="/work"
            className="inline-block px-6 py-3 border border-terra text-terra hover:bg-terra hover:text-parchment transition-all duration-300 ease-out hover:-translate-y-0.5"
          >
            Explore All Work
          </Link>
        </div>
      </div>
    </section>
  );
}
