import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import FaqStructuredData from "@/components/seo/faq-schema"
import ItemListStructuredData from "@/components/seo/item-list-structured-data"
import { PageHero } from "@/components/common/page-hero"
import { FaqSection } from "@/components/boty/faq-section"
import { ProductCard } from "@/components/product-card"
import { getProducts } from "@/lib/catalog-data"
import {
  ALL_KONGSBERG_FAMILY_SLUGS,
  KONGSBERG_FAMILY_HUBS,
  KongsbergFamilyHub,
} from "@/lib/kongsberg-presets"
import { COMPANY_INFO, formatAbsoluteSeoTitle, SITE_URL } from "@/lib/site-config"
import { getProductSlug } from "@/lib/utils"

export function getKongsbergHubMetadata(hubSlug: string): Metadata {
  const hub = KONGSBERG_FAMILY_HUBS[hubSlug]
  if (!hub) return {}
  const formattedTitle = formatAbsoluteSeoTitle(hub.metaTitle, 60)

  return {
    title: {
      absolute: formattedTitle,
    },
    description: hub.metaDescription,
    keywords: [...hub.keywords, "Kongsberg marine automation India", "Corona Marine Parts"],
    alternates: {
      canonical: `/${hub.slug}`,
    },
    openGraph: {
      title: formattedTitle,
      description: hub.metaDescription,
      url: `${SITE_URL}/${hub.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: formattedTitle,
      description: hub.metaDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  }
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
    .join(" ")

  return regex.test(searchable)
}

export default async function KongsbergFamilyPage({ hubSlug }: { hubSlug: string }) {
  const hub: KongsbergFamilyHub | undefined = KONGSBERG_FAMILY_HUBS[hubSlug]
  if (!hub) notFound()

  const allProducts = await getProducts({ includeKeywords: true })
  const matcher = new RegExp(hub.matchRegexSource, "i")
  const matchedProducts = allProducts.filter((product: any) => productMatchesHub(product, matcher))

  const siblingHubs = ALL_KONGSBERG_FAMILY_SLUGS.filter((slug) => slug !== hub.slug).map(
    (slug) => KONGSBERG_FAMILY_HUBS[slug]
  )

  return (
    <main className="min-h-screen pb-20 bg-background">
      <ItemListStructuredData
        products={matchedProducts}
        listName={hub.h1}
        listUrl={`${SITE_URL}/${hub.slug}`}
      />
      <FaqStructuredData faqs={hub.faqs} />

      <PageHero
        eyebrow={hub.eyebrow}
        title={hub.h1}
        subtitle={hub.intro}
        image="/marine-automation-new.png"
        compact
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Brands", href: "/brands" },
            { label: "Kongsberg", href: "/brand/kongsberg" },
            { label: hub.h1, href: `/${hub.slug}` },
          ]}
        />

        {/* Reference Table Card */}
        <section className="bg-white rounded-2xl border border-border p-6 md:p-8 marine-shadow space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-primary">
              Module Models &amp; Part Numbers Covered
            </h2>
            <span className="text-xs text-muted-foreground">
              Verify exact label part # and revision before ordering
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-background text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 px-4">Model</th>
                  <th className="py-3 px-4">Part Number</th>
                  <th className="py-3 px-4">Function / System Role</th>
                  <th className="py-3 px-4 text-right">Enquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {hub.modelsCovered.map((item) => {
                  const directMatch = matchedProducts.find((p: any) =>
                    productMatchesHub(p, new RegExp(item.model, "i"))
                  )

                  return (
                    <tr key={item.model} className="hover:bg-background/70 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-primary">
                        {directMatch ? (
                          <Link
                            href={`/product/${getProductSlug(directMatch)}`}
                            className="text-primary underline hover:text-accent transition-colors"
                          >
                            {item.model}
                          </Link>
                        ) : (
                          item.model
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-primary">
                        {item.partNumber}
                      </td>
                      <td className="py-3.5 px-4 text-muted-foreground text-xs sm:text-sm">
                        {item.role}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        {directMatch ? (
                          <Link
                            href={`/product/${getProductSlug(directMatch)}`}
                            className="inline-block px-3.5 py-1.5 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary-light transition-colors"
                          >
                            View {item.model}
                          </Link>
                        ) : (
                          <Link
                            href={`/contact?part=${encodeURIComponent(`Kongsberg ${item.model} (${item.partNumber})`)}`}
                            className="inline-block px-3.5 py-1.5 rounded-lg border border-primary text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors"
                          >
                            Check Stock
                          </Link>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Catalog Matches */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-primary">
              Live Matching Units in Inventory ({matchedProducts.length})
            </h2>
            <Link
              href="/brand/kongsberg"
              className="text-xs font-bold text-accent hover:underline"
            >
              All Kongsberg Spares →
            </Link>
          </div>

          {matchedProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {matchedProducts.map((product: any) => (
                <ProductCard key={product._id} product={product} tone="light" />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-border p-8 md:p-10 marine-shadow space-y-4">
              <p className="text-base text-primary font-bold">
                Need an immediate quote on {hub.modelsCovered.map((m) => m.model).join(", ")}?
              </p>
              <p className="text-sm text-muted-foreground max-w-3xl leading-relaxed">
                Stock arrives frequently from vessel machinery dispatches in Alang, Gujarat. Send a photo of your installed unit&apos;s label and revision number to check active availability or rapid sourcing from our Bhavnagar warehouse ({COMPANY_INFO.phoneDisplay}).
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
                >
                  Request Availability &amp; Photos
                </Link>
                <Link
                  href="/stock-list"
                  className="px-6 py-3 rounded-lg border-2 border-border text-primary text-xs font-bold uppercase tracking-wider hover:border-primary transition-colors"
                >
                  Search Full Stock List
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* Sibling Kongsberg Hubs */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {siblingHubs.map((sib) => (
            <Link
              key={sib.slug}
              href={`/${sib.slug}`}
              className="bg-white rounded-xl border border-border p-6 marine-shadow hover:border-primary hover:-translate-y-1 transition-all space-y-2 block"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
                {sib.eyebrow}
              </span>
              <h3 className="text-sm font-extrabold text-primary">{sib.h1}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2">{sib.metaDescription}</p>
            </Link>
          ))}
          <Link
            href="/brand/kongsberg"
            className="bg-white rounded-xl border border-border p-6 marine-shadow hover:border-primary hover:-translate-y-1 transition-all space-y-2 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Brand Spares Directory
            </span>
            <h3 className="text-sm font-extrabold text-primary">Kongsberg Marine Spare Parts Hub</h3>
            <p className="text-xs text-muted-foreground">
              Explore all stocked Kongsberg Autronica, K-Chief, and bridge automation components.
            </p>
          </Link>
        </section>

        <FaqSection faqs={hub.faqs} compact heading="Kongsberg Module Enquiries — FAQs" />
      </div>
    </main>
  )
}
