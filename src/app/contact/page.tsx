import { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact - Let\'s Begin the Conversation',
  description: 'Our studio is located in the heart of the city, but our partnerships are global. For new business inquiries, collaborations, or to simply start a dialogue, please use the channels below.',
  keywords: [
    'contact marketing agency',
    'brand strategy consultation',
    'marketing agency contact',
    'brand development inquiry',
    'creative agency contact',
    'marketing consulting contact',
    'brand strategy meeting',
    'marketing partnership inquiry'
  ],
  openGraph: {
    title: 'Contact - Let\'s Begin the Conversation | AETIER',
    description: 'Our studio is located in the heart of the city, but our partnerships are global. For new business inquiries, collaborations, or to simply start a dialogue, please use the channels below.',
    images: [
      {
        url: '/assets/images/og-contact.jpg',
        width: 1200,
        height: 630,
        alt: 'AETIER Contact - Let\'s Begin the Conversation',
      },
    ],
  },
  twitter: {
    title: 'Contact - Let\'s Begin the Conversation | AETIER',
    description: 'Our studio is located in the heart of the city, but our partnerships are global. For new business inquiries, collaborations, or to simply start a dialogue.',
    images: ['/assets/images/twitter-contact.jpg'],
  },
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}