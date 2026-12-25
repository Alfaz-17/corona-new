import React from 'react';
import { COMPANY_INFO, SITE_URL } from '@/lib/site-config';

export default function StructuredData() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": COMPANY_INFO.name,
    "alternateName": COMPANY_INFO.alternateName,
    "url": SITE_URL,
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE_URL}/logo.png`,
      "width": 512,
      "height": 512
    },
    "description": "Supplier of new, reconditioned and used marine automation systems, ship electronics and spare parts from Alang Shipyard, India with 24-hour dispatch to every port worldwide and a 30-day return policy.",
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "applicableCountry": "IN",
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 30,
      "returnMethod": "https://schema.org/ReturnByMail",
      "merchantReturnLink": `${SITE_URL}/warranty-and-testing`
    },
    "foundingDate": COMPANY_INFO.foundingDate,
    "telephone": COMPANY_INFO.phoneSchema,
    "email": COMPANY_INFO.email,
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": COMPANY_INFO.phoneSchema,
        "contactType": "sales",
        "areaServed": "Worldwide",
        "availableLanguage": ["English", "Hindi", "Gujarati"]
      },
      {
        "@type": "ContactPoint",
        "email": COMPANY_INFO.email,
        "contactType": "customer service",
        "areaServed": "Worldwide"
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": COMPANY_INFO.streetAddress,
      "addressLocality": COMPANY_INFO.city,
      "addressRegion": COMPANY_INFO.region,
      "postalCode": COMPANY_INFO.postalCode,
      "addressCountry": COMPANY_INFO.country
    },
    "sameAs": [
      COMPANY_INFO.facebook,
      COMPANY_INFO.linkedin
    ]
  };

  const localBusinessData = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Store"],
    "name": COMPANY_INFO.name,
    "description": "Supplier of reconditioned and new marine spare parts, ship automation systems, engine room machinery, and marine electronics near Alang Shipyard, Gujarat, India.",
    "telephone": COMPANY_INFO.phoneDisplay,
    "email": COMPANY_INFO.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": COMPANY_INFO.streetAddress,
      "addressLocality": COMPANY_INFO.city,
      "addressRegion": COMPANY_INFO.region,
      "postalCode": COMPANY_INFO.postalCode,
      "addressCountry": COMPANY_INFO.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 21.7645,
      "longitude": 72.1416
    },
    "url": SITE_URL,
    "image": `${SITE_URL}/logo.png`,
    "priceRange": "$$",
    "paymentAccepted": ["Cash", "Bank Transfer", "Wire Transfer"],
    "currenciesAccepted": "USD, INR, EUR",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "16:00"
      }
    ]
  };

  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": COMPANY_INFO.name,
    "alternateName": COMPANY_INFO.alternateName,
    "url": SITE_URL,
    "description": "New, reconditioned and used marine automation, electronics, and ship spare parts from Alang, India — 24h dispatch to every port & 30-day return policy.",
    "publisher": {
      "@type": "Organization",
      "name": COMPANY_INFO.name,
      "url": SITE_URL
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/products?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
      />
    </>
  );
}
