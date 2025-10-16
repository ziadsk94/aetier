import { Metadata } from 'next';
import WorkPageClient from './WorkPageClient';

export const metadata: Metadata = {
  title: 'Case Studies - Strategic Brand Work',
  description: 'Explore our curated portfolio of strategic brand work. See how we build brands that are not only seen, but felt and remembered through integrated strategy, design, and narrative.',
  keywords: [
    'brand case studies',
    'strategic brand work',
    'brand identity examples',
    'marketing case studies',
    'brand development portfolio',
    'creative agency work',
    'brand strategy examples',
    'digital experience case studies'
  ],
  openGraph: {
    title: 'Case Studies - Strategic Brand Work | AETIER',
    description: 'Explore our curated portfolio of strategic brand work. See how we build brands that are not only seen, but felt and remembered.',
    images: [
      {
        url: '/assets/images/og-work.jpg',
        width: 1200,
        height: 630,
        alt: 'AETIER Case Studies - Strategic Brand Work',
      },
    ],
  },
  twitter: {
    title: 'Case Studies - Strategic Brand Work | AETIER',
    description: 'Explore our curated portfolio of strategic brand work. See how we build brands that are not only seen, but felt and remembered.',
    images: ['/assets/images/twitter-work.jpg'],
  },
  alternates: {
    canonical: '/work',
  },
};

export default function WorkPage() {
  return <WorkPageClient />;
}