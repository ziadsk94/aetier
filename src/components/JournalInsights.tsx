'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface Article {
  id: string;
  title: string;
  date: string;
  category: string;
  imageUrl: string;
  slug: string;
}

const articles: Article[] = [
  {
    id: '1',
    title: 'The Invisible Art of Negative Space',
    date: 'OCTOBER 16, 2025',
    category: 'DESIGN',
    imageUrl: '/assets/images/journal/article-1.png',
    slug: '/journal/invisible-art-negative-space'
  },
  {
    id: '2',
    title: 'From Data Points to Cultural Resonance',
    date: 'OCTOBER 12, 2025',
    category: 'STRATEGY',
    imageUrl: '/assets/images/journal/article-2.png',
    slug: '/journal/data-points-cultural-resonance'
  },
  {
    id: '3',
    title: 'The Architecture of Timeless Brands',
    date: 'OCTOBER 8, 2025',
    category: 'BRANDING',
    imageUrl: '/assets/images/journal/article-3.png',
    slug: '/journal/architecture-timeless-brands'
  }
];

export default function JournalInsights() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredArticle, setHoveredArticle] = useState<string | null>(null);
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
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 
            className={`font-canela text-ink leading-[1.1] tracking-[-0.015em] mb-6 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-5'
            }`}
            style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
          >
            The Journal.
          </h2>
          <p 
            className={`font-satoshi text-ink transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-5'
            }`}
            style={{ fontSize: '18px', transitionDelay: '150ms' }}
          >
            Perspectives on strategy, design, and the art of building brands with intention.
          </p>
        </div>

        {/* Desktop/Tablet: Asymmetrical Layout */}
        <div className="hidden md:grid grid-cols-12 gap-8">
          
          {/* Featured Insight (Columns 1-6) */}
          <div className="col-span-6">
            <Link 
              href={articles[0].slug}
              className="group block"
              onMouseEnter={() => setHoveredArticle(articles[0].id)}
              onMouseLeave={() => setHoveredArticle(null)}
            >
              <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-hover:scale-[1.03]">
                {/* Article Image */}
                <div className="aspect-[4/3]">
                  <img 
                    src={articles[0].imageUrl}
                    alt={`${articles[0].title} editorial visual`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Category Tag */}
                <div className={`absolute bottom-4 left-4 px-3 py-1 bg-ink/90 text-parchment text-xs font-satoshi uppercase tracking-[0.1em] rounded transition-opacity duration-300 ${
                  hoveredArticle === articles[0].id ? 'opacity-100' : 'opacity-0'
                }`}>
                  {articles[0].category}
                </div>
              </div>

              {/* Article Content */}
              <div className="mt-6">
                <div className="font-satoshi text-stone text-xs uppercase tracking-[0.1em] mb-3">
                  {articles[0].date} • {articles[0].category}
                </div>
                <h3 
                  className={`font-canela text-ink leading-[1.2] tracking-[-0.01em] transition-colors duration-300 ${
                    hoveredArticle === articles[0].id ? 'text-terra' : 'text-ink'
                  }`}
                  style={{ fontSize: '32px' }}
                >
                  {articles[0].title}
                </h3>
              </div>
            </Link>
          </div>

          {/* Air Gap (Column 7) */}
          <div className="col-span-1"></div>

          {/* Recent Insights (Columns 8-11) */}
          <div className="col-span-4 space-y-8">
            {articles.slice(1).map((article, index) => (
              <Link 
                key={article.id}
                href={article.slug}
                className="group block"
                onMouseEnter={() => setHoveredArticle(article.id)}
                onMouseLeave={() => setHoveredArticle(null)}
              >
                <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-hover:scale-[1.03]">
                  {/* Article Image */}
                  <div className="aspect-[4/3]">
                    <img 
                      src={article.imageUrl}
                      alt={`${article.title} editorial visual`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Category Tag */}
                  <div className={`absolute bottom-3 left-3 px-2 py-1 bg-ink/90 text-parchment text-xs font-satoshi uppercase tracking-[0.1em] rounded transition-opacity duration-300 ${
                    hoveredArticle === article.id ? 'opacity-100' : 'opacity-0'
                  }`}>
                    {article.category}
                  </div>
                </div>

                {/* Article Content */}
                <div className="mt-4">
                  <div className="font-satoshi text-stone text-xs uppercase tracking-[0.1em] mb-2">
                    {article.date} • {article.category}
                  </div>
                  <h4 
                    className={`font-canela text-ink leading-[1.2] tracking-[-0.01em] transition-colors duration-300 ${
                      hoveredArticle === article.id ? 'text-terra' : 'text-ink'
                    }`}
                    style={{ fontSize: '24px' }}
                  >
                    {article.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile: Single Column Stacked Layout */}
        <div className="md:hidden space-y-8">
          {articles.map((article, index) => (
            <Link 
              key={article.id}
              href={article.slug}
              className="group block"
              onMouseEnter={() => setHoveredArticle(article.id)}
              onMouseLeave={() => setHoveredArticle(null)}
            >
              <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-hover:scale-[1.03]">
                {/* Article Image */}
                <div className="aspect-[4/3]">
                  <img 
                    src={article.imageUrl}
                    alt={`${article.title} editorial visual`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Category Tag */}
                <div className={`absolute bottom-4 left-4 px-3 py-1 bg-ink/90 text-parchment text-xs font-satoshi uppercase tracking-[0.1em] rounded transition-opacity duration-300 ${
                  hoveredArticle === article.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  {article.category}
                </div>
              </div>

              {/* Article Content */}
              <div className="mt-6">
                <div className="font-satoshi text-stone text-xs uppercase tracking-[0.1em] mb-3">
                  {article.date} • {article.category}
                </div>
                <h3 
                  className={`font-canela text-ink leading-[1.2] tracking-[-0.01em] transition-colors duration-300 ${
                    hoveredArticle === article.id ? 'text-terra' : 'text-ink'
                  }`}
                  style={{ fontSize: index === 0 ? 'clamp(28px, 6vw, 32px)' : 'clamp(20px, 5vw, 24px)' }}
                >
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Section CTA */}
        <div className="text-center mt-20">
          <Link 
            href="/journal"
            className="inline-flex items-center font-satoshi text-ink transition-all duration-300 hover:text-terra"
            style={{ fontSize: '16px' }}
          >
            Visit The Archive
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
