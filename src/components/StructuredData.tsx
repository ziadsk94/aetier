export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AETIER",
    "description": "AETIER is a strategic marketing agency for brands with intention. We build brands that are not only seen, but felt and remembered through integrated strategy, design, and narrative.",
    "url": "https://aetier.com",
    "logo": "https://aetier.com/assets/images/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "",
      "contactType": "customer service",
      "email": "studio@aetier.com"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "City",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://linkedin.com/company/aetier",
      "https://instagram.com/aetier"
    ],
    "foundingDate": "2020",
    "founder": {
      "@type": "Person",
      "name": "AETIER Studio"
    },
    "serviceArea": {
      "@type": "Country",
      "name": "United States"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Marketing Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Brand Strategy & Identity",
            "description": "Before a brand can resonate, it must have a clear and resonant voice. We begin at the core, defining the foundational principles, narrative, and positioning that will guide every decision."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Digital Experience & Design",
            "description": "A brand's digital presence is its most dynamic and interactive expression. We design and build seamless digital ecosystems that are intuitive, emotive, and impeccably crafted."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Content & Campaigns",
            "description": "A great brand platform deserves an equally compelling narrative. We create and distribute content that builds cultural relevance and forges genuine connections."
          }
        }
      ]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "AETIER",
    "url": "https://aetier.com",
    "description": "AETIER is a strategic marketing agency for brands with intention. We build brands that are not only seen, but felt and remembered.",
    "publisher": {
      "@type": "Organization",
      "name": "AETIER"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://aetier.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}
