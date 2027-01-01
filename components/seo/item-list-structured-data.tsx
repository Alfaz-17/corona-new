import React from 'react';
import { getProductSeoImageUrls, SITE_URL } from '@/lib/site-config';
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
  listId?: string;
};

// ItemList Schema - tells Google this page has a list of products
// This helps get product listings shown as rich results in search
export default function ItemListStructuredData({ products, listName, listUrl, listId }: ItemListStructuredDataProps) {
  if (!products || products.length === 0) return null;

  const itemListData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    ...(listId ? { "@id": listId } : {}),
    "name": listName || "Marine Spare Parts Inventory",
    "url": listUrl || `${SITE_URL}/products`,
    "numberOfItems": products.length,
    "itemListElement": products.slice(0, 100).map((product, index) => {
      const firstImage = getProductSeoImageUrls(product, SITE_URL)[0];
      return {
        "@type": "ListItem",
        "position": index + 1,
        "name": product.title,
        "url": `${SITE_URL}/product/${getProductSlug(product)}`,
        ...(firstImage ? { "image": firstImage } : {}),
      };
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListData) }}
    />
  );
}
