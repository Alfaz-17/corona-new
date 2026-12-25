"use client"

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import api from '@/lib/api';
import { MarineLoader } from '@/components/common/marine-loader';
import { ProductCard } from '@/components/product-card';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { FaqSection } from '@/components/boty/faq-section';
import { BrandSeoProfile, getBrandSeoProfile } from '@/lib/brand-seo';
import { getGuidesForBrand } from '@/lib/editorial-guides';
import { brandToSlug, formatBrandDisplayName } from '@/lib/utils';
import { trackConversion } from '@/lib/analytics';

export default function BrandDetailContent({
  initialProducts,
  initialBrandInfo,
  displayNameOverride,
  brandProfile,
}: {
  initialProducts?: any[];
  initialBrandInfo?: any;
  displayNameOverride?: string;
  brandProfile?: BrandSeoProfile;
}) {
  const params = useParams();
  const brandName = params.brandName as string;
  const [products, setProducts] = useState<any[]>(initialProducts || []);
  const [brandInfo, setBrandInfo] = useState<any>(initialBrandInfo || null);
  const [loading, setLoading] = useState(initialProducts === undefined);

  const cleanSlug = brandToSlug(brandInfo?.name || brandName);
  const activeProfile = brandProfile || getBrandSeoProfile(cleanSlug, brandInfo?.name);
  const displayName =
    displayNameOverride || activeProfile.name || formatBrandDisplayName(brandInfo?.name || brandName);

  useEffect(() => {
    if (initialProducts !== undefined) return;
    const fetchBrandProducts = async () => {
      try {
        setLoading(true);
        const brandsRes = await api.get('/brands');
        const targetBrand = brandsRes.data.find(
          (b: any) =>
            b._id === brandName ||
            brandToSlug(b.name || '') === brandToSlug(decodeURIComponent(brandName))
        );

        if (targetBrand) {
          setBrandInfo(targetBrand);
        }

        const res = await api.get(
          `/products?brand=${encodeURIComponent(targetBrand ? targetBrand._id : brandName)}`
        );
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching brand products:", error);
      } finally {
        setLoading(false);
      }
    };
    if (brandName) fetchBrandProducts();
  }, [brandName, initialProducts]);

  if (loading) return <MarineLoader />;

  return (
    <main className="min-h-screen pb-20 pt-32">
      <div className="bg-muted/30 pb-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Brands', href: '/brands' },
              { label: displayName, href: `/brand/${cleanSlug}` },
            ]}
          />

          <h1 className="text-4xl md:text-6xl font-bold text-primary uppercase tracking-wider mt-6">
            {activeProfile.h1 || `${displayName} Marine Spare Parts`}
          </h1>
          <p className="text-muted-foreground text-sm md:text-base mt-4 max-w-4xl leading-relaxed">
            {brandInfo?.description && brandInfo.description.trim().length > 80
              ? brandInfo.description
              : activeProfile.intro}
          </p>
          <p className="text-xs text-muted-foreground mt-3 max-w-4xl">
            <strong className="text-primary uppercase tracking-wider">Independent Supplier Notice:</strong> Corona Marine Parts is an independent marine spare parts supplier and is not an authorised OEM distributor unless expressly stated otherwise.
          </p>
          {cleanSlug === 'kongsberg' && (
            <div className="flex flex-wrap gap-3 mt-5">
              <Link href="/kongsberg-rcu-controllers" className="px-3.5 py-2 bg-white border border-border text-[10px] font-bold uppercase tracking-widest text-primary hover:border-accent hover:text-accent transition-colors">
                RCU502 Controllers Hub &rarr;
              </Link>
              <Link href="/kongsberg-rio-420-modules" className="px-3.5 py-2 bg-white border border-border text-[10px] font-bold uppercase tracking-widest text-primary hover:border-accent hover:text-accent transition-colors">
                RIO 420 Modules (RMP420 / RDIOR420 / RTB420) &rarr;
              </Link>
              <Link href="/kongsberg-rio200-modules" className="px-3.5 py-2 bg-white border border-border text-[10px] font-bold uppercase tracking-widest text-primary hover:border-accent hover:text-accent transition-colors">
                RIO200 Modules (RHUB200-5 / RSER200-4) &rarr;
              </Link>
              <Link href="/blog/how-to-identify-marine-automation-part-nameplate" className="px-3.5 py-2 bg-white border border-border text-[10px] font-bold uppercase tracking-widest text-accent hover:border-primary transition-colors">
                Nameplate Identification Guide &rarr;
              </Link>
            </div>
          )}
          {products.length > 0 && (
            <p className="text-muted-foreground uppercase tracking-widest text-xs font-bold mt-4">
              {products.length} {displayName} {products.length === 1 ? 'item' : 'items'} matched
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-16">
        {products.length === 0 ? (
          <div className="p-10 md:p-16 border border-border bg-white max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-2xl font-bold text-primary uppercase tracking-wider">
              Request {displayName} Spare Parts
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our online listing for {displayName} is currently being updated. Send your part number,
              model, or nameplate photo and our Bhavnagar sourcing team will check current warehouse
              and yard stock for you.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                href={`/contact?part=${encodeURIComponent(displayName)}`}
                className="px-8 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
              >
                Request {displayName} Quote
              </Link>
              <button
                type="button"
                onClick={() => {
                  trackConversion('whatsapp_click', { location: 'brand_empty', brand: displayName })
                  window.open(`https://wa.me/919376502550?text=${encodeURIComponent(`I'm looking for ${displayName} marine spare parts`)}`, '_blank', 'noopener,noreferrer')
                }}
                className="px-8 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1da851] transition-colors cursor-pointer"
              >
                WhatsApp Part Number
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            <AnimatePresence>
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Brand Product Families, Identification Tips & Categories Hub */}
        <div className="mt-24 pt-16 border-t border-border grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-bold text-primary uppercase tracking-widest mb-5">
              {displayName} Equipment &amp; Product Families
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground mb-8">
              {activeProfile.productFamilies.map((fam, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-accent font-bold">0{idx + 1}.</span>
                  <span>{fam}</span>
                </li>
              ))}
            </ul>
            {activeProfile.relatedCategories.length > 0 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">
                    Related Spare Part Categories
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeProfile.relatedCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products/${cat.slug}`}
                        className="px-3.5 py-2 bg-muted/30 border border-border text-xs font-semibold text-primary hover:border-accent hover:text-accent transition-colors"
                      >
                        {cat.name} &rarr;
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">
                    Related Technical &amp; Matching Guides
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {getGuidesForBrand(cleanSlug, products).map((g) => (
                      <Link
                        key={g.slug}
                        href={`/blog/${g.slug}`}
                        className="px-3.5 py-2 bg-white border border-border text-xs font-semibold text-primary hover:border-accent hover:text-accent transition-colors"
                      >
                        {g.shortLabel} &rarr;
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-muted/20 p-8 border border-border">
            <h2 className="text-xl font-bold text-primary uppercase tracking-widest mb-5">
              How to Identify Your {displayName} Part
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground mb-6">
              {activeProfile.identificationTips.map((tip, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-accent font-bold">&bull;</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mb-6">
              Condition grade (New, Unused Surplus, or Used), pre-dispatch inspection findings, and written warranty terms are confirmed on your quote.{" "}
              <Link href="/blog/how-to-identify-marine-automation-part-nameplate" className="text-primary underline hover:text-accent font-semibold">
                Nameplate Guide
              </Link>{" "}
              &middot;{" "}
              <Link href="/warranty-and-testing" className="text-primary underline hover:text-accent font-semibold">
                Testing &amp; Warranty Policy
              </Link>{" "}
              &middot;{" "}
              <Link href="/shipping-and-export" className="text-primary underline hover:text-accent font-semibold">
                Worldwide Export
              </Link>
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/contact?part=${encodeURIComponent(displayName)}`}
                className="px-6 py-3 bg-accent text-white text-xs font-bold uppercase tracking-widest hover:bg-primary transition-colors"
              >
                Request Quote
              </Link>
              <a
                href="tel:+919376502550"
                onClick={() => trackConversion('phone_click', { location: 'brand_page', brand: displayName })}
                className="px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
              >
                Call +91 93765 02550
              </a>
              <button
                type="button"
                onClick={() => {
                  trackConversion('whatsapp_click', { location: 'brand_page', brand: displayName })
                  window.open(`https://wa.me/919376502550?text=${encodeURIComponent(`I'm looking for ${displayName} marine spare parts`)}`, '_blank', 'noopener,noreferrer')
                }}
                className="px-6 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1da851] transition-colors cursor-pointer"
              >
                WhatsApp Inquiry
              </button>
            </div>
          </div>
        </div>

        {/* Visible Brand FAQs matching FAQPage Schema */}
        <FaqSection
          compact
          faqs={activeProfile.faqs}
          eyebrow={`${displayName} FAQs`}
          heading={`Common Questions About ${displayName} Marine Spares`}
        />
      </div>
    </main>
  );
}
