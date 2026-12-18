"use client"

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import api from '@/lib/api';
import { MarineLoader } from '@/components/common/marine-loader';
import { ProductCard } from '@/components/product-card';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { brandToSlug, formatBrandDisplayName } from '@/lib/utils';
import { trackConversion } from '@/lib/analytics';

export default function BrandDetailContent({
  initialProducts,
  initialBrandInfo,
  displayNameOverride,
}: {
  initialProducts?: any[];
  initialBrandInfo?: any;
  displayNameOverride?: string;
}) {
  const params = useParams();
  const brandName = params.brandName as string;
  const [products, setProducts] = useState<any[]>(initialProducts || []);
  const [brandInfo, setBrandInfo] = useState<any>(initialBrandInfo || null);
  const [loading, setLoading] = useState(initialProducts === undefined);

  const displayName =
    displayNameOverride || formatBrandDisplayName(brandInfo?.name || brandName);
  const cleanSlug = brandToSlug(brandInfo?.name || brandName);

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
            {displayName} Marine Spare Parts
          </h1>
          <p className="text-muted-foreground text-sm mt-4 max-w-2xl leading-relaxed">
            {brandInfo?.description?.trim() ? (
              brandInfo.description
            ) : (
              <>
                Corona Marine Parts supplies <strong>{displayName}</strong> marine automation modules,
                controllers, electronics, and ship spare parts from Bhavnagar, near Alang, Gujarat.
                Every unit is inspected prior to dispatch with exact condition stated.
              </>
            )}
          </p>
          {products.length > 0 && (
            <p className="text-muted-foreground uppercase tracking-widest text-xs font-bold mt-4">
              {products.length} {displayName} {products.length === 1 ? 'item' : 'items'} listed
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
                href="/contact"
                className="px-8 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
              >
                Request {displayName} Quote
              </Link>
              <a
                href={`https://wa.me/919376502550?text=${encodeURIComponent(`I'm looking for ${displayName} marine spare parts`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion('whatsapp_click', { location: 'brand_empty', brand: displayName })}
                className="px-8 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1da851] transition-colors"
              >
                WhatsApp Part Number
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            <AnimatePresence>
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Brand Information & Enquiry */}
        <div className="mt-24 pt-16 border-t border-border">
          <h2 className="text-xl font-bold text-primary uppercase tracking-widest mb-6">
            Sourcing {displayName} Marine Spares
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl mb-8">
            Share the full {displayName} model number, part number, and nameplate photo when requesting
            a quotation. We confirm unit condition (new, reconditioned, or used), applicable warranty
            terms, and worldwide shipping options before you place an order.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+919376502550"
              onClick={() => trackConversion('phone_click', { location: 'brand_page', brand: displayName })}
              className="px-8 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
            >
              Call for {displayName} Parts
            </a>
            <a
              href={`https://wa.me/919376502550?text=${encodeURIComponent(`I'm looking for ${displayName} marine spare parts`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion('whatsapp_click', { location: 'brand_page', brand: displayName })}
              className="px-8 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1da851] transition-colors"
            >
              WhatsApp Inquiry
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
