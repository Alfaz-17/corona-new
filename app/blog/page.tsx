import { Metadata } from 'next'
import BlogContent from './blog-content'
import { getBlogs } from '@/lib/catalog-data'
import { SITE_URL } from '@/lib/site-config'

export const revalidate = 3600

export const metadata: Metadata = {
  title: {
    absolute: 'Marine Engineering Blog & Guides | Corona Marine Parts',
  },
  description:
    'Practical guides on marine automation modules, testing, obsolete spares sourcing, and equipment maintenance from Corona Marine Parts.',
  keywords: [
    'marine automation blog',
    'marine I/O module testing guide',
    'obsolete ship spare parts guide',
    'Alang marine electronics guides',
    'ship machinery troubleshooting',
  ],
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Industry Insights & Marine Technical Guides | Corona Marine Parts',
    description:
      'Practical technical guides and updates on marine automation and ship machinery spares.',
    url: `${SITE_URL}/blog`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industry Insights & Marine Technical Guides | Corona Marine Parts',
    description:
      'Practical technical guides and updates on marine automation and ship machinery spares.',
  },
}

export default async function BlogPage() {
  const blogs = await getBlogs();
  return <BlogContent initialBlogs={blogs} />
}
