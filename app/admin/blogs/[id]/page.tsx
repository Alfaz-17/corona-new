"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Upload, X, ChevronLeft, FileText, Lock } from 'lucide-react';
import { uploadToCloudinary } from '@/lib/utils/cloudinary';
import api from '@/lib/api';
import { isObjectIdString, normalizeKeywordsInput, slugifyText } from '@/lib/utils';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { MarineLoader } from '@/components/common/marine-loader';

export default function AdminBlogEditPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    metaTitle: '',
    metaDescription: '',
    primaryKeyword: '',
    keywordsText: '',
    excerpt: '',
    content: ''
  });
  const [existingImage, setExistingImage] = useState('');
  const [initialSlug, setInitialSlug] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await api.get(`/blogs/${id}`);
        setFormData({
          title: data.title || '',
          slug: data.slug || '',
          metaTitle: data.metaTitle || '',
          metaDescription: data.metaDescription || '',
          primaryKeyword: data.primaryKeyword || '',
          keywordsText: Array.isArray(data.keywords) ? data.keywords.join(', ') : '',
          excerpt: data.excerpt || '',
          content: data.content || ''
        });
        setInitialSlug(data.slug || '');
        setExistingImage(data.image || '');
      } catch (error) {
        console.error('Error fetching blog data:', error);
        setMessage({ type: 'error', text: 'Could not load blog post.' });
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchBlog();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setExistingImage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage({ type: "", text: "" });

    try {
      let imageUrl = existingImage;
      if (imageFile) {
        setIsUploading(true);
        imageUrl = await uploadToCloudinary(imageFile, "blogs");
        setIsUploading(false);
      }

      const hasLockedSlug = Boolean(initialSlug && !isObjectIdString(initialSlug));
      await api.put(`/blogs/${id}`, {
        title: formData.title,
        slug: hasLockedSlug
          ? initialSlug
          : formData.slug.trim()
            ? slugifyText(formData.slug)
            : slugifyText(formData.title),
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
        primaryKeyword: formData.primaryKeyword,
        keywords: normalizeKeywordsInput(formData.keywordsText),
        excerpt: formData.excerpt,
        content: formData.content,
        image: imageUrl
      });

      setMessage({ type: "success", text: "Blog post updated successfully." });
      setTimeout(() => router.push('/admin/blogs'), 2000);
    } catch (error: any) {
      console.error("Error updating blog:", error);
      setMessage({ type: "error", text: "Could not update. Please try again." });
    } finally {
      setIsSaving(false);
      setIsUploading(false);
    }
  };

  if (isLoading) return <MarineLoader />;

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div className="flex items-center justify-between border-b border-border pb-8">
         <Link href="/admin/blogs" className="inline-flex items-center gap-2 text-[10px] font-bold text-muted-foreground hover:text-accent uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4" /> Back to Blog Posts
         </Link>
         <h1 className="text-3xl font-bold text-primary uppercase tracking-tighter">Edit Blog Post</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8 bg-white p-10 border border-border">
               <div className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-primary uppercase tracking-widest">Article Title *</label>
                     <input
                        name="title"
                        className="w-full px-4 py-4 bg-muted/20 border border-border focus:border-accent outline-none text-sm font-bold"
                        value={formData.title}
                        onChange={handleChange}
                        required
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-primary uppercase tracking-widest">Short Summary *</label>
                     <textarea
                        name="excerpt"
                        className="w-full px-4 py-4 bg-muted/20 border border-border focus:border-accent outline-none text-xs h-24 italic"
                        value={formData.excerpt}
                        onChange={handleChange}
                        required
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-primary uppercase tracking-widest">Full Content *</label>
                     <textarea
                        name="content"
                        className="w-full px-4 py-4 bg-muted/20 border border-border focus:border-accent outline-none text-xs h-64"
                        value={formData.content}
                        onChange={handleChange}
                        required
                     />
                  </div>
                  <div className="pt-4 border-t border-border space-y-4">
                    <h3 className="text-xs font-bold text-primary uppercase tracking-widest">SEO, Slug &amp; Meta Tags</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <label className="text-[10px] font-bold text-primary uppercase tracking-widest">URL Slug</label>
                          {initialSlug && !isObjectIdString(initialSlug) && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                              <Lock className="w-3 h-3" /> Locked (prevents 404)
                            </span>
                          )}
                        </div>
                        <input
                          name="slug"
                          placeholder="auto-generated-from-title"
                          readOnly={Boolean(initialSlug && !isObjectIdString(initialSlug))}
                          disabled={Boolean(initialSlug && !isObjectIdString(initialSlug))}
                          className={`w-full px-4 py-3 border border-border outline-none text-xs font-mono ${
                            initialSlug && !isObjectIdString(initialSlug)
                              ? 'bg-muted/40 text-muted-foreground cursor-not-allowed'
                              : 'bg-muted/20 focus:border-accent'
                          }`}
                          value={formData.slug}
                          onChange={initialSlug && !isObjectIdString(initialSlug) ? undefined : handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-primary uppercase tracking-widest">
                          SEO Title ({formData.metaTitle.length}/60 chars)
                        </label>
                        <input
                          name="metaTitle"
                          placeholder="Custom title for Google"
                          className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
                          value={formData.metaTitle}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-primary uppercase tracking-widest">Primary Keyword</label>
                        <input
                          name="primaryKeyword"
                          placeholder="e.g. marine I/O module testing"
                          className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
                          value={formData.primaryKeyword}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-primary uppercase tracking-widest">Keywords (comma-separated)</label>
                        <input
                          name="keywordsText"
                          placeholder="Kongsberg I/O module, marine electronics Alang"
                          className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
                          value={formData.keywordsText}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-primary uppercase tracking-widest">
                        Meta Description ({formData.metaDescription.length}/160 chars)
                      </label>
                      <textarea
                        name="metaDescription"
                        placeholder="140-160 character summary for search results"
                        className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs h-20"
                        value={formData.metaDescription}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
               </div>
            </div>

            <div className="space-y-8">
               <div className="bg-white p-10 border border-border">
                  <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest border-b border-border pb-4 mb-6 text-center">Cover Image</h3>
                  {(imagePreview || existingImage) ? (
                     <div className="relative aspect-video bg-muted border border-border overflow-hidden">
                        <img src={imagePreview || existingImage} alt="Preview" className="w-full h-full object-cover" />
                        <button type="button" onClick={() => { setImageFile(null); setImagePreview(''); setExistingImage(''); }} className="absolute top-2 right-2 bg-red-600 text-white p-2">
                           <X className="w-4 h-4" />
                        </button>
                     </div>
                  ) : (
                     <label className="block w-full border-2 border-dashed border-border py-12 text-center hover:border-accent transition-colors cursor-pointer bg-muted/10">
                        <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-4" />
                        <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Upload New Image</span>
                        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                     </label>
                  )}
               </div>

               <button
                  type="submit"
                  disabled={isSaving || isUploading}
                  className="w-full py-5 bg-primary text-white font-bold uppercase tracking-[0.3em] text-xs hover:bg-accent transition-all shadow-2xl flex items-center justify-center gap-4"
               >
                  {isSaving || isUploading ? (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" /> Save Changes
                    </>
                  )}
               </button>
            </div>
         </div>
      </form>
    </div>
  );
}
