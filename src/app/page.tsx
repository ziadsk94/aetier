import { Metadata } from 'next';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BrandPhilosophy from '@/components/BrandPhilosophy';
import FeaturedWork from '@/components/FeaturedWork';
import CoreServices from '@/components/CoreServices';
import OurProcess from '@/components/OurProcess';
import ClientTestimonials from '@/components/ClientTestimonials';
import JournalInsights from '@/components/JournalInsights';
import ContactCTA from '@/components/ContactCTA';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Strategic Marketing Agency for Brands with Intention',
  description: 'AETIER builds brands that are not only seen, but felt and remembered. We integrate strategy, design, and narrative into a single, cohesive force for lasting impact.',
  keywords: [
    'strategic marketing agency',
    'brand strategy',
    'brand identity design',
    'digital experience design',
    'content marketing strategy',
    'brand positioning',
    'marketing consulting',
    'brand development',
    'creative agency',
    'brand storytelling'
  ],
  openGraph: {
    title: 'AETIER - Strategic Marketing Agency for Brands with Intention',
    description: 'AETIER builds brands that are not only seen, but felt and remembered. We integrate strategy, design, and narrative into a single, cohesive force for lasting impact.',
    images: [
      {
        url: '/assets/images/og-homepage.jpg',
        width: 1200,
        height: 630,
        alt: 'AETIER - Strategic Marketing Agency Homepage',
      },
    ],
  },
  twitter: {
    title: 'AETIER - Strategic Marketing Agency for Brands with Intention',
    description: 'AETIER builds brands that are not only seen, but felt and remembered. We integrate strategy, design, and narrative into a single, cohesive force.',
    images: ['/assets/images/twitter-homepage.jpg'],
  },
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-parchment">
      <StructuredData />
      <Header />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Brand Philosophy Section */}
      <BrandPhilosophy />
      
          {/* Featured Work Section */}
          <FeaturedWork />
          
          {/* Core Services Section */}
          <CoreServices />
          
          {/* Our Process Section */}
          <OurProcess />
          
          {/* Client Testimonials Section */}
          <ClientTestimonials />
          
          {/* Journal Insights Section */}
          <JournalInsights />
          
          {/* Contact CTA Section */}
          <ContactCTA />
          
          {/* Footer */}
          <Footer />
    </div>
  );
}
