import { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import BlogDetailContent from './blog-detail-content'
import BlogStructuredData from '@/components/seo/blog-structured-data'
import Link from 'next/link'
import { getBlogBySlugOrId, getBlogs, getProducts } from '@/lib/catalog-data'
import { EDITORIAL_GUIDES, getProductsForGuide } from '@/lib/editorial-guides'
import { formatAbsoluteSeoTitle, SITE_URL } from '@/lib/site-config'
import { getBlogSlug, isObjectIdString, normalizeKeywordsInput } from '@/lib/utils'

export const revalidate = 3600

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  try {
    const blog = await getBlogBySlugOrId(slug)

    if (!blog) {
      return {
        title: { absolute: 'Article Not Found | Corona Marine Parts' },
        alternates: { canonical: `/blog/${slug}` },
        robots: { index: false, follow: true },
      }
    }

    const canonicalSlug = getBlogSlug(blog as any) || slug
    const rawTitle = (blog as any).metaTitle || `${(blog as any).title} | Marine Engineering Blog`
    const formattedTitle = formatAbsoluteSeoTitle(rawTitle, 60)
    const title = { absolute: formattedTitle }
    const description = (blog as any).metaDescription || (blog as any).excerpt
    const keywords = normalizeKeywordsInput([
      (blog as any).primaryKeyword || '',
      ...(Array.isArray((blog as any).keywords) ? (blog as any).keywords : []),
      (blog as any).title || '',
      'marine automation guide',
      'marine spare parts Alang',
      'Corona Marine Parts',
    ])

    return {
      title,
      description,
      keywords,
      alternates: {
        canonical: `/blog/${canonicalSlug}`,
      },
      openGraph: {
        title: formattedTitle,
        description,
        images: (blog as any).image ? [(blog as any).image] : undefined,
        type: 'article',
        publishedTime: (blog as any).date,
        url: `${SITE_URL}/blog/${canonicalSlug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: formattedTitle,
        description,
        images: (blog as any).image ? [(blog as any).image] : undefined,
      }
    }
  } catch (error) {
    return {
      title: { absolute: 'Marine Industry Insights | Corona Marine Parts' },
      alternates: { canonical: `/blog/${slug}` },
      robots: { index: false, follow: true },
    }
  }
}

export async function generateStaticParams() {
  try {
    const blogs = await getBlogs()
    return blogs
      .map((blog: any) => getBlogSlug(blog))
      .filter((s: string) => Boolean(s) && !isObjectIdString(s))
      .map((slug: string) => ({ slug }))
  } catch (error) {
    return []
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  let blog: any = null;

  try {
    blog = await getBlogBySlugOrId(decodedSlug);
  } catch {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6">
        <h2 className="text-3xl font-bold text-primary">Connection Lost</h2>
        <Link href="/blog" className="px-8 py-3 bg-accent text-white font-bold uppercase tracking-widest">Retry Connection</Link>
      </div>
    );
  }

  if (!blog) {
    if (isObjectIdString(decodedSlug)) {
      permanentRedirect('/blog');
    }
    notFound();
  }

  const canonicalSlug = getBlogSlug(blog as any) || decodedSlug;
  if (canonicalSlug && canonicalSlug !== decodedSlug && (isObjectIdString(decodedSlug) || decodedSlug === (blog as any)._id?.toString())) {
    permanentRedirect(`/blog/${canonicalSlug}`);
  }

  const allProducts = await getProducts().catch(() => []);
  const matchedProducts = getProductsForGuide(canonicalSlug, allProducts);
  const otherGuides = EDITORIAL_GUIDES.filter((g) => g.slug !== canonicalSlug)
    .slice(0, 4)
    .map((g) => ({ slug: g.slug, title: g.title, shortLabel: g.shortLabel }));

  return (
    <>
      <BlogStructuredData blog={blog as any} slug={canonicalSlug} />
      <BlogDetailContent
        blog={blog}
        matchedProducts={matchedProducts}
        otherGuides={otherGuides}
      />
    </>
  );
}
