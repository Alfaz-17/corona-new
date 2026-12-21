import React from 'react';
import { SITE_URL } from '@/lib/site-config';
import { getProductFaqs } from '@/lib/seo-faqs';
import FaqStructuredData from './faq-schema';

type ProductStructuredDataProps = {
  product: {
    _id?: string;
    title: string;
    description: string;
    image: string;
    images?: string[];
    category?: any;
    price?: number;
    availability?: string;
    condition?: string;
    brandName?: string;
    brand?: any;
    modelNumber?: string;
    sku?: string;
    mpn?: string;
    compatibleWith?: string;
    specifications?: Record<string, any>;
    keywords?: string[];
    reviews?: Array<{ rating: number; userName?: string; comment?: string; date?: string }>;
  };
  slug: string;
};

export default function ProductStructuredData({ product, slug }: ProductStructuredDataProps) {
  const reviewCount = product.reviews?.filter(r => r.rating > 0).length || 0;
  const brandName = product.brandName || (product.brand && product.brand.name) || '';
  const categoryName = product.category?.name || 'Marine Equipment';

  const allImages: string[] = [];
  if (product.image) {
    allImages.push(product.image.startsWith('http') ? product.image : `${SITE_URL}${product.image}`);
  }
  if (product.images && Array.isArray(product.images)) {
    for (const img of product.images) {
      allImages.push(img.startsWith('http') ? img : `${SITE_URL}${img}`);
    }
  }

  const productData: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "image": allImages.length > 0 ? allImages : [`${SITE_URL}/placeholder.jpg`],
    "description": product.description || `${product.title} (${categoryName}) supplied by Corona Marine Parts from Alang, India.`,
    "sku": product.sku || product.modelNumber || product.mpn || undefined,
    "mpn": product.mpn || product.modelNumber || product.sku || undefined,
    "category": categoryName,
    "url": `${SITE_URL}/product/${slug}`,
  };

  if (!productData["sku"]) delete productData["sku"];
  if (!productData["mpn"]) delete productData["mpn"];

  if (product.modelNumber) {
    productData["model"] = product.modelNumber;
  }

  if (brandName) {
    productData["brand"] = {
      "@type": "Brand",
      "name": brandName
    };
  }

  if (product.specifications && typeof product.specifications === 'object') {
    const props = Object.entries(product.specifications)
      .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
      .map(([name, value]) => ({
        "@type": "PropertyValue",
        "name": name,
        "value": String(value),
      }));
    if (product.compatibleWith) {
      props.unshift({
        "@type": "PropertyValue",
        "name": "Compatible Systems",
        "value": product.compatibleWith,
      });
    }
    if (props.length > 0) {
      productData["additionalProperty"] = props;
    }
  } else if (product.compatibleWith) {
    productData["additionalProperty"] = [
      {
        "@type": "PropertyValue",
        "name": "Compatible Systems",
        "value": product.compatibleWith,
      },
    ];
  }

  const itemCondition =
    product.condition === 'new'
      ? "https://schema.org/NewCondition"
      : product.condition === 'used'
        ? "https://schema.org/UsedCondition"
        : "https://schema.org/RefurbishedCondition";

  const conditionLabel =
    product.condition === 'new'
      ? 'New'
      : product.condition === 'used'
        ? 'Used'
        : 'Reconditioned';

  const offerData: Record<string, any> = {
    "@type": "Offer",
    "url": `${SITE_URL}/product/${slug}`,
    "availability": product.availability === 'in-stock'
      ? "https://schema.org/InStock"
      : product.availability === 'out-of-stock'
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/PreOrder",
    "itemCondition": itemCondition,
    "seller": {
      "@type": "Organization",
      "name": "Corona Marine Parts",
      "url": SITE_URL
    }
  };

  // Only include price if a real price > 0 exists
  if (product.price && product.price > 0) {
    offerData["priceCurrency"] = "USD";
    offerData["price"] = product.price.toFixed(2);
    const validUntil = new Date();
    validUntil.setFullYear(validUntil.getFullYear() + 1);
    offerData["priceValidUntil"] = validUntil.toISOString().split('T')[0];
  }

  productData["offers"] = offerData;

  if (reviewCount > 0 && product.reviews) {
    const totalRating = product.reviews.reduce((acc, r) => acc + r.rating, 0);
    productData["aggregateRating"] = {
      "@type": "AggregateRating",
      "ratingValue": (totalRating / reviewCount).toFixed(1),
      "reviewCount": reviewCount,
      "bestRating": "5",
      "worstRating": "1"
    };

    productData["review"] = product.reviews.slice(0, 5).map(r => ({
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": r.rating,
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": r.userName || "Verified Buyer"
      },
      ...(r.comment ? { "reviewBody": r.comment } : {}),
      ...(r.date ? { "datePublished": new Date(r.date).toISOString().split('T')[0] } : {})
    }));
  }

  const productFaqs = getProductFaqs(product.title, categoryName, conditionLabel);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productData) }}
      />
      <FaqStructuredData faqs={productFaqs} />
    </>
  );
}
