import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/auth';
import { runCatalogSeoPack } from '@/lib/seo-pack-runner';

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const mode: 'preview' | 'apply' = body?.mode === 'apply' ? 'apply' : 'preview';
    const overwriteDescriptions = Boolean(body?.overwriteDescriptions);
    const fixAlaramSlugs = body?.fixAlaramSlugs !== false;

    const result = await runCatalogSeoPack({
      mode,
      overwriteDescriptions,
      fixAlaramSlugs,
    });

    if (mode === 'apply') {
      revalidatePath('/');
      revalidatePath('/products');
      revalidatePath('/brands');
      revalidatePath('/sitemap.xml');
      revalidatePath('/image-sitemap.xml');
      for (const path of result.revalidatedPaths) {
        revalidatePath(path);
      }
    }

    const { revalidatedPaths: _paths, ...payload } = result;
    return NextResponse.json(payload);
  } catch (error: any) {
    console.error('Apply SEO Catalog Pack Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to run SEO catalog pack' },
      { status: 500 }
    );
  }
}
