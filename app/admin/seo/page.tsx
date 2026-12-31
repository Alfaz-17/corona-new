"use client"

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import {
  TrendingUp,
  Download,
  Wand2,
  ExternalLink,
  Search,
  CheckCircle2,
  AlertTriangle,
  Edit,
  X,
  Save,
  Loader2,
  FileCheck2,
  Copy,
  Send
} from 'lucide-react';
import api from '@/lib/api';
import { evaluateProductSeo } from '@/lib/seo-score';
import { ProductSeoFields, ProductFormSeoState } from '@/components/admin/product-seo-fields';
import { getGscInspectUrl, SITE_URL } from '@/lib/site-config';
import { findCatalogEntryForProduct, getRecommendedProductImages } from '@/lib/product-seo-catalog-73';
import { getProductSlug, isObjectIdString } from '@/lib/utils';

const fetcher = (url: string) => api.get(url).then((res) => res.data);

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '').replace(/\r?\n/g, ' ');
  return `"${str.replace(/"/g, '""')}"`;
}

export default function AdminSeoCenterPage() {
  const { data: stats, mutate: mutateStats } = useSWR('/products/dashboard/stats', fetcher);
  const { data: products = [], mutate: mutateProducts } = useSWR('/products?includeDrafts=true', fetcher);

  const [filterTab, setFilterTab] = useState<'needs' | 'all' | 'optimized'>('needs');
  const [searchTerm, setSearchTerm] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isMigrating, setIsMigrating] = useState(false);

  // Quick SEO Editor Modal State
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [quickForm, setQuickForm] = useState<ProductFormSeoState | null>(null);
  const [isSavingQuick, setIsSavingQuick] = useState(false);

  // 73-Product Curated SEO Pack State
  const [isRunningPack, setIsRunningPack] = useState(false);
  const [overwritePackDesc, setOverwritePackDesc] = useState(true);
  const [packResult, setPackResult] = useState<any | null>(null);
  const [isPingingIndexNow, setIsPingingIndexNow] = useState(false);
  const [pingingProductId, setPingingProductId] = useState<string | null>(null);
  const [copiedProductId, setCopiedProductId] = useState<string | null>(null);

  const handlePingIndexNow = async (singleUrl?: string, productId?: string) => {
    if (productId) {
      setPingingProductId(productId);
    } else {
      setIsPingingIndexNow(true);
    }
    setMessage({ type: '', text: '' });
    try {
      const { data } = await api.post('/indexnow', singleUrl ? { urls: [singleUrl] } : undefined);
      setMessage({
        type: 'success',
        text: singleUrl
          ? `IndexNow pinged ${singleUrl} (HTTP ${data.status}).`
          : `IndexNow ping completed (HTTP ${data.status}): submitted ${data.submittedUrlsCount} live URLs.`,
      });
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error?.response?.data?.error || 'Could not submit URLs to IndexNow.',
      });
    } finally {
      setIsPingingIndexNow(false);
      setPingingProductId(null);
    }
  };

  const handleCopyProductUrl = async (url: string, productId: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedProductId(productId);
      setTimeout(() => setCopiedProductId((curr) => (curr === productId ? null : curr)), 2000);
    } catch {
      setMessage({ type: 'error', text: `Could not copy automatically. URL: ${url}` });
    }
  };

  const handleCatalogPack = async (mode: 'preview' | 'apply') => {
    setIsRunningPack(true);
    setMessage({ type: '', text: '' });
    try {
      const { data } = await api.post('/seo/apply-catalog-pack', {
        mode,
        overwriteDescriptions: overwritePackDesc,
        fixAlaramSlugs: true,
      });
      setPackResult(data);
      if (mode === 'apply') {
        setMessage({
          type: 'success',
          text: `Updated ${data.updatedCount} products (${data.perfectScoreCount}/${data.totalProducts} at 8/8 SEO score, ${data.descriptionsUpdatedCount ?? data.updatedCount} descriptions updated, ${data.slugsFixedCount} slug(s) fixed).`,
        });
        await Promise.all([mutateProducts(), mutateStats()]);
      } else {
        setMessage({
          type: 'success',
          text: `Preview complete: ${data.perfectScoreCount}/${data.totalProducts} currently at 8/8, matched ${data.matchedCount}, ${data.bloatedDescCount || 0} long/bloated description(s), ${data.typoSlugCount} slug issue(s).`,
        });
      }
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error?.response?.data?.error || 'Could not process the 73-product SEO pack.',
      });
    } finally {
      setIsRunningPack(false);
    }
  };

  const evaluatedProducts = useMemo(() => {
    return (products as any[])
      .map((product) => ({
        product,
        report: evaluateProductSeo(product),
      }))
      .sort((a, b) => a.report.percentage - b.report.percentage);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return evaluatedProducts.filter(({ product, report }) => {
      const matchesTab =
        filterTab === 'all' ||
        (filterTab === 'needs' && report.percentage < 85) ||
        (filterTab === 'optimized' && report.percentage >= 85);

      const matchesSearch =
        !term ||
        product.title?.toLowerCase().includes(term) ||
        product.primaryKeyword?.toLowerCase().includes(term) ||
        product.brandName?.toLowerCase().includes(term) ||
        product.slug?.toLowerCase().includes(term);

      return matchesTab && matchesSearch;
    });
  }, [evaluatedProducts, filterTab, searchTerm]);

  const handleFixSlugs = async () => {
    setIsMigrating(true);
    setMessage({ type: '', text: '' });
    try {
      const { data } = await api.post('/migrate-slugs');
      setMessage({ type: 'success', text: data.message || 'Slug migration completed.' });
      await Promise.all([mutateProducts(), mutateStats()]);
    } catch (error: any) {
      setMessage({ type: 'error', text: error?.response?.data?.error || 'Failed to fix slugs.' });
    } finally {
      setIsMigrating(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'URL',
      'Current Title',
      'Brand',
      'Model',
      'Part Number (SKU)',
      'Condition',
      'Category',
      'Image File',
      'Word Count',
      'Audit Score (/8)',
      'Audit Score (%)',
      'Primary Keyword',
      'Secondary Keywords',
      'Current Meta Title',
      'Current Meta Description',
      'Image ALT',
      'Missing Items',
      'Status',
    ];

    const rows = evaluatedProducts.map(({ product, report }) => {
      const wordCount = (product.description || '').trim().split(/\s+/).filter(Boolean).length;
      const productSlug = getProductSlug(product);
      return [
        `${SITE_URL}/product/${productSlug}`,
        product.title,
        product.brandName || product.brand?.name || '',
        product.modelNumber || '',
        product.sku || '',
        product.condition === 'refurbished' ? 'used' : (product.condition || 'used'),
        product.category?.name || '',
        product.image || '',
        wordCount,
        `${report.score}/${report.maxScore}`,
        `${report.percentage}%`,
        product.primaryKeyword || '',
        Array.isArray(product.keywords) ? product.keywords.join('; ') : '',
        product.metaTitle || '',
        product.metaDescription || '',
        product.imageAlt || '',
        report.missingLabels.join('; '),
        report.percentage >= 85 ? 'Ready' : 'Needs Optimization',
      ];
    });

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `corona-marine-seo-audit-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportImageManifestCsv = () => {
    const headers = [
      'Product URL',
      'Current Title',
      'Matched Catalog Item #',
      'Current Primary Image URL',
      'Current Additional Images',
      'Recommended File 1 (Front)',
      'Recommended ALT 1',
      'Recommended File 2 (Nameplate)',
      'Recommended ALT 2',
      'Recommended File 3 (Rear Terminals)',
      'Recommended ALT 3',
      'Image Status',
    ];

    const rows = evaluatedProducts.map(({ product }) => {
      const productSlug = getProductSlug(product);
      const entry = findCatalogEntryForProduct(product);
      const rec = getRecommendedProductImages(
        entry || {
          primaryKeyword: product.primaryKeyword,
          fixedSlug: productSlug,
          brandName: product.brandName || product.brand?.name,
          modelNumber: product.modelNumber,
          mpn: product.mpn,
          sku: product.sku,
          imageAlt: product.imageAlt,
          title: product.title,
        }
      );
      const extraCount = Array.isArray(product.images) ? product.images.length : 0;
      const hasRealMain = Boolean(product.image && !String(product.image).includes('placeholder'));
      const statusLabel = !hasRealMain
        ? 'Missing / Placeholder Image'
        : extraCount >= 2
          ? '3+ Real Photos'
          : 'Needs Nameplate / Rear Photos';

      return [
        `${SITE_URL}/product/${productSlug}`,
        product.title,
        entry ? `#${entry.itemNumber}` : '',
        product.image || '',
        Array.isArray(product.images) ? product.images.join(' | ') : '',
        rec[0].filename,
        rec[0].alt,
        rec[1].filename,
        rec[1].alt,
        rec[2].filename,
        rec[2].alt,
        statusLabel,
      ];
    });

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `corona-marine-image-seo-manifest-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const openQuickEditor = (product: any) => {
    setEditingProduct(product);
    setQuickForm({
      title: product.title || '',
      slug: product.slug || '',
      metaTitle: product.metaTitle || '',
      metaDescription: product.metaDescription || '',
      primaryKeyword: product.primaryKeyword || '',
      keywords: Array.isArray(product.keywords) ? product.keywords : [],
      imageAlt: product.imageAlt || '',
      brandName: product.brandName || product.brand?.name || '',
      modelNumber: product.modelNumber || '',
      mpn: product.mpn || '',
      sku: product.sku || '',
      condition: product.condition === 'refurbished' ? 'used' : (product.condition || 'used'),
      compatibleWith: product.compatibleWith || '',
      description: product.description || '',
      specifications: product.specifications || {},
      faq: Array.isArray(product.faq) ? product.faq : [],
    });
  };

  const handleQuickChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setQuickForm((prev) => (prev ? { ...prev, [name]: value } : prev));
  };

  const handleQuickSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !quickForm) return;
    setIsSavingQuick(true);
    const lockedSlug =
      editingProduct.slug && !isObjectIdString(editingProduct.slug)
        ? editingProduct.slug
        : quickForm.slug;
    try {
      await api.put(`/products/${editingProduct._id}`, {
        title: quickForm.title,
        slug: lockedSlug,
        metaTitle: quickForm.metaTitle,
        metaDescription: quickForm.metaDescription,
        primaryKeyword: quickForm.primaryKeyword,
        keywords: quickForm.keywords,
        imageAlt: quickForm.imageAlt,
        compatibleWith: quickForm.compatibleWith,
        description: quickForm.description,
        specifications: quickForm.specifications,
        ...(Array.isArray(quickForm.faq) ? { faq: quickForm.faq } : {}),
      });
      await Promise.all([mutateProducts(), mutateStats()]);
      setMessage({ type: 'success', text: `SEO updated for "${editingProduct.title}".` });
      setEditingProduct(null);
      setQuickForm(null);
    } catch (error: any) {
      setMessage({ type: 'error', text: error?.response?.data?.error || 'Could not save SEO updates.' });
    } finally {
      setIsSavingQuick(false);
    }
  };

  const seoHealth = stats?.seoHealth;

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary uppercase tracking-tighter">SEO Command Center</h1>
          <p className="text-xs font-bold text-accent uppercase tracking-[0.3em] mt-2">
            25-Product Launch Setup & Monthly 15-Product Optimization Hub
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleFixSlugs}
            disabled={isMigrating}
            className="px-5 py-3 bg-white border border-border text-primary text-[10px] font-bold uppercase tracking-widest hover:border-accent hover:text-accent transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {isMigrating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
            Fix Missing Slugs
          </button>
          <button
            type="button"
            onClick={() => handlePingIndexNow()}
            disabled={isPingingIndexNow}
            className="px-5 py-3 bg-white border border-border text-primary text-[10px] font-bold uppercase tracking-widest hover:border-accent hover:text-accent transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {isPingingIndexNow ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <TrendingUp className="w-3.5 h-3.5" />}
            Ping IndexNow
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-5 py-3 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" /> Export Audit CSV
          </button>
          <button
            type="button"
            onClick={handleExportImageManifestCsv}
            className="px-5 py-3 bg-white border border-border text-primary text-[10px] font-bold uppercase tracking-widest hover:border-accent hover:text-accent transition-colors flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" /> Export Image Filenames CSV
          </button>
        </div>
      </div>

      {message.text && (
        <div
          className={`p-4 text-xs font-bold uppercase tracking-widest border-l-4 ${
            message.type === 'success'
              ? 'bg-green-50 text-green-700 border-green-500'
              : 'bg-red-50 text-red-700 border-red-500'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Health Overview */}
      {seoHealth && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 border border-border">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">
              Average Product SEO
            </span>
            <div className="flex items-center justify-between mt-2">
              <span className="text-3xl font-extrabold text-primary">{seoHealth.averagePercentage}%</span>
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <p className="text-[11px] text-muted-foreground mt-2">
              {seoHealth.optimizedCount} of {stats.products} products ready (85%+)
            </p>
          </div>

          <div className="bg-white p-6 border border-border">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">
              Needs Optimization
            </span>
            <div className="flex items-center justify-between mt-2">
              <span className="text-3xl font-extrabold text-amber-600">{seoHealth.needsOptimization}</span>
              <AlertTriangle className="w-6 h-6 text-amber-500" />
            </div>
            <p className="text-[11px] text-muted-foreground mt-2">
              Missing Primary KW: {seoHealth.missingPrimaryKeyword} · Missing ALT: {seoHealth.missingImageAlt}
            </p>
          </div>

          <div className="bg-white p-6 border border-border">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">
              Categories SEO Gaps
            </span>
            <div className="flex items-center justify-between mt-2">
              <span className="text-3xl font-extrabold text-primary">
                {seoHealth.categoryMissingSlug + seoHealth.categoryMissingDesc}
              </span>
              <FileCheck2 className="w-6 h-6 text-accent" />
            </div>
            <p className="text-[11px] text-muted-foreground mt-2">
              Missing Slug: {seoHealth.categoryMissingSlug} · Missing Desc: {seoHealth.categoryMissingDesc}{' '}
              <Link href="/admin/categories" className="text-accent font-bold hover:underline">
                Fix →
              </Link>
            </p>
          </div>

          <div className="bg-white p-6 border border-border">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">
              Blog SEO Gaps
            </span>
            <div className="flex items-center justify-between mt-2">
              <span className="text-3xl font-extrabold text-primary">{seoHealth.blogMissingMeta}</span>
              <CheckCircle2 className="w-6 h-6 text-accent" />
            </div>
            <p className="text-[11px] text-muted-foreground mt-2">
              Articles missing slug or meta{' '}
              <Link href="/admin/blogs" className="text-accent font-bold hover:underline">
                Review →
              </Link>
            </p>
          </div>
        </div>
      )}

      {/* Technical Endpoints & Google Verification Links */}
      <div className="bg-white p-6 border border-border flex flex-wrap items-center justify-between gap-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
          Technical SEO & Google Tools:
        </span>
        <div className="flex flex-wrap gap-4 text-xs font-medium">
          <a href="/sitemap.xml" target="_blank" className="text-muted-foreground hover:text-accent flex items-center gap-1">
            sitemap.xml <ExternalLink className="w-3 h-3" />
          </a>
          <a href="/image-sitemap.xml" target="_blank" className="text-muted-foreground hover:text-accent flex items-center gap-1">
            image-sitemap.xml <ExternalLink className="w-3 h-3" />
          </a>
          <a href="/robots.txt" target="_blank" className="text-muted-foreground hover:text-accent flex items-center gap-1">
            robots.txt <ExternalLink className="w-3 h-3" />
          </a>
          <a href="/api/feed/google-merchant" target="_blank" className="text-muted-foreground hover:text-accent flex items-center gap-1">
            Merchant Feed <ExternalLink className="w-3 h-3" />
          </a>
          <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent flex items-center gap-1 font-bold">
            Search Console <ExternalLink className="w-3 h-3" />
          </a>
          <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent flex items-center gap-1 font-bold">
            GA4 Analytics <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* 73-Product SEO Pack & Duplicate Audit Tool */}
      <div className="bg-white p-6 border border-border space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest">
              73-Product SEO Pack &amp; Duplicate Audit
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              Preview matches, detect SAU-8810 / MEW113 / ODME / SPK2 / NSAC1 duplicates, fix <code className="text-primary">alaram</code> typo slugs, and apply keyword-mapped titles, metas &amp; copy.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-[11px] text-primary font-medium cursor-pointer mr-2">
              <input
                type="checkbox"
                checked={overwritePackDesc}
                onChange={(e) => setOverwritePackDesc(e.target.checked)}
                className="accent-accent"
              />
              Replace existing descriptions
            </label>
            <button
              type="button"
              disabled={isRunningPack}
              onClick={() => handleCatalogPack('preview')}
              className="px-4 py-2.5 border border-border text-primary text-[10px] font-bold uppercase tracking-widest hover:border-accent disabled:opacity-50"
            >
              {isRunningPack ? 'Checking...' : 'Preview Matches & Duplicates'}
            </button>
            <button
              type="button"
              disabled={isRunningPack}
              onClick={() => handleCatalogPack('apply')}
              className="px-5 py-2.5 bg-accent text-white text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-colors disabled:opacity-50"
            >
              Apply Curated SEO Pack
            </button>
          </div>
        </div>

        {packResult && (
          <div className="pt-4 border-t border-border space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div className="p-3 bg-muted/20 border border-border">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Matched Products</span>
                <span className="text-lg font-extrabold text-primary">{packResult.matchedCount} / {packResult.totalProducts}</span>
              </div>
              <div className="p-3 bg-muted/20 border border-border">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Slug / Typo Fixes</span>
                <span className="text-lg font-extrabold text-amber-600">{packResult.mode === 'apply' ? packResult.slugsFixedCount : packResult.typoSlugCount}</span>
              </div>
              <div className="p-3 bg-muted/20 border border-border">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Duplicate Alerts</span>
                <span className="text-lg font-extrabold text-red-600">{packResult.duplicateAlerts?.length || 0}</span>
              </div>
              <div className="p-3 bg-muted/20 border border-border">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Unmatched</span>
                <span className="text-lg font-extrabold text-primary">{packResult.unmatchedCount}</span>
              </div>
            </div>

            {packResult.duplicateAlerts?.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-red-700">
                  Duplicate / Competing Pages Found
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {packResult.duplicateAlerts.map((alert: any) => (
                    <div key={alert.group} className="p-4 bg-red-50/70 border border-red-200 text-xs space-y-2">
                      <div className="font-bold text-red-800">{alert.group}</div>
                      <p className="text-red-700/90 text-[11px]">{alert.recommendation}</p>
                      <ul className="space-y-1 pt-1">
                        {alert.items.map((item: any) => (
                          <li key={item._id} className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="truncate font-medium text-primary">{item.title}</span>
                            <Link
                              href={`/admin/products/${item._id}`}
                              className="text-accent font-bold shrink-0 hover:underline"
                            >
                              Edit →
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {packResult.matches?.some((m: any) => m.verificationNote) && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-amber-700">
                  Physical Nameplate Verification Reminders
                </h3>
                <div className="grid md:grid-cols-2 gap-2.5">
                  {packResult.matches
                    .filter((m: any) => m.verificationNote)
                    .map((m: any) => (
                      <div key={m.productId} className="p-3 bg-amber-50/70 border border-amber-200 text-[11px] flex items-start justify-between gap-2">
                        <div>
                          <span className="font-bold text-primary block">{m.currentTitle}</span>
                          <span className="text-amber-800">{m.verificationNote}</span>
                        </div>
                        <Link
                          href={`/admin/products/${m.productId}`}
                          className="text-accent font-bold shrink-0 hover:underline"
                        >
                          Verify →
                        </Link>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Filter & Queue Controls */}
      <div className="bg-white p-6 border border-border flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterTab('needs')}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border ${
              filterTab === 'needs' ? 'bg-amber-500 text-white border-amber-500' : 'border-border text-primary hover:border-accent'
            }`}
          >
            Needs Work ({evaluatedProducts.filter((x) => x.report.percentage < 85).length})
          </button>
          <button
            type="button"
            onClick={() => setFilterTab('all')}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border ${
              filterTab === 'all' ? 'bg-primary text-white border-primary' : 'border-border text-primary hover:border-accent'
            }`}
          >
            All ({evaluatedProducts.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterTab('optimized')}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border ${
              filterTab === 'optimized' ? 'bg-green-600 text-white border-green-600' : 'border-border text-primary hover:border-accent'
            }`}
          >
            Optimized ({evaluatedProducts.filter((x) => x.report.percentage >= 85).length})
          </button>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search title, keyword, brand..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
          />
        </div>
      </div>

      {/* Prioritized Product SEO Queue Table */}
      <div className="bg-white border border-border overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest">
                <th className="py-4 px-5">Product</th>
                <th className="py-4 px-5">Primary Keyword</th>
                <th className="py-4 px-5">Meta Lengths</th>
                <th className="py-4 px-5">SEO Score</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredProducts.map(({ product, report }) => {
                const productSlug = getProductSlug(product);
                const liveUrl = `${SITE_URL}/product/${productSlug}`;
                const richTestUrl = `https://search.google.com/test/rich-results?url=${encodeURIComponent(liveUrl)}`;
                const gscInspectUrl = getGscInspectUrl(liveUrl);

                return (
                  <tr key={product._id} className="hover:bg-muted/20 transition-colors">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-4">
                        <img
                          src={product.image || '/placeholder.svg'}
                          alt={product.imageAlt || product.title}
                          className="w-12 h-12 object-cover border border-border bg-muted shrink-0"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-xs font-bold text-primary uppercase line-clamp-1">{product.title}</p>
                            {product.published === false && (
                              <span className="px-2 py-0.5 bg-amber-100 border border-amber-300 text-amber-800 text-[9px] font-bold uppercase tracking-widest">
                                Draft
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-muted-foreground font-mono">
                            /product/{productSlug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      {product.primaryKeyword ? (
                        <span className="text-xs font-medium text-primary">{product.primaryKeyword}</span>
                      ) : (
                        <span className="text-[10px] font-bold uppercase text-amber-600">Not mapped</span>
                      )}
                    </td>
                    <td className="py-4 px-5 text-[11px] text-muted-foreground">
                      <div>Title: {(product.metaTitle || '').length} chars</div>
                      <div>Desc: {(product.metaDescription || '').length} chars</div>
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest border ${
                          report.percentage >= 85
                            ? 'bg-green-50 text-green-700 border-green-300'
                            : report.percentage >= 50
                              ? 'bg-amber-50 text-amber-700 border-amber-300'
                              : 'bg-red-50 text-red-700 border-red-300'
                        }`}
                      >
                        {report.score}/{report.maxScore} · {report.percentage}%
                      </span>
                      {report.missingLabels.length > 0 && (
                        <p className="text-[10px] text-muted-foreground mt-1 line-clamp-1">
                          {report.missingLabels.slice(0, 2).join(', ')}
                        </p>
                      )}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openQuickEditor(product)}
                          className="px-3 py-1.5 bg-accent text-white text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-colors"
                        >
                          Quick SEO
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePingIndexNow(liveUrl, String(product._id))}
                          disabled={pingingProductId === String(product._id)}
                          className="px-2.5 py-1.5 border border-border text-[10px] font-bold uppercase tracking-widest text-primary hover:border-accent flex items-center gap-1 disabled:opacity-50"
                          title="Submit this product URL directly to IndexNow"
                        >
                          {pingingProductId === String(product._id) ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            <Send className="w-3 h-3" />
                          )}
                          Ping
                        </button>
                        <a
                          href={gscInspectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 border border-primary/30 bg-primary/5 text-[10px] font-bold uppercase tracking-widest text-primary hover:border-accent hover:text-accent"
                          title="Open this URL in Google Search Console URL Inspection to Request Indexing"
                        >
                          GSC
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyProductUrl(liveUrl, String(product._id))}
                          className="p-1.5 border border-border text-muted-foreground hover:text-primary hover:border-accent"
                          title="Copy Live Product URL"
                        >
                          {copiedProductId === String(product._id) ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <a
                          href={richTestUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 border border-border text-[10px] font-bold uppercase tracking-widest text-primary hover:border-accent"
                          title="Test Structured Data in Google Rich Results Test"
                        >
                          Rich Test
                        </a>
                        <Link
                          href={`/admin/products/${product._id}`}
                          className="p-1.5 text-primary hover:text-accent"
                          title="Full Product Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/product/${productSlug}`}
                          target="_blank"
                          className="p-1.5 text-muted-foreground hover:text-primary"
                          title="Open Live Product Page"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-16 text-center text-xs font-bold uppercase text-muted-foreground">
                    No matching products in this queue.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inline Quick SEO Modal */}
      {editingProduct && quickForm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-background w-full max-w-4xl my-8 border border-border shadow-2xl">
            <div className="flex items-center justify-between p-6 bg-white border-b border-border sticky top-0 z-10">
              <div>
                <h2 className="text-lg font-bold text-primary uppercase tracking-tight">
                  Quick SEO Editor — {editingProduct.title}
                </h2>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                  Use AI Suggest SEO, verify facts, preview Google result, and save
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setQuickForm(null);
                }}
                className="p-2 text-muted-foreground hover:text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuickSave} className="p-6 space-y-8">
              <ProductSeoFields
                formData={quickForm}
                categoryName={editingProduct.category?.name}
                lockSlug={Boolean(editingProduct.slug && !isObjectIdString(editingProduct.slug))}
                onChange={handleQuickChange}
                onKeywordsChange={(keywords) =>
                  setQuickForm((prev) => (prev ? { ...prev, keywords } : prev))
                }
                onSpecificationsChange={(specifications) =>
                  setQuickForm((prev) => (prev ? { ...prev, specifications } : prev))
                }
                onSlugGenerate={(slug) =>
                  setQuickForm((prev) =>
                    prev
                      ? {
                          ...prev,
                          slug:
                            editingProduct.slug && !isObjectIdString(editingProduct.slug)
                              ? prev.slug
                              : slug,
                        }
                      : prev
                  )
                }
                onApplyAiSeo={(updates) =>
                  setQuickForm((prev) =>
                    prev
                      ? {
                          ...prev,
                          ...updates,
                          slug:
                            editingProduct.slug && !isObjectIdString(editingProduct.slug)
                              ? prev.slug
                              : (updates.slug ?? prev.slug),
                        }
                      : prev
                  )
                }
              />

              <div className="bg-white p-6 border border-border space-y-2">
                <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
                  Product Description ({quickForm.description.trim().split(/\s+/).filter(Boolean).length} words)
                </label>
                <textarea
                  name="description"
                  value={quickForm.description}
                  onChange={handleQuickChange}
                  className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs min-h-[160px]"
                />
              </div>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setQuickForm(null);
                  }}
                  className="px-6 py-3 border border-border text-xs font-bold uppercase tracking-widest text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingQuick}
                  className="px-8 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSavingQuick ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save SEO Updates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
