"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, Calendar, User, Share2 } from 'lucide-react';
import { ProductCard } from '@/components/product-card';

export default function BlogDetailContent({
  blog,
  matchedProducts = [],
  otherGuides = [],
}: {
  blog: any;
  matchedProducts?: any[];
  otherGuides?: Array<{ slug: string; title: string; shortLabel: string }>;
}) {
  const [subEmail, setSubEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  return (
    <main className="min-h-screen pb-20">
      {/* Blog Hero */}
      <header className="relative h-[60vh] min-h-[500px] flex items-end pb-20 overflow-hidden bg-primary">
         <div className="absolute inset-0 z-0">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
         </div>
         
         <div className="container mx-auto px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl"
            >
               <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-[0.2em] mb-8 hover:gap-4 transition-all">
                  <ChevronLeft className="w-4 h-4" /> Back to Articles
               </Link>
               <h1 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight leading-tight mb-8">
                  {blog.title}
               </h1>
               <div className="flex flex-wrap items-center gap-8 text-white/60 text-xs font-bold uppercase tracking-widest border-t border-white/10 pt-8">
                  <div className="flex items-center gap-2">
                     <Calendar className="w-4 h-4 text-accent" />
                     {new Date(blog.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2">
                     <User className="w-4 h-4 text-accent" />
                     Corona Marine Technical Team
                  </div>
                  <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                     <Share2 className="w-4 h-4 text-accent" />
                     Share Article
                  </div>
               </div>
            </motion.div>
         </div>
      </header>

      {/* Article Content */}
      <article className="container mx-auto px-6 lg:px-8 mt-12">
         <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
               <div className="prose prose-lg max-w-none prose-headings:text-primary prose-p:text-muted-foreground prose-strong:text-primary prose-p:leading-relaxed prose-headings:uppercase prose-headings:tracking-tighter">
                  <div className="bg-muted p-10 italic border-l-8 border-accent mb-12 text-xl font-medium text-primary">
                     {blog.excerpt}
                  </div>
                  
                  <div dangerouslySetInnerHTML={{ __html: blog.content || `<p>${blog.excerpt}</p><p>Stay tuned for the full technical analysis and industry breakdown from our engineering division. We are continuously monitoring the latest trends in marine automation and vessel logistics.</p>` }} />
               </div>
               
               <div className="mt-16 p-6 bg-muted/20 border border-border">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Related Resources</h3>
                  <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider">
                    {(Array.isArray(blog.relatedLinks) && blog.relatedLinks.length > 0
                      ? blog.relatedLinks
                      : [
                          { label: 'Marine Spare Parts Inventory', href: '/products' },
                          { label: 'Marine Automation Modules', href: '/products/marine-automation' },
                          { label: 'Browse by Brand', href: '/brands' },
                          { label: 'Request a Part Quote', href: '/contact' },
                        ]
                    ).map((item: { label: string; href: string }) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="text-accent hover:text-primary underline underline-offset-4"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
               </div>

               {matchedProducts.length > 0 && (
                 <section className="mt-16 pt-12 border-t border-border">
                    <div className="mb-8">
                      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent block mb-2">
                        Verified In-Stock Spares
                      </span>
                      <h2 className="text-2xl font-bold text-primary uppercase tracking-wider">
                        Marine Spare Parts Covered in This Guide ({matchedProducts.length})
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                      {matchedProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                      ))}
                    </div>
                 </section>
               )}

               {otherGuides.length > 0 && (
                 <div className="mt-12 p-6 bg-muted/10 border border-border">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">
                      More Marine Engineering Guides
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {otherGuides.map((g) => (
                        <Link
                          key={g.slug}
                          href={`/blog/${g.slug}`}
                          className="p-3 bg-white border border-border hover:border-accent text-xs font-semibold text-primary hover:text-accent transition-colors"
                        >
                          {g.title} &rarr;
                        </Link>
                      ))}
                    </div>
                 </div>
               )}

               <div className="mt-12 pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-accent text-white flex items-center justify-center font-bold">CM</div>
                     <div>
                        <h4 className="font-bold text-primary uppercase text-sm">Corona Marine Parts</h4>
                        <p className="text-xs text-muted-foreground">Marine Automation &amp; Spares Sourcing · Bhavnagar, India</p>
                     </div>
                  </div>
                  <Link href="/contact" className="px-8 py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors shadow-xl">
                     Request Part Availability
                  </Link>
               </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-12">
               <div className="p-10 bg-muted/30 border border-border">
                  <h3 className="text-lg font-bold text-primary uppercase tracking-widest mb-6 pb-2 border-b-2 border-accent inline-block">Stock Alerts</h3>
                  <p className="text-sm text-muted-foreground italic mb-8">Subscribe for new marine automation stock updates and technical guides.</p>
                  {subscribed ? (
                    <p className="text-xs font-bold text-green-700 uppercase tracking-widest">Subscribed successfully.</p>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (subEmail) {
                          setSubscribed(true);
                          setSubEmail('');
                        }
                      }}
                      className="space-y-4"
                    >
                       <input
                         type="email"
                         required
                         value={subEmail}
                         onChange={(e) => setSubEmail(e.target.value)}
                         placeholder="Email Address"
                         className="w-full px-6 py-4 bg-white border border-border outline-none focus:border-accent text-xs"
                       />
                       <button type="submit" className="w-full py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-accent transition-colors">Subscribe</button>
                    </form>
                  )}
               </div>
            </aside>
         </div>
      </article>
    </main>
  );
}
