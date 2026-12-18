"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Search, Star, ExternalLink } from 'lucide-react';
import api from '@/lib/api';
import useSWR from 'swr';
import { evaluateProductSeo } from '@/lib/seo-score';
import { getProductSlug } from '@/lib/utils';

const fetcher = (url: string) => api.get(url).then(res => res.data);

export default function AdminProductListPage() {
  const { data: products = [], error: prodError, mutate: mutateProducts } = useSWR("/products", fetcher);
  const { data: categories = [] } = useSWR("/categories", fetcher);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [onlyNeedsSeo, setOnlyNeedsSeo] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const isLoading = !prodError && !products.length && products.length === 0;

  const filteredProducts = products.filter((product: any) => {
    const matchesSearch =
      product.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brandName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.primaryKeyword?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.brand?.name && product.brand.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = !selectedCategory || product.category?._id === selectedCategory;
    const seoReport = evaluateProductSeo(product);
    const matchesSeoFilter = !onlyNeedsSeo || seoReport.percentage < 85;
    return matchesSearch && matchesCategory && matchesSeoFilter;
  });

  const handleToggleFeatured = async (product: any) => {
    try {
      const updatedProduct = { ...product, featured: !product.featured };
      await api.put(`/products/${product._id}`, { featured: updatedProduct.featured });
      mutateProducts();
      setMessage({ type: 'success', text: `Product ${updatedProduct.featured ? 'marked as featured' : 'removed from featured'}.` });
    } catch (error) {
      console.error("Error toggling featured", error);
      setMessage({ type: 'error', text: 'Could not update. Please try again.' });
    }
  };

  const handleDelete = async (productId: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await api.delete(`/products/${productId}`);
      mutateProducts();
      setMessage({ type: 'success', text: 'Product deleted.' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Could not delete. Please try again.' });
    }
  };

  if (isLoading) return <div className="text-xs font-bold uppercase tracking-widest animate-pulse">Loading Products...</div>;

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between border-b border-border pb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary uppercase tracking-tighter">All Products</h1>
          <p className="text-xs font-bold text-accent uppercase tracking-[0.3em] mt-2">Manage Your Products & SEO Readiness</p>
        </div>
        <Link 
          href="/admin/products/new" 
          className="px-8 py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-all shadow-xl flex items-center gap-3"
        >
          <Plus className="w-4 h-4" /> Add New Product
        </Link>
      </div>

      {message.text && (
        <div className={`p-4 text-xs font-bold uppercase tracking-widest border-l-4 ${message.type === 'success' ? 'bg-green-50 text-green-700 border-green-500' : 'bg-red-50 text-red-700 border-red-500'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-8 border border-border items-end">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">Search</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name, brand, or keyword..."
                className="w-full pl-10 pr-4 py-4 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">Category</label>
            <select
              className="w-full px-4 py-4 bg-muted/20 border border-border focus:border-accent outline-none text-xs uppercase font-bold tracking-widest"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((cat: any) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setOnlyNeedsSeo(!onlyNeedsSeo)}
            className={`py-4 px-6 border text-[10px] font-bold uppercase tracking-widest transition-colors ${
              onlyNeedsSeo
                ? 'bg-amber-500 text-white border-amber-500'
                : 'bg-muted/20 text-primary border-border hover:border-accent'
            }`}
          >
            {onlyNeedsSeo ? 'Showing Needs SEO (<85%)' : 'Filter: Needs SEO Optimization'}
          </button>
      </div>

      <div className="bg-white border border-border overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest">
                <th className="py-5 px-6">Product</th>
                <th className="py-5 px-6">Category</th>
                <th className="py-5 px-6">SEO Health</th>
                <th className="py-5 px-6 text-center">Featured</th>
                <th className="py-5 px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredProducts.map((product: any) => {
                const seoReport = evaluateProductSeo(product);
                return (
                  <tr key={product._id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-6 px-6">
                      <div className="flex items-center gap-6">
                         <div className="w-16 h-16 bg-muted relative border border-border shrink-0">
                            <img src={product.image} alt={product.imageAlt || product.title} className="w-full h-full object-cover" />
                         </div>
                         <div>
                            <h4 className="font-bold text-primary uppercase tracking-tight text-sm mb-1">{product.title}</h4>
                            <p className="text-[10px] text-muted-foreground line-clamp-1 italic">
                              {product.primaryKeyword ? `KW: ${product.primaryKeyword}` : product.description}
                            </p>
                         </div>
                      </div>
                    </td>
                    <td className="py-6 px-6">
                      <span className="px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[9px] font-extrabold uppercase tracking-widest">
                        {product.category?.name || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="py-6 px-6">
                      <div className="space-y-1">
                        <span
                          className={`inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest border ${
                            seoReport.percentage >= 85
                              ? 'bg-green-50 text-green-700 border-green-300'
                              : seoReport.percentage >= 50
                                ? 'bg-amber-50 text-amber-700 border-amber-300'
                                : 'bg-red-50 text-red-700 border-red-300'
                          }`}
                        >
                          {seoReport.score}/{seoReport.maxScore} · {seoReport.percentage}%
                        </span>
                        {seoReport.missingLabels.length > 0 && (
                          <p className="text-[10px] text-muted-foreground line-clamp-1">
                            Missing: {seoReport.missingLabels.slice(0, 2).join(', ')}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-6 px-6 text-center">
                      <button
                        onClick={() => handleToggleFeatured(product)}
                        className={`p-2 transition-all duration-300 ${product.featured ? 'text-accent scale-125' : 'text-muted-foreground/30 hover:text-accent/50'}`}
                        title={product.featured ? "Featured Product" : "Mark as Featured"}
                      >
                        <Star className={`w-5 h-5 ${product.featured ? 'fill-accent' : ''}`} />
                      </button>
                    </td>
                    <td className="py-6 px-6">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/product/${getProductSlug(product)}`}
                          target="_blank"
                          className="p-2 text-muted-foreground hover:text-primary transition-colors"
                          title="View Live Product Page"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <Link href={`/admin/products/${product._id}`} className="p-2 text-primary hover:text-accent transition-colors" title="Edit Product & SEO">
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 text-red-500 hover:text-red-700 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
