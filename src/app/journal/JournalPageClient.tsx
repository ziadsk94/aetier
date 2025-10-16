'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl?: string;
  excerpt: string;
  slug: string;
  isTextOnly?: boolean;
}

const articles: Article[] = [
  {
    id: '1',
    title: 'The Invisible Art of Negative Space',
    category: 'DESIGN',
    date: 'OCTOBER 16, 2025',
    imageUrl: '/assets/images/journal/article-1.png',
    excerpt: 'Exploring how the spaces between elements create meaning and impact in design.',
    slug: 'invisible-art-negative-space',
    isTextOnly: false
  },
  {
    id: '2',
    title: 'From Data Points to Cultural Resonance',
    category: 'STRATEGY',
    date: 'OCTOBER 12, 2025',
    imageUrl: '/assets/images/journal/article-2.png',
    excerpt: 'How strategic thinking transforms raw data into meaningful brand narratives.',
    slug: 'data-points-cultural-resonance',
    isTextOnly: false
  },
  {
    id: '3',
    title: 'The Architecture of Timeless Brands',
    category: 'BRANDING',
    date: 'OCTOBER 8, 2025',
    imageUrl: '/assets/images/journal/article-3.png',
    excerpt: 'Building brand foundations that transcend trends and endure across generations.',
    slug: 'architecture-timeless-brands',
    isTextOnly: false
  },
  {
    id: '4',
    title: 'Why Every Brand Needs a Digital Philosophy',
    category: 'STRATEGY',
    date: 'OCTOBER 4, 2025',
    excerpt: 'In an increasingly digital world, brands must develop a coherent philosophy that guides every digital touchpoint.',
    slug: 'digital-philosophy-brands',
    isTextOnly: true
  },
  {
    id: '5',
    title: 'The Psychology of Color in Brand Strategy',
    category: 'DESIGN',
    date: 'SEPTEMBER 28, 2025',
    imageUrl: '/assets/images/journal/article-4.png',
    excerpt: 'Understanding how color choices influence perception and drive emotional connections with your audience.',
    slug: 'psychology-color-brand-strategy',
    isTextOnly: false
  },
  {
    id: '6',
    title: 'Building Brand Trust in the Age of Skepticism',
    category: 'BRANDING',
    date: 'SEPTEMBER 24, 2025',
    excerpt: 'Strategies for establishing authentic credibility when consumers are more discerning than ever.',
    slug: 'building-brand-trust-skepticism',
    isTextOnly: true
  }
];

const categories = ['All', 'DESIGN', 'STRATEGY', 'BRANDING'];

export default function JournalPageClient() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleArticles, setVisibleArticles] = useState(articles.slice(0, 6));
  const [loadMoreCount, setLoadMoreCount] = useState(1);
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
            // Add section to visible sections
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

  const handleFilter = (category: string) => {
    setActiveFilter(category);
    if (category === 'All') {
      setVisibleArticles(articles.slice(0, 6));
    } else {
      const filtered = articles.filter(article => article.category === category);
      setVisibleArticles(filtered.slice(0, 6));
    }
    setLoadMoreCount(1);
  };

  const handleLoadMore = () => {
    const nextCount = loadMoreCount + 1;
    const startIndex = 6 * (nextCount - 1);
    const endIndex = 6 * nextCount;
    
    let articlesToShow;
    if (activeFilter === 'All') {
      articlesToShow = articles.slice(0, endIndex);
    } else {
      const filtered = articles.filter(article => article.category === activeFilter);
      articlesToShow = filtered.slice(0, endIndex);
    }
    
    setVisibleArticles(articlesToShow);
    setLoadMoreCount(nextCount);
  };

  const hasMoreArticles = () => {
    if (activeFilter === 'All') {
      return visibleArticles.length < articles.length;
    } else {
      const filtered = articles.filter(article => article.category === activeFilter);
      return visibleArticles.length < filtered.length;
    }
  };

  return (
    <div className="min-h-screen bg-parchment">
      <Header />
      
      {/* Page Hero */}
      <section className="py-40 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-7xl mx-auto">
          <div 
            className={`transition-all duration-800 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isLoaded 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <h1 
              className="font-canela text-ink leading-[1.1] tracking-[-0.02em] mb-8"
              style={{ fontSize: 'clamp(72px, 8vw, 120px)' }}
            >
              The Journal.
            </h1>
            <p 
              className="font-satoshi text-ink leading-[1.6] max-w-[60ch]"
              style={{ fontSize: '18px' }}
            >
              A curated collection of our perspectives. We explore the ideas that shape enduring brands and the strategic thinking that drives meaningful growth.
            </p>
          </div>
        </div>
      </section>

      {/* Filtering & Navigation */}
      <section className="px-16 lg:px-16 md:px-12 bg-parchment border-b border-fog">
        <div className="max-w-7xl mx-auto">
          <div className="flex space-x-8 pb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilter(category)}
                className={`font-satoshi transition-colors duration-300 ${
                  activeFilter === category
                    ? 'text-terra'
                    : 'text-ink hover:text-terra'
                }`}
                style={{ fontSize: '16px' }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Layout */}
      <section className="py-20 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-7xl mx-auto">
          
          {/* Featured Article */}
          <div className="mb-20">
            <div className="relative overflow-hidden rounded-lg bg-fog min-h-[400px] flex items-center justify-center">
              <img 
                src={articles[0].imageUrl}
                alt={articles[0].title}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute bottom-6 left-6 text-parchment">
                <div className="font-satoshi text-parchment mb-2" style={{ fontSize: '12px' }}>
                  {articles[0].category} • {articles[0].date}
                </div>
                <h2 
                  className="font-canela text-parchment leading-[1.1]"
                  style={{ fontSize: 'clamp(24px, 4vw, 36px)' }}
                >
                  {articles[0].title}
                </h2>
              </div>
            </div>
          </div>

          {/* Main Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleArticles.slice(1).map((article, index) => (
              <Link 
                key={article.id}
                href={`/journal/${article.slug}`}
                className="group block"
              >
                <div className="bg-parchment rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  {!article.isTextOnly && article.imageUrl && (
                    <div className="relative overflow-hidden h-48">
                      <img 
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="font-satoshi text-stone mb-2" style={{ fontSize: '12px' }}>
                      {article.category} • {article.date}
                    </div>
                    <h3 
                      className={`font-canela text-ink group-hover:text-terra transition-colors duration-300 mb-3 ${
                        article.isTextOnly ? 'text-2xl' : 'text-xl'
                      }`}
                    >
                      {article.title}
                    </h3>
                    <p 
                      className="font-satoshi text-ink leading-[1.6]"
                      style={{ fontSize: '16px' }}
                    >
                      {article.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More Button */}
          {hasMoreArticles() && (
            <div className="text-center mt-12">
              <button
                onClick={handleLoadMore}
                className="font-satoshi text-terra hover:text-ink transition-colors duration-300"
                style={{ fontSize: '16px' }}
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
