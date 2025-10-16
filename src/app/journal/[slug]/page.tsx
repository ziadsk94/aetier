import { Metadata } from 'next';
import JournalArticleClient from './JournalArticleClient';

// Generate static params for all journal articles
export async function generateStaticParams() {
  return [
    { slug: 'data-points-cultural-resonance' },
    { slug: 'architecture-timeless-brands' },
    { slug: 'invisible-art-negative-space' },
  ];
}

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  
  // Find the article by slug
  const articles = [
    {
      slug: 'data-points-cultural-resonance',
      title: 'From Data Points to Cultural Resonance',
      description: 'How sophisticated brands move beyond data analytics to achieve cultural resonance and lasting brand affinity.',
    },
    {
      slug: 'architecture-timeless-brands',
      title: 'The Architecture of Timeless Brands',
      description: 'Building brands that withstand the test of time through foundational principles and structural integrity.',
    },
    {
      slug: 'invisible-art-negative-space',
      title: 'The Invisible Art of Negative Space',
      description: 'How strategic restraint and purposeful emptiness create more powerful brand experiences.',
    },
  ];
  
  const article = articles.find(a => a.slug === resolvedParams.slug) || articles[0];
  
  return {
    title: `${article.title} - AETIER Journal`,
    description: article.description,
    keywords: ['brand strategy', 'marketing', 'design', 'culture', 'branding'],
    openGraph: {
      title: `${article.title} - AETIER Journal`,
      description: article.description,
      url: `https://aetier.com/journal/${resolvedParams.slug}`,
      siteName: 'AETIER',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.title} - AETIER Journal`,
      description: article.description,
    },
    alternates: {
      canonical: `https://aetier.com/journal/${resolvedParams.slug}`,
    },
  };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return <JournalArticleClient params={params} />;
}