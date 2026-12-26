"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { MarineLoader } from '@/components/common/marine-loader';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { brandToSlug, formatBrandDisplayName } from '@/lib/utils';
import { ALL_CURATED_BRAND_SUMMARIES } from '@/lib/brand-seo';

export default function BrandsContent({ initialBrands }: { initialBrands?: any[] }) {
  const [brands, setBrands] = useState<any[]>(initialBrands || []);
  const [loading, setLoading] = useState(initialBrands === undefined);

  useEffect(() => {
    if (initialBrands !== undefined) return;
    const fetchBrands = async () => {
      try {
        const res = await api.get("/brands");
        setBrands(res.data);
      } catch (error) {
        console.error("Error fetching brands:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
  }, [initialBrands]);

  if (loading) return <MarineLoader />;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] pt-32 flex items-center justify-center bg-primary overflow-hidden">
         <div className="absolute inset-0 z-0">
          <img 
            src="/pexels-pixabay-163726.jpg" 
            alt="Marine Equipment Brands - Trusted Manufacturers for Ship Spare Parts" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold uppercase tracking-wider mb-4">
              Trusted Marine Brands
            </h1>
            <p className="text-xl text-accent font-medium uppercase tracking-widest">
              We supply parts from industry-leading marine manufacturers worldwide
            </p>
          </motion.div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="container mx-auto px-6 lg:px-8 mt-8">
        <Breadcrumbs items={[
          { label: 'Brands', href: '/brands' },
        ]} />
      </div>

      {/* Brands Grid */}
      <section id="marine-automation" className="py-16 container mx-auto px-6 lg:px-8">
        <div className="mb-12 p-6 bg-muted/20 border border-border">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent block mb-2">
            Topic Cluster · Automation OEMs
          </span>
          <h2 className="text-xl font-bold text-primary uppercase tracking-widest mb-3">
            Marine Automation Manufacturers in Stock
          </h2>
          <p className="text-sm text-muted-foreground mb-5 max-w-3xl">
            Browse stocked automation controllers, sensors, PCBs, and alarm displays by maker, or view our{' '}
            <Link href="/products/marine-automation" className="text-primary font-bold underline hover:text-accent">
              Marine Automation Spare Parts
            </Link>{' '}
            hub.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { name: 'Hyundai', slug: 'hyundai' },
              { name: 'Norcontrol', slug: 'norcontrol' },
              { name: 'Wartsila', slug: 'wartsila' },
              { name: 'Honeywell', slug: 'honeywell' },
              { name: 'Rosemount', slug: 'rosemount' },
              { name: 'Camille Bauer', slug: 'camille-bauer' },
              { name: 'Rolls-Royce', slug: 'rolls-royce' },
              { name: 'Musasino', slug: 'musasino' },
              { name: 'Omron', slug: 'omron' },
              { name: 'SELCO', slug: 'selco' },
              { name: 'Panasia', slug: 'panasia' },
              { name: 'SF-Control', slug: 'sfcontrol' },
              { name: 'Nagano Keiki', slug: 'nagano-keiki' },
              { name: 'Komeco', slug: 'komeco' },
              { name: 'STX Engine', slug: 'stx-engine' },
              { name: 'Schaller Automation', slug: 'schaller-automation' },
            ].map((item) => (
              <Link
                key={item.slug}
                href={`/brand/${item.slug}`}
                className="px-3.5 py-2 bg-white border border-border text-xs font-bold uppercase tracking-wider text-primary hover:border-accent hover:text-accent transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold text-primary uppercase tracking-widest mb-4">
          Marine Equipment Manufacturers & Brands
        </h2>
        <p className="text-muted-foreground mb-12 max-w-3xl leading-relaxed">
          Corona Marine Parts supplies genuine spare parts and components from the world's leading marine 
          equipment manufacturers. All parts are sourced from Alang Shipyard and quality-verified before shipping worldwide.
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {brands.map((brand, index) => {
            const cleanName = formatBrandDisplayName(brand.name);
            const cleanSlug = brandToSlug(brand.name);
            return (
            <Link
              key={brand._id}
              href={`/brand/${cleanSlug}`}
            >
              <motion.div
                className="relative group aspect-square bg-white border border-border overflow-hidden hover:border-accent transition-all duration-500 shadow-sm hover:shadow-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="absolute inset-0 p-8 flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={`${cleanName} - Marine Equipment Manufacturer | Corona Marine Parts`}
                    title={`${cleanName} Marine Parts`}
                    className="max-h-full max-w-full object-contain transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                     <h3 className="text-white font-bold text-center uppercase tracking-widest text-sm">{cleanName}</h3>
                     <span className="text-accent text-[10px] uppercase tracking-widest mt-2 font-bold">View Parts →</span>
                  </div>
                </div>
              </motion.div>
            </Link>
            );
          })}
        </div>

        {/* Complete Manufacturer Hub Directory (Internal Links for SEO) */}
        <div className="mt-20 pt-14 border-t border-border">
          <h2 className="text-xl font-bold text-primary uppercase tracking-widest mb-3">
            All Stocked &amp; Sourceable Marine Manufacturers
          </h2>
          <p className="text-sm text-muted-foreground mb-8 max-w-3xl">
            Browse dedicated spare parts pages by manufacturer. Each page includes product families,
            nameplate identification guidance, and current matched stock from Alang, Gujarat.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {ALL_CURATED_BRAND_SUMMARIES.map((b) => (
              <Link
                key={b.slug}
                href={`/brand/${b.slug}`}
                className="p-3.5 bg-white border border-border hover:border-accent hover:bg-accent/5 transition-colors flex flex-col justify-between"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {b.name}
                </span>
                <span className="text-[10px] text-muted-foreground mt-1 line-clamp-1">
                  {b.titleFocus}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-16 bg-muted/20 border-t border-border">
        <div className="container mx-auto px-6 lg:px-8">
          <h3 className="text-xl font-bold text-primary uppercase tracking-widest mb-6">
            Genuine Marine Parts from Top Manufacturers
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-4xl">
            Corona Marine Parts supplies marine automation, electronics, fire detection, tank gauging, and engine room spares
            from leading marine manufacturers including Kongsberg, ABB, Siemens, Consilium Salwico, Rolls-Royce, Hyundai,
            Selco, Alfa Laval, Wärtsilä, Honeywell, Rosemount, Furuno, and JRC. All units are sourced in Alang, Gujarat,
            inspected for nameplate accuracy and condition before dispatch, and shipped worldwide with export paperwork.
          </p>
        </div>
      </section>
    </main>
  );
}
