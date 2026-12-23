import React from 'react';
import { collectProductImageUrls, SITE_URL } from '@/lib/site-config';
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
    alternatePartNumbers?: string[];
    faq?: Array<{ question?: string; answer?: string }>;
    reviews?: Array<{ rating: number; userName?: string; comment?: string; date?: string }>;
  };
  slug: string;
};

export default function ProductStructuredData({ product, slug }: ProductStructuredDataProps) {
  const validReviews = (product.reviews || []).filter((r) => r && r.rating > 0);
  const reviewCount = validReviews.length;
  const hasRealReviews = reviewCount > 0;
  const hasRealPrice = typeof product.price === 'number' && product.price > 0;

  const brandName = product.brandName || (product.brand && product.brand.name) || '';
  const categoryName = product.category?.name || 'Marine Equipment';
  const allImages = collectProductImageUrls(product, SITE_URL);
  const pageUrl = `${SITE_URL}/product/${slug}`;
  const cleanDescription =
    product.description ||
    `${product.title} (${categoryName}) supplied by Corona Marine Parts from Alang, India.`;

  const conditionLabel =
    product.condition === 'new'
      ? 'New'
      : product.condition === 'unused'
        ? 'Unused'
        : product.condition === 'used'
          ? 'Used'
          : 'Reconditioned';

  const customFaqs = Array.isArray(product.faq)
    ? product.faq
        .filter((f) => f && f.question?.trim() && f.answer?.trim())
        .map((f) => ({ question: f.question!.trim(), answer: f.answer!.trim() }))
    : [];
  const productFaqs =
    customFaqs.length > 0
      ? customFaqs
      : getProductFaqs(product.title, categoryName, conditionLabel);

  // Google Product Snippets & Merchant Listings require a real numeric price > 0 or real reviews.
  // For B2B Request-Quote items with no public price and no reviews yet, emit valid ItemPage schema
  // so Google Search Console / Rich Results Test reports zero invalid Product/Offer errors.
  if (!hasRealPrice && !hasRealReviews) {
    const itemPageSchema: Record<string, any> = {
      "@context": "https://schema.org",
      "@type": "ItemPage",
      "name": product.title,
      "url": pageUrl,
      "description": cleanDescription,
      ...(allImages.length > 0
        ? {
            "primaryImageOfPage": {
              "@type": "ImageObject",
              "url": allImages[0],
            },
            "image": allImages,
          }
        : {}),
      "isPartOf": {
        "@type": "WebSite",
        "name": "Corona Marine Parts",
        "url": SITE_URL,
      },
      "about": {
        "@type": "Thing",
        "name": product.title,
        "description": cleanDescription,
        ...(brandName
          ? {
              "alternateName": [brandName, product.modelNumber, product.sku]
                .filter(Boolean)
                .join(' '),
            }
          : {}),
      },
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemPageSchema) }}
        />
        <FaqStructuredData faqs={productFaqs} />
      </>
    );
  }

  const productData: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    ...(allImages.length > 0 ? { "image": allImages } : {}),
    "description": cleanDescription,
    "sku": product.sku || product.modelNumber || product.mpn || undefined,
    "mpn": product.mpn || product.modelNumber || product.sku || undefined,
    "category": categoryName,
    "url": pageUrl,
  };

  if (!productData["sku"]) delete productData["sku"];
  if (!productData["mpn"]) delete productData["mpn"];

  if (product.modelNumber) {
    productData["model"] = product.modelNumber;
  }

  if (brandName) {
    productData["brand"] = {
      "@type": "Brand",
      "name": brandName,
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
    product.condition === 'new' || product.condition === 'unused'
      ? "https://schema.org/NewCondition"
      : product.condition === 'used'
        ? "https://schema.org/UsedCondition"
        : "https://schema.org/RefurbishedCondition";

  if (hasRealPrice) {
    const validUntilYear = new Date().getUTCFullYear() + 1;
    productData["offers"] = {
      "@type": "Offer",
      "url": pageUrl,
      "priceCurrency": "USD",
      "price": (product.price as number).toFixed(2),
      "priceValidUntil": `${validUntilYear}-12-31`,
      "availability":
        product.availability === 'in-stock'
          ? "https://schema.org/InStock"
          : product.availability === 'out-of-stock'
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/PreOrder",
      "itemCondition": itemCondition,
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "IN",
        "returnPolicyCategory": "https://schema.org/MerchantReturnUnspecified",
        "merchantReturnLink": `${SITE_URL}/warranty-and-testing`,
      },
      "seller": {
        "@type": "Organization",
        "name": "Corona Marine Parts",
        "url": SITE_URL,
      },
    };
  }

  if (hasRealReviews) {
    const totalRating = validReviews.reduce((acc, r) => acc + r.rating, 0);
    productData["aggregateRating"] = {
      "@type": "AggregateRating",
      "ratingValue": (totalRating / reviewCount).toFixed(1),
      "reviewCount": reviewCount,
      "bestRating": "5",
      "worstRating": "1",
    };

    productData["review"] = validReviews.slice(0, 5).map((r) => ({
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": r.rating,
        "bestRating": "5",
      },
      "author": {
        "@type": "Person",
        "name": r.userName || "Verified Buyer",
      },
      ...(r.comment ? { "reviewBody": r.comment } : {}),
      ...(r.date ? { "datePublished": new Date(r.date).toISOString().split('T')[0] } : {}),
    }));
  }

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
