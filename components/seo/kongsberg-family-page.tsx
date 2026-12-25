import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import FaqStructuredData from '@/components/seo/faq-schema';
import ItemListStructuredData from '@/components/seo/item-list-structured-data';
import { FaqSection } from '@/components/boty/faq-section';
import { ProductCard } from '@/components/product-card';
import { getProducts } from '@/lib/catalog-data';
import {
  ALL_KONGSBERG_FAMILY_SLUGS,
  KONGSBERG_FAMILY_HUBS,
  KongsbergFamilyHub,
} from '@/lib/kongsberg-presets';
import { COMPANY_INFO, formatAbsoluteSeoTitle, SITE_URL } from '@/lib/site-config';
import { getProductSlug } from '@/lib/utils';

export function getKongsbergHubMetadata(hubSlug: string): Metadata {
  const hub = KONGSBERG_FAMILY_HUBS[hubSlug];
  if (!hub) return {};
  const formattedTitle = formatAbsoluteSeoTitle(hub.metaTitle, 60);

  return {
    title: {
      absolute: formattedTitle,
    },
    description: hub.metaDescription,
    keywords: [...hub.keywords, 'Kongsberg marine automation India', 'Corona Marine Parts'],
    alternates: {
      canonical: `/${hub.slug}`,
    },
    openGraph: {
      title: formattedTitle,
      description: hub.metaDescription,
      url: `${SITE_URL}/${hub.slug}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: formattedTitle,
      description: hub.metaDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
      },
    },
  };
}

function productMatchesHub(product: any, regex: RegExp): boolean {
  const searchable = [
    product.title,
    product.summary,
    product.brandName,
    product.brand?.name,
    product.modelNumber,
    product.mpn,
    product.sku,
    product.compatibleWith,
    ...(Array.isArray(product.alternatePartNumbers) ? product.alternatePartNumbers : []),
    ...(Array.isArray(product.keywords) ? product.keywords : []),
  ]
    .filter(Boolean)
    .join(' ');

  return regex.test(searchable);
}

export default async function KongsbergFamilyPage({ hubSlug }: { hubSlug: string }) {
  const hub: KongsbergFamilyHub | undefined = KONGSBERG_FAMILY_HUBS[hubSlug];
  if (!hub) {
    notFound();
  }

  const allProducts = await getProducts({ includeKeywords: true });
  const matcher = new RegExp(hub.matchRegexSource, 'i');
  const matchedProducts = allProducts.filter((product: any) => productMatchesHub(product, matcher));

  const siblingHubs = ALL_KONGSBERG_FAMILY_SLUGS.filter((slug) => slug !== hub.slug).map(
    (slug) => KONGSBERG_FAMILY_HUBS[slug]
  );

  return (
    <main className="min-h-screen pb-20 pt-36 bg-background">
      <ItemListStructuredData
        products={matchedProducts}
        listName={hub.h1}
        listUrl={`${SITE_URL}/${hub.slug}`}
      />
      <FaqStructuredData faqs={hub.faqs} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        <div className="bg-muted/30 border border-border p-8 md:p-12 space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Brands', href: '/brands' },
              { label: 'Kongsberg', href: '/brand/kongsberg' },
              { label: hub.h1, href: `/${hub.slug}` },
            ]}
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent block">
            {hub.eyebrow}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight">
            {hub.h1}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-4xl leading-relaxed">
            {hub.intro}
          </p>
        </div>

        {/* Model & Part Number Reference Table */}
        <section className="bg-white border border-border p-6 md:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-primary uppercase tracking-wider">
              Module Models &amp; Part Numbers Covered
            </h2>
            <span className="text-[11px] text-muted-foreground">
              Verify exact label part # and revision before ordering
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-muted/20 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  <th className="py-3 px-4">Model</th>
                  <th className="py-3 px-4">Part Number</th>
                  <th className="py-3 px-4">Function / System Role</th>
                  <th className="py-3 px-4 text-right">Enquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {hub.modelsCovered.map((item) => {
                  const directMatch = matchedProducts.find((p: any) =>
                    productMatchesHub(p, new RegExp(item.model, 'i'))
                  );

                  return (
                    <tr key={item.model} className="hover:bg-muted/10">
                      <td className="py-3.5 px-4 font-bold text-primary">{item.model}</td>
                      <td className="py-3.5 px-4 font-mono text-primary">{item.partNumber}</td>
                      <td className="py-3.5 px-4 text-muted-foreground">{item.role}</td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        {directMatch ? (
                          <Link
                            href={`/product/${getProductSlug(directMatch)}`}
                            className="inline-block px-3 py-1.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors"
                          >
                            View Unit
                          </Link>
                        ) : (
                          <Link
                            href={`/contact?part=${encodeURIComponent(`Kongsberg ${item.model} (${item.partNumber})`)}`}
                            className="inline-block px-3 py-1.5 border border-primary text-primary text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors"
                          >
                            Check Stock
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Catalog Matches */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-primary uppercase tracking-wider">
              Live Matching Units in Inventory ({matchedProducts.length})
            </h2>
            <Link
              href="/brand/kongsberg"
              className="text-xs font-bold uppercase tracking-widest text-accent hover:underline"
            >
              All Kongsberg Spares →
            </Link>
          </div>

          {matchedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {matchedProducts.map((product: any) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-border p-8 md:p-10 space-y-4">
              <p className="text-sm text-primary font-semibold">
                Need an immediate quote on {hub.modelsCovered.map((m) => m.model).join(', ')}?
              </p>
              <p className="text-xs text-muted-foreground max-w-3xl leading-relaxed">
                Stock arrives frequently from vessel machinery dispatches in Alang, Gujarat. Send a photo of your installed unit&apos;s label and revision number to check active availability or rapid sourcing from our Bhavnagar warehouse ({COMPANY_INFO.phoneDisplay}).
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
                >
                  Request Availability &amp; Photos
                </Link>
                <Link
                  href="/stock-list"
                  className="px-6 py-3 border border-border text-primary text-xs font-bold uppercase tracking-widest hover:border-accent transition-colors"
                >
                  Search Full Stock List
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* Cross-Navigation Across Kongsberg Module Hubs */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {siblingHubs.map((sib) => (
            <Link
              key={sib.slug}
              href={`/${sib.slug}`}
              className="bg-white border border-border p-6 hover:border-accent transition-colors space-y-2 block"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent block">
                {sib.eyebrow}
              </span>
              <h3 className="text-sm font-bold text-primary uppercase">{sib.h1}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2">{sib.metaDescription}</p>
            </Link>
          ))}
          <Link
            href="/brand/kongsberg"
            className="bg-white border border-border p-6 hover:border-accent transition-colors space-y-2 block"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent block">
              Brand Spares Directory
            </span>
            <h3 className="text-sm font-bold text-primary uppercase">Kongsberg Marine Spare Parts Hub</h3>
            <p className="text-xs text-muted-foreground">
              Explore all stocked Kongsberg Autronica, K-Chief, and bridge automation components.
            </p>
          </Link>
        </section>

        <FaqSection faqs={hub.faqs} compact heading="Kongsberg Module Enquiries — FAQs" />
      </div>
    </main>
  );
}
