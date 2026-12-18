import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/db';
import { Category, slugifyText } from '@/lib/models';
import { getCategorySlug, isObjectIdString, normalizeKeywordsInput } from '@/lib/utils';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    await connectToDatabase();
    const categories = await Category.find({}).sort({ name: 1 }).lean();
    return NextResponse.json(categories, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('Categories GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();
    const body = await req.json();
    if (body.slug && !isObjectIdString(body.slug)) {
      body.slug = slugifyText(body.slug);
    } else if (body.name) {
      body.slug = slugifyText(body.name);
    }
    if (body.keywords !== undefined) {
      body.keywords = normalizeKeywordsInput(body.keywords);
    }
    const category = await Category.create(body);

    revalidatePath('/');
    revalidatePath('/products');
    revalidatePath('/sitemap.xml');
    revalidatePath(`/products/${getCategorySlug(category)}`);

    return NextResponse.json(category);
  } catch (error) {
    console.error('Categories POST error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
