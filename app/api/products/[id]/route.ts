import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import { Product, slugifyText } from '@/lib/models';
import { getSession } from '@/lib/auth';
import { submitUrlsToIndexNow } from '@/lib/indexnow';
import { SITE_URL } from '@/lib/site-config';
import { getProductSlug, isObjectIdString, normalizeKeywordsInput } from '@/lib/utils';
import { revalidatePath } from 'next/cache';
import { isValidObjectId } from 'mongoose';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectToDatabase();

    let product;
    if (isValidObjectId(id)) {
      product = await Product.findById(id).populate('category brand');
    } else {
      product = await Product.findOne({ slug: id }).populate('category brand');
      if (!product) {
        const normalizedTarget = slugifyText(decodeURIComponent(id));
        const allProducts = await Product.find({}).populate('category brand').lean();
        product = allProducts.find(
          (p: any) =>
            getProductSlug(p) === normalizedTarget ||
            slugifyText(p.title || '') === normalizedTarget
        );
      }
    }

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if ((product as any).published === false) {
      const session = await getSession();
      if (!session) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('Product GET error:', error);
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

    let deletedProduct;
    if (isValidObjectId(id)) {
      deletedProduct = await Product.findByIdAndDelete(id);
    } else {
      deletedProduct = await Product.findOneAndDelete({ slug: id });
    }

    if (!deletedProduct) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    revalidatePath('/');
    revalidatePath('/products');
    revalidatePath('/stock-list');
    revalidatePath('/sitemap.xml');
    revalidatePath('/image-sitemap.xml');
    revalidatePath(`/product/${getProductSlug(deletedProduct)}`);

    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Product DELETE error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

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

    const existing = isValidObjectId(id)
      ? await Product.findById(id).lean()
      : await Product.findOne({ slug: id }).lean();

    if (!existing) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (typeof body.slug === 'string' && body.slug.trim() && !isObjectIdString(body.slug)) {
      body.slug = slugifyText(body.slug);
    } else if (!(existing as any).slug || isObjectIdString((existing as any).slug)) {
      const candidateTitle = body.title || (existing as any).title || '';
      if (candidateTitle) {
        body.slug = slugifyText(candidateTitle);
      } else {
        delete body.slug;
      }
    } else if (body.slug === '') {
      const candidateTitle = body.title || (existing as any).title || '';
      if (candidateTitle) {
        body.slug = slugifyText(candidateTitle);
      } else {
        delete body.slug;
      }
    }

    if (body.keywords !== undefined) {
      body.keywords = normalizeKeywordsInput(body.keywords);
    }
    if (body.alternatePartNumbers !== undefined) {
      body.alternatePartNumbers = normalizeKeywordsInput(body.alternatePartNumbers);
    }

    let updatedProduct;
    if (isValidObjectId(id)) {
      updatedProduct = await Product.findByIdAndUpdate(id, body, { new: true });
    } else {
      updatedProduct = await Product.findOneAndUpdate({ slug: id }, body, { new: true });
    }

    if (!updatedProduct) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const updatedSlug = getProductSlug(updatedProduct);
    revalidatePath('/');
    revalidatePath('/products');
    revalidatePath('/stock-list');
    revalidatePath('/brands');
    revalidatePath('/brand/kongsberg');
    revalidatePath('/kongsberg-rio-420-modules');
    revalidatePath('/kongsberg-rio200-modules');
    revalidatePath('/kongsberg-rcu-controllers');
    revalidatePath('/sitemap.xml');
    revalidatePath('/image-sitemap.xml');
    revalidatePath(`/product/${updatedSlug}`);

    if ((updatedProduct as any).published !== false && updatedSlug && !isObjectIdString(updatedSlug)) {
      void submitUrlsToIndexNow([
        `${SITE_URL}/product/${updatedSlug}`,
        `${SITE_URL}/products`,
        `${SITE_URL}/stock-list`,
      ]);
    }

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error('Product PUT error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
