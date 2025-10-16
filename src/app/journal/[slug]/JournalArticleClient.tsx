'use client';

import { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  slug: string;
  content: string;
  author: string;
  pullQuotes: string[];
  inlineImages: {
    url: string;
    caption: string;
  }[];
}

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

const articles: Article[] = [
  {
    id: '1',
    title: 'From Data Points to Cultural Resonance',
    category: 'Strategy',
    date: 'October 16, 2025',
    imageUrl: '/assets/images/journal/data-points.jpg',
    slug: 'data-points-cultural-resonance',
    content: `In today's landscape, data analytics is the bedrock of strategic marketing. It provides the essential architecture of consumer behavior, mapping demographics, tracking conversions, and predicting market shifts with increasing precision. We have mastered the science of the 'what,' the 'where,' and the 'when.' However, market leadership is not secured by data alone; it is achieved by understanding the 'why.' This is the pivotal transition from analyzing data points to achieving cultural resonance.

Raw data illuminates patterns, but it rarely reveals the underlying human truths that drive them. It cannot capture the subtle currents of societal anxiety, the quiet aspirations of a community, or the shared values that forge genuine loyalty. To build brands that matter, we must move beyond the spreadsheet and into the cultural narrative. This requires a more profound form of intelligence: the ability to listen to the conversations happening beneath the surface and to identify the emotional truths that animate an audience.

The most sophisticated brands no longer just sell products; they participate in and shape culture. They translate insights not into targeted ads, but into compelling narratives that reflect a genuine understanding of their audience's world. By connecting with core human emotions and aligning with prevailing cultural dialogues, a brand ceases to be a mere commercial entity and becomes a resonant voice. This is how fleeting consumer attention is converted into lasting brand affinity.

The future belongs not to the brands that simply count their customers, but to those that truly connect with them on a cultural and emotional level.`,
    author: 'AETIER Studio',
    pullQuotes: [
      'The most sophisticated brands no longer just sell products; they participate in and shape culture.',
      'This is how fleeting consumer attention is converted into lasting brand affinity.'
    ],
    inlineImages: [
      {
        url: '/assets/images/journal/data-analysis.jpg',
        caption: 'Data visualization showing consumer behavior patterns across different demographics.'
      },
      {
        url: '/assets/images/journal/cultural-insights.jpg',
        caption: 'Cultural mapping reveals the emotional landscapes that drive consumer decisions.'
      }
    ]
  },
  {
    id: '2',
    title: 'The Architecture of Timeless Brands',
    category: 'Design',
    date: 'October 16, 2025',
    imageUrl: '/assets/images/journal/architecture.jpg',
    slug: 'architecture-timeless-brands',
    content: `In the ephemeral landscape of modern marketing, where trends rise and fall like desert dunes, the ambition to build a timeless brand can feel like an attempt to sculpt with sand. Yet, enduring brands are not accidents of fortune; they are feats of architecture, meticulously designed and constructed to withstand the relentless pressures of time and taste. They are not merely decorated facades, but structures built upon an unshakeable foundation.

This architectural approach begins not with the ornamentation of logos and campaigns, but with the deep excavation and laying of a brand's foundational principles. What is the core truth, the unwavering purpose that forms the bedrock? This is the load-bearing element upon which everything else rests. A brand without this profound sense of self is a skyscraper on a shallow slab, destined to sway with the slightest cultural tremor.

Upon this foundation, a robust, yet adaptable, framework is erected. This is the brand's identity—its distinct voice, its visual syntax, its narrative style. This framework is not a rigid cage but a versatile blueprint, allowing for endless interior configurations. It permits the brand to evolve, to redecorate its rooms with new campaigns and adopt new technologies, without ever compromising its structural integrity. While the decor may change with the seasons, the floor plan remains coherent and true.

Ultimately, brands that achieve permanence are those conceived by architects, not decorators. They offer more than just aesthetic appeal; they provide a sense of place and purpose in a cluttered world. They are the cathedrals of commerce, whose relevance is not measured in quarters, but in generations.`,
    author: 'AETIER Studio',
    pullQuotes: [
      'A brand without this profound sense of self is a skyscraper on a shallow slab, destined to sway with the slightest cultural tremor.',
      'They are the cathedrals of commerce, whose relevance is not measured in quarters, but in generations.'
    ],
    inlineImages: [
      {
        url: '/assets/images/journal/brand-foundation.jpg',
        caption: 'The foundational principles that form the bedrock of enduring brand architecture.'
      },
      {
        url: '/assets/images/journal/brand-evolution.jpg',
        caption: 'How timeless brands adapt their expression while maintaining structural integrity.'
      }
    ]
  },
  {
    id: '3',
    title: 'The Invisible Art of Negative Space',
    category: 'Branding',
    date: 'October 16, 2025',
    imageUrl: '/assets/images/journal/negative-space.jpg',
    slug: 'invisible-art-negative-space',
    content: `In the clamorous world of modern marketing, where every brand vies for attention with increasingly louder voices, the most powerful statement is often the one not made. This is the invisible art of negative space—the strategic use of restraint, silence, and purposeful emptiness to create more compelling brand experiences.

Negative space in branding is not about absence, but about presence through absence. It's the white space in a logo that makes the mark more memorable. It's the pause in a conversation that makes the next words more meaningful. It's the restraint in a campaign that makes the message more resonant. Like the silence between musical notes that creates rhythm, negative space in branding creates the rhythm of recognition.

The most sophisticated brands understand that their audience's attention is not infinite. By respecting this limitation and choosing not to fill every available moment with messaging, they create space for their audience to breathe, to think, to feel. This restraint becomes a form of respect—a recognition that the audience is intelligent and capable of drawing their own conclusions.

In a world saturated with content, the brands that stand out are often those that stand back. They understand that sometimes the most powerful thing you can say is nothing at all, creating space for the audience to complete the thought themselves. This completion becomes a form of ownership, making the brand message not just heard, but felt and internalized.

The invisible art of negative space is ultimately about trust—trust in your audience's intelligence, trust in your brand's strength, and trust in the power of what remains unsaid.`,
    author: 'AETIER Studio',
    pullQuotes: [
      'The most powerful statement is often the one not made.',
      'In a world saturated with content, the brands that stand out are often those that stand back.'
    ],
    inlineImages: [
      {
        url: '/assets/images/journal/restraint.jpg',
        caption: 'Strategic restraint creates space for audience engagement and interpretation.'
      },
      {
        url: '/assets/images/journal/silence.jpg',
        caption: 'The power of purposeful emptiness in brand communication.'
      }
    ]
  }
];

export default function JournalArticleClient({ params }: ArticlePageProps) {
  const [currentUrl, setCurrentUrl] = useState('');
  const resolvedParams = use(params);
  
  // Find the article by slug
  const article = articles.find(a => a.slug === resolvedParams.slug) || articles[0];
  
  // Find the next article for navigation
  const currentIndex = articles.findIndex(a => a.slug === resolvedParams.slug);
  const nextArticle = articles[(currentIndex + 1) % articles.length];
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  if (!article) {
    return (
      <div className="min-h-screen bg-parchment">
        <Header />
        <div className="py-40 px-16 lg:px-16 md:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-canela text-ink text-4xl mb-8">Article Not Found</h1>
            <p className="font-satoshi text-ink text-lg mb-8">
              The article you're looking for doesn't exist.
            </p>
            <Link 
              href="/journal"
              className="font-satoshi text-terra hover:text-ink transition-colors duration-300"
            >
              ← Back to Journal
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment">
      <Header />
      
      {/* Article Hero */}
      <section className="py-20 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-8 items-start">
            {/* Title Block */}
            <div className="col-span-12 lg:col-span-8">
              <h1 
                className="font-canela text-ink leading-[1.1] tracking-[-0.02em] mb-8"
                style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
              >
                {article.title}
              </h1>
            </div>
            
            {/* Meta Block */}
            <div className="col-span-12 lg:col-span-4 lg:pl-8">
              <div className="space-y-2">
                <p className="font-satoshi text-stone text-xs uppercase tracking-wider">
                  By {article.author}
                </p>
                <p className="font-satoshi text-stone text-xs uppercase tracking-wider">
                  {article.date}
                </p>
                <p className="font-satoshi text-stone text-xs uppercase tracking-wider">
                  Category: {article.category}
                </p>
              </div>
            </div>
          </div>
          
          {/* Main Visual */}
          <div className="mt-12">
            <img 
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-20 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            {article.content.split('\n\n').map((paragraph, index) => (
              <div key={index} className="mb-8">
                {paragraph.split('\n').map((line, lineIndex) => (
                  <p 
                    key={lineIndex}
                    className="font-satoshi text-ink leading-[1.7] mb-4"
                    style={{ fontSize: '18px' }}
                  >
                    {line}
                  </p>
                ))}
                
                {/* Insert pull quotes */}
                {index === 1 && article.pullQuotes[0] && (
                  <blockquote className="text-center my-12">
                    <p 
                      className="font-canela text-terra leading-[1.3]"
                      style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}
                    >
                      "{article.pullQuotes[0]}"
                    </p>
                  </blockquote>
                )}
                
                {/* Insert inline images */}
                {index === 2 && article.inlineImages[0] && (
                  <div className="my-12">
                    <img 
                      src={article.inlineImages[0].url}
                      alt={article.inlineImages[0].caption}
                      className="w-full h-auto rounded-lg"
                    />
                    <p 
                      className="font-satoshi text-stone italic mt-4 text-center"
                      style={{ fontSize: '14px' }}
                    >
                      {article.inlineImages[0].caption}
                    </p>
                  </div>
                )}
                
                {index === 3 && article.pullQuotes[1] && (
                  <blockquote className="text-center my-12">
                    <p 
                      className="font-canela text-terra leading-[1.3]"
                      style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}
                    >
                      "{article.pullQuotes[1]}"
                    </p>
                  </blockquote>
                )}
                
                {index === 4 && article.inlineImages[1] && (
                  <div className="my-12">
                    <img 
                      src={article.inlineImages[1].url}
                      alt={article.inlineImages[1].caption}
                      className="w-full h-auto rounded-lg"
                    />
                    <p 
                      className="font-satoshi text-stone italic mt-4 text-center"
                      style={{ fontSize: '14px' }}
                    >
                      {article.inlineImages[1].caption}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Post-Article Engagement */}
      <section className="py-20 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-4xl mx-auto">
          <div className="border-t border-fog pt-12">
            <div className="text-center mb-8">
              <div className="flex justify-center space-x-8">
                <a 
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-satoshi text-ink hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '16px' }}
                >
                  Share on LinkedIn
                </a>
                <a 
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-satoshi text-ink hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '16px' }}
                >
                  Share on X
                </a>
              </div>
            </div>
            
            <div className="text-center">
              <p 
                className="font-satoshi text-ink"
                style={{ fontSize: '16px' }}
              >
                {article.author} is a strategic marketing agency for brands with intention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Next Article Navigation */}
      <section className="py-20 px-16 lg:px-16 md:px-12 bg-parchment">
        <div className="max-w-7xl mx-auto">
          <div className="border-t border-fog pt-12">
            <Link 
              href={`/journal/${nextArticle.slug}`}
              className="group block"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p 
                    className="font-satoshi text-stone text-xs uppercase tracking-wider mb-2"
                  >
                    Next Article
                  </p>
                  <h3 
                    className="font-canela text-ink group-hover:text-terra transition-colors duration-300"
                    style={{ fontSize: '32px' }}
                  >
                    {nextArticle.title} →
                  </h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
