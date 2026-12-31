import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/db';
import { Category, slugifyText } from '@/lib/models';
import { getCategorySlug, isObjectIdString, normalizeKeywordsInput } from '@/lib/utils';
import { getSession } from '@/lib/auth';

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    await connectToDatabase();
    const body = await req.json();
    const existing = await Category.findById(id).lean();
    if (!existing) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    if ((existing as any).slug && !isObjectIdString((existing as any).slug)) {
      // Preserve existing category URL slug to prevent 404 errors without a 301 redirect
      body.slug = (existing as any).slug;
    } else if (typeof body.slug === 'string' && body.slug.trim() && !isObjectIdString(body.slug)) {
      body.slug = slugifyText(body.slug);
    } else {
      const candidateName = body.name || (existing as any).name || '';
      if (candidateName) {
        body.slug = slugifyText(candidateName);
      } else {
        delete body.slug;
      }
    }
    if (body.keywords !== undefined) {
      body.keywords = normalizeKeywordsInput(body.keywords);
    }

    const updatedCategory = await Category.findByIdAndUpdate(id, body, { new: true });
    if (!updatedCategory) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    revalidatePath('/');
    revalidatePath('/products');
    revalidatePath('/sitemap.xml');
    revalidatePath(`/products/${getCategorySlug(updatedCategory)}`);

    return NextResponse.json(updatedCategory);
  } catch (error) {
    console.error('Category PUT error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    await connectToDatabase();
    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    revalidatePath('/');
    revalidatePath('/products');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Category DELETE error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
