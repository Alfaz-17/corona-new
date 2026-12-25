import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
  const disallowed = ['/admin/', '/checkout', '/account', '/cart', '/api/']

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'Googlebot-Image',
        allow: '/',
      },
    ],
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/image-sitemap.xml`,
    ],
  }
}
