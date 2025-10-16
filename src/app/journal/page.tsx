import { Metadata } from 'next';
import JournalPageClient from './JournalPageClient';

export const metadata: Metadata = {
  title: 'The Journal - Strategic Marketing Insights',
  description: 'A curated collection of our perspectives on strategy, design, and culture. We explore the ideas that shape enduring brands and the strategic thinking that drives meaningful growth.',
  keywords: [
    'marketing insights',
    'brand strategy articles',
    'design thinking',
    'marketing strategy blog',
    'brand development insights',
    'creative strategy articles',
    'marketing thought leadership',
    'brand positioning insights',
    'digital marketing strategy',
    'brand storytelling'
  ],
  openGraph: {
    title: 'The Journal - Strategic Marketing Insights | AETIER',
    description: 'A curated collection of our perspectives on strategy, design, and culture. We explore the ideas that shape enduring brands and the strategic thinking that drives meaningful growth.',
    images: [
      {
        url: '/assets/images/og-journal.jpg',
        width: 1200,
        height: 630,
        alt: 'AETIER Journal - Strategic Marketing Insights',
      },
    ],
  },
  twitter: {
    title: 'The Journal - Strategic Marketing Insights | AETIER',
    description: 'A curated collection of our perspectives on strategy, design, and culture. We explore the ideas that shape enduring brands.',
    images: ['/assets/images/twitter-journal.jpg'],
  },
  alternates: {
    canonical: '/journal',
  },
};

export default function JournalPage() {
  return <JournalPageClient />;
}