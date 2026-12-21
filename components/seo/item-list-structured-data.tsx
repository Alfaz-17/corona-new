import React from 'react';
import { isIndexableImageUrl, SITE_URL, toAbsoluteImageUrl } from '@/lib/site-config';
import { getProductSlug } from '@/lib/utils';

type Product = {
  _id: string;
  title: string;
  slug?: string;
  image: string;
  category?: { name: string };
  brandName?: string;
};

type ItemListStructuredDataProps = {
  products: Product[];
  listName?: string;
  listUrl?: string;
};

// ItemList Schema - tells Google this page has a list of products
// This helps get product listings shown as rich results in search
export default function ItemListStructuredData({ products, listName, listUrl }: ItemListStructuredDataProps) {
  if (!products || products.length === 0) return null;

  const itemListData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": listName || "Marine Spare Parts Inventory",
    "url": listUrl || `${SITE_URL}/products`,
    "numberOfItems": products.length,
    "itemListElement": products.slice(0, 100).map((product, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": product.title,
      "url": `${SITE_URL}/product/${getProductSlug(product)}`,
      ...(isIndexableImageUrl(product.image)
        ? { "image": toAbsoluteImageUrl(product.image, SITE_URL) }
        : {}),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListData) }}
    />
  );
}
