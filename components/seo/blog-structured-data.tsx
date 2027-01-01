import React from 'react';
import { SITE_URL, toAbsoluteImageUrl } from '@/lib/site-config';

type BlogStructuredDataProps = {
  blog: {
    title: string;
    excerpt: string;
    image: string;
    date: string;
    author?: string;
  };
  slug: string;
};

export default function BlogStructuredData({ blog, slug }: BlogStructuredDataProps) {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    ...(blog.image ? { "image": [toAbsoluteImageUrl(blog.image)] } : {}),
    "datePublished": blog.date,
    "author": [{
        "@type": "Organization",
        "name": "Corona Marine Parts",
        "url": SITE_URL
      }],
    "publisher": {
      "@type": "Organization",
      "name": "Corona Marine Parts",
      "url": SITE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/logo.png`
      }
    },
    "description": blog.excerpt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }}
    />
  );
}
