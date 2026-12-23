'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, PackageCheck, Search } from 'lucide-react';
import Breadcrumbs from '@/components/seo/breadcrumbs';
import { getPrimaryBrandLabel } from '@/lib/site-config';
import { getProductSlug } from '@/lib/utils';

interface StockListContentProps {
  initialProducts: any[];
  categories: any[];
}

const CONDITION_LABELS: Record<string, string> = {
  new: 'New',
  unused: 'Unused Surplus',
  refurbished: 'Reconditioned',
  used: 'Used',
};

export default function StockListContent({
  initialProducts,
  categories,
}: StockListContentProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    return initialProducts.filter((product) => {
      const catId = String(product.category?._id || product.category || '');
      if (selectedCategory !== 'all' && catId !== selectedCategory) {
        return false;
      }

      const cond = String(product.condition || 'refurbished').toLowerCase();
      if (selectedCondition !== 'all' && cond !== selectedCondition) {
        return false;
      }

      if (!q) return true;

      const haystack = [
        product.title,
        product.summary,
        getPrimaryBrandLabel(product),
        product.modelNumber,
        product.mpn,
        product.sku,
        ...(Array.isArray(product.alternatePartNumbers) ? product.alternatePartNumbers : []),
        product.category?.name,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [initialProducts, query, selectedCategory, selectedCondition]);

  return (
    <main className="min-h-screen pb-20 pt-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Stock List', href: '/stock-list' }]} />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent block mb-3">
            Alang &amp; Bhavnagar Inventory Directory
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight">
            Marine Spare Parts Stock List
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-3xl mt-4 leading-relaxed">
            Browse our active part numbers across marine automation, fire detection, engine alarm systems, and navigation equipment. Filter by model, MPN, or manufacturer to inspect individual unit details or request a fast written quotation.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="bg-white border border-border p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search part number, model, brand, or alternate ref..."
              aria-label="Search stock list by part number, model, or brand"
              className="w-full pl-10 pr-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs text-primary"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs font-medium text-primary"
            >
              <option value="all">All Categories ({initialProducts.length})</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by condition"
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              className="w-full px-3 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs font-medium text-primary"
            >
              <option value="all">All Conditions</option>
              <option value="new">New</option>
              <option value="unused">Unused Surplus</option>
              <option value="refurbished">Reconditioned</option>
              <option value="used">Used</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>
            Showing <strong className="text-primary">{filteredProducts.length}</strong> of{' '}
            <strong className="text-primary">{initialProducts.length}</strong> listed spares
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/kongsberg-rio-420-modules"
              className="text-accent font-bold uppercase tracking-wider hover:underline"
            >
              Kongsberg RIO 420 Hub
            </Link>
            <Link
              href="/kongsberg-rio200-modules"
              className="text-accent font-bold uppercase tracking-wider hover:underline"
            >
              Kongsberg RIO200 Hub
            </Link>
            <Link
              href="/kongsberg-rcu-controllers"
              className="text-accent font-bold uppercase tracking-wider hover:underline"
            >
              Kongsberg RCU Controllers
            </Link>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="bg-white border border-border overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-border bg-muted/20 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <th className="py-4 px-5">Product Name</th>
                <th className="py-4 px-4">Brand</th>
                <th className="py-4 px-4">Model / Part #</th>
                <th className="py-4 px-4">Category</th>
                <th className="py-4 px-4">Condition</th>
                <th className="py-4 px-5 text-right">Details / Quote</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 px-6 text-center text-muted-foreground">
                    No stocked listings matched your search.{' '}
                    <Link href="/contact" className="text-accent font-bold underline">
                      Send us your part number
                    </Link>{' '}
                    so we can check our sourcing network in Alang.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const slug = getProductSlug(product);
                  const brand = getPrimaryBrandLabel(product) || 'Marine OEM';
                  const partCode = [product.modelNumber, product.mpn].filter(Boolean).join(' · ') || product.sku || 'See unit label';
                  const conditionText =
                    CONDITION_LABELS[String(product.condition || '').toLowerCase()] || 'Reconditioned';

                  return (
                    <tr key={product._id} className="hover:bg-muted/10 transition-colors">
                      <td className="py-4 px-5">
                        <Link
                          href={`/product/${slug}`}
                          className="font-bold text-primary hover:text-accent transition-colors block"
                        >
                          {product.title}
                        </Link>
                        {product.summary && (
                          <span className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5 block">
                            {product.summary}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 font-medium text-primary whitespace-nowrap">
                        {brand}
                      </td>
                      <td className="py-4 px-4 font-mono text-[11px] text-primary">
                        {partCode}
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">
                        {product.category?.name || 'Marine Spares'}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-muted/40 border border-border text-[10px] font-bold uppercase tracking-wider text-primary">
                          <PackageCheck className="w-3 h-3 text-accent" />
                          {conditionText}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3">
                          <Link
                            href={`/product/${slug}`}
                            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-primary hover:text-accent"
                          >
                            View <ExternalLink className="w-3 h-3" />
                          </Link>
                          <Link
                            href={`/contact?part=${encodeURIComponent(product.mpn || product.modelNumber || product.title)}`}
                            className="px-3 py-1.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors"
                          >
                            Quote
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom CTA */}
        <div className="bg-white border border-border p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-primary uppercase tracking-wider">
              Do You Have Surplus Marine Electronics or Vessel Spares to Sell?
            </h2>
            <p className="text-xs text-muted-foreground max-w-2xl">
              Corona Marine Parts buys excess shipowner inventory, workshop spares, and removed bridge/engine room automation modules.
            </p>
          </div>
          <Link
            href="/sell-surplus-spares"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors shrink-0"
          >
            Sell Surplus Spares <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
