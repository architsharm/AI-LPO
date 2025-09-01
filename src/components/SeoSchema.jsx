import React from 'react';

export default function SeoSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": "https://www.legaltechai.com/#organization",
        "name": "LegalTech AI - AI-Powered Legal Services",
        "url": "https://www.legaltechai.com/",
        "logo": "https://www.legaltechai.com/logo.png",
        "description": "Global leader in AI-powered legal services. Experience unparalleled automation with our expert paralegals and state-of-the-art technology platform. Serving 500+ law firms worldwide with 99.8% accuracy.",
        "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=90",
        "telephone": "+1-800-456-4789",
        "priceRange": "$$ - $$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1200 Legal Innovation Center",
          "addressLocality": "New York",
          "postalCode": "10001",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "40.7128",
          "longitude": "-74.0060"
        },
        "openingHoursSpecification": [
          { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "08:00", "closes": "20:00" },
          { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "17:00" },
          { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "00:00", "closes": "00:00", "validFrom": "2024-01-01", "validThrough": "2024-12-31" }
        ],
        "sameAs": [
            "https://www.linkedin.com/company/legaltechai",
            "https://www.twitter.com/legaltechai"
        ],
        "hasOffer": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Contract Generation & Review" }, "price": "2500", "priceCurrency": "USD" },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Legal Document Automation" }, "price": "1800", "priceCurrency": "USD" },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Case Law Research" }, "price": "2200", "priceCurrency": "USD" }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "847",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.legaltechai.com/#website",
        "url": "https://www.legaltechai.com/",
        "name": "LegalTech AI - AI-Powered Legal Automation Platform",
        "publisher": { "@id": "https://www.legaltechai.com/#organization" },
        "potentialAction": {
            "@type": "SearchAction",
            "target": "https://www.legaltechai.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "Review",
        "itemReviewed": { "@id": "https://www.legaltechai.com/#organization" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "author": { "@type": "Person", "name": "James Mitchell, Managing Partner" },
        "reviewBody": "LegalTech AI has completely transformed our document processing workflow. The AI automation combined with expert paralegal review delivers exceptional accuracy and speed that has revolutionized our practice efficiency."
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}