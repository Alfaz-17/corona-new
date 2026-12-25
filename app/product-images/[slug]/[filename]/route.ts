import { NextResponse } from 'next/server';
import { getProductBySlugOrId } from '@/lib/catalog-data';
import {
  getProductImageFilename,
  getProductRawImages,
  SITE_URL,
  toAbsoluteImageUrl,
} from '@/lib/site-config';
import { getProductSlug } from '@/lib/utils';

export const revalidate = 86400;

function resolveImageIndex(product: any, rawImages: string[], filename: string): number {
  const target = filename.toLowerCase();
  for (let i = 0; i < rawImages.length; i++) {
    if (getProductImageFilename(product, i).toLowerCase() === target) {
      return i;
    }
  }
  if (/-front(-view)?\.(jpg|jpeg|webp|png)$/i.test(target) && rawImages[0]) return 0;
  if (/-(label|nameplate-part-number)\.(jpg|jpeg|webp|png)$/i.test(target) && rawImages[1]) return 1;
  if (/-(terminals|rear-terminals)\.(jpg|jpeg|webp|png)$/i.test(target) && rawImages[2]) return 2;
  if (/-side\.(jpg|jpeg|webp|png)$/i.test(target) && rawImages[3]) return 3;
  const detailMatch = target.match(/-(?:detail-view|view)-(\d+)\.(jpg|jpeg|webp|png)$/i);
  if (detailMatch) {
    const idx = Number(detailMatch[1]) - 1;
    if (idx >= 0 && idx < rawImages.length) return idx;
  }
  return -1;
}

function optimizeCloudinaryUrl(src: string): string {
  if (
    src.includes('res.cloudinary.com/') &&
    src.includes('/image/upload/') &&
    !/\/image\/upload\/[^/]*f_/.test(src)
  ) {
    return src.replace('/image/upload/', '/image/upload/f_jpg,q_85,w_1200,c_limit/');
  }
  return src;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string; filename: string }> }
) {
  try {
    const { slug, filename } = await context.params;
    const product = await getProductBySlugOrId(decodeURIComponent(slug));
    if (!product) {
      return new NextResponse('Product not found', { status: 404 });
    }

    const rawImages = getProductRawImages(product);
    if (rawImages.length === 0) {
      return new NextResponse('Image not found', { status: 404 });
    }

    const idx = resolveImageIndex(product, rawImages, decodeURIComponent(filename));
    if (idx < 0 || !rawImages[idx]) {
      return new NextResponse('Image not found', { status: 404 });
    }

    const rawUrl = toAbsoluteImageUrl(rawImages[idx], SITE_URL);
    const optimizedUrl = optimizeCloudinaryUrl(rawUrl);

    let upstream = await fetch(optimizedUrl, { next: { revalidate: 86400 } });
    if (!upstream.ok && optimizedUrl !== rawUrl) {
      upstream = await fetch(rawUrl, { next: { revalidate: 86400 } });
    }

    if (!upstream.ok) {
      return NextResponse.redirect(rawUrl, 307);
    }

    const bytes = await upstream.arrayBuffer();
    const contentType = upstream.headers.get('content-type') || 'image/jpeg';
    const canonicalSlug = getProductSlug(product) || decodeURIComponent(slug);

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
        'X-Content-Type-Options': 'nosniff',
        'Link': `<${SITE_URL}/product/${canonicalSlug}>; rel="canonical"`,
      },
    });
  } catch (error) {
    console.error('Product SEO image delivery error:', error);
    return new NextResponse('Image delivery error', { status: 500 });
  }
}
