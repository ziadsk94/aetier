import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const canela = localFont({
  src: [
    {
      path: "../../public/assets/fonts/Canela-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Canela-ThinItalic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Canela-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Canela-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Canela-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Canela-RegularItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Canela-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Canela-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Canela-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Canela-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Canela-Black.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Canela-BlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-canela",
});

const satoshi = localFont({
  src: [
    {
      path: "../../public/assets/fonts/Satoshi-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Satoshi-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Satoshi-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Satoshi-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Satoshi-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Satoshi-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Satoshi-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Satoshi-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/Satoshi-Black.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/Satoshi-BlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
});

const ibmPlexMono = localFont({
  src: [
    {
      path: "../../public/assets/fonts/IBMPlexMono-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-ExtraLightItalic.ttf",
      weight: "200",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-LightItalic.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-MediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-SemiBoldItalic.ttf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/IBMPlexMono-BoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: 'AETIER - Strategic Marketing Agency for Brands with Intention',
    template: '%s | AETIER'
  },
  description: 'AETIER is a strategic marketing agency for brands with intention. We build brands that are not only seen, but felt and remembered through integrated strategy, design, and narrative.',
  keywords: [
    'strategic marketing agency',
    'brand strategy',
    'brand identity',
    'digital experience design',
    'content marketing',
    'brand positioning',
    'marketing strategy',
    'brand development',
    'creative agency',
    'brand consulting'
  ],
  authors: [{ name: 'AETIER Studio' }],
  creator: 'AETIER Studio',
  publisher: 'AETIER Studio',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://aetier.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aetier.com',
    siteName: 'AETIER',
    title: 'AETIER - Strategic Marketing Agency for Brands with Intention',
    description: 'AETIER is a strategic marketing agency for brands with intention. We build brands that are not only seen, but felt and remembered through integrated strategy, design, and narrative.',
    images: [
      {
        url: '/assets/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AETIER - Strategic Marketing Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AETIER - Strategic Marketing Agency for Brands with Intention',
    description: 'AETIER is a strategic marketing agency for brands with intention. We build brands that are not only seen, but felt and remembered.',
    images: ['/assets/images/twitter-image.jpg'],
    creator: '@aetier',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${canela.variable} ${satoshi.variable} ${ibmPlexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
