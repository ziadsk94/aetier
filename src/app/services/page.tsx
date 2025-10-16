import { Metadata } from 'next';
import ServicesPageClient from './ServicesPageClient';

export const metadata: Metadata = {
  title: 'Services - Brand Strategy, Digital Design & Content',
  description: 'Our disciplines are designed to work in concert, building brands that are not only seen, but felt and remembered. We integrate strategy, design, and narrative into a single, cohesive force.',
  keywords: [
    'brand strategy services',
    'digital experience design',
    'content marketing services',
    'brand identity design',
    'marketing strategy consulting',
    'brand development services',
    'creative agency services',
    'brand positioning strategy',
    'UI UX design services',
    'brand consulting'
  ],
  openGraph: {
    title: 'Services - Brand Strategy, Digital Design & Content | AETIER',
    description: 'Our disciplines are designed to work in concert, building brands that are not only seen, but felt and remembered. We integrate strategy, design, and narrative into a single, cohesive force.',
    images: [
      {
        url: '/assets/images/og-services.jpg',
        width: 1200,
        height: 630,
        alt: 'AETIER Services - Brand Strategy, Digital Design & Content',
      },
    ],
  },
  twitter: {
    title: 'Services - Brand Strategy, Digital Design & Content | AETIER',
    description: 'Our disciplines are designed to work in concert, building brands that are not only seen, but felt and remembered.',
    images: ['/assets/images/twitter-services.jpg'],
  },
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}