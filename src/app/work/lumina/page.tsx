import { Metadata } from 'next';
import LuminaCaseStudyClient from './LuminaCaseStudyClient';

export const metadata: Metadata = {
  title: 'LUMINA Case Study - Brand Strategy & Digital Experience',
  description: 'Discover how we transformed Lumina Skincare into a premium brand through strategic positioning, digital experience design, and e-commerce optimization. See the results: +150% social engagement, +40% conversion rate.',
  keywords: [
    'Lumina skincare case study',
    'skincare brand strategy',
    'beauty brand development',
    'e-commerce design case study',
    'digital experience design',
    'brand positioning strategy',
    'skincare marketing strategy',
    'beauty brand identity'
  ],
  openGraph: {
    title: 'LUMINA Case Study - Brand Strategy & Digital Experience | AETIER',
    description: 'Discover how we transformed Lumina Skincare into a premium brand through strategic positioning, digital experience design, and e-commerce optimization.',
    images: [
      {
        url: '/assets/images/og-lumina-case-study.jpg',
        width: 1200,
        height: 630,
        alt: 'LUMINA Case Study - Brand Strategy & Digital Experience',
      },
    ],
  },
  twitter: {
    title: 'LUMINA Case Study - Brand Strategy & Digital Experience | AETIER',
    description: 'Discover how we transformed Lumina Skincare into a premium brand through strategic positioning, digital experience design, and e-commerce optimization.',
    images: ['/assets/images/twitter-lumina-case-study.jpg'],
  },
  alternates: {
    canonical: '/work/lumina',
  },
};

export default function LuminaCaseStudy() {
  return <LuminaCaseStudyClient />;
}