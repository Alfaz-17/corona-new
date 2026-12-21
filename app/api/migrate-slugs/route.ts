import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/db';
import { Blog, Brand, Category, Product, slugifyText } from '@/lib/models';
import { brandToSlug } from '@/lib/utils';
import { getSession } from '@/lib/auth';

async function runSlugMigration() {
  await connectToDatabase();

  const products = await Product.find({});
  let productCount = 0;
  for (const product of products) {
    const needsFix =
      !product.slug ||
      product.slug.length < 5 ||
      /^[0-9a-fA-F]{24}$/.test(product.slug) ||
      product.slug.includes('alaram');
    if (needsFix && (product.slug || product.title)) {
      let baseSlug = product.slug?.includes('alaram')
        ? slugifyText(product.slug)
        : slugifyText(product.title || product.slug || '');
      if (!baseSlug) baseSlug = product._id.toString();
      const existing = await Product.findOne({ slug: baseSlug, _id: { $ne: product._id } }).lean();
      product.slug = existing ? `${baseSlug}-${product._id.toString().slice(-4)}` : baseSlug;
      await product.save();
      productCount++;
    }
  }

  const categories = await Category.find({});
  let categoryCount = 0;
  for (const cat of categories) {
    const needsFix =
      !cat.slug ||
      cat.slug.length < 2 ||
      /^[0-9a-fA-F]{24}$/.test(cat.slug) ||
      cat.slug.includes('alaram');
    if (needsFix && (cat.slug || cat.name)) {
      let baseSlug = cat.slug?.includes('alaram')
        ? slugifyText(cat.slug)
        : slugifyText(cat.name || cat.slug || '');
      if (!baseSlug) baseSlug = cat._id.toString();
      const existing = await Category.findOne({ slug: baseSlug, _id: { $ne: cat._id } }).lean();
      cat.slug = existing ? `${baseSlug}-${cat._id.toString().slice(-4)}` : baseSlug;
      await cat.save();
      categoryCount++;
    }
  }

  const blogs = await Blog.find({});
  let blogCount = 0;
  for (const blog of blogs) {
    const needsFix =
      !blog.slug ||
      blog.slug.length < 3 ||
      /^[0-9a-fA-F]{24}$/.test(blog.slug) ||
      blog.slug.includes('alaram');
    if (needsFix && (blog.slug || blog.title)) {
      let baseSlug = blog.slug?.includes('alaram')
        ? slugifyText(blog.slug)
        : slugifyText(blog.title || blog.slug || '');
      if (!baseSlug) baseSlug = blog._id.toString();
      const existing = await Blog.findOne({ slug: baseSlug, _id: { $ne: blog._id } }).lean();
      blog.slug = existing ? `${baseSlug}-${blog._id.toString().slice(-4)}` : baseSlug;
      await blog.save();
      blogCount++;
    }
  }

  const brands = await Brand.find({});
  let brandCount = 0;
  for (const brand of brands) {
    const cleanBrandSlug = brandToSlug(brand.name || '');
    if (cleanBrandSlug && brand.slug !== cleanBrandSlug) {
      brand.slug = cleanBrandSlug;
      await brand.save();
      brandCount++;
    }
  }

  revalidatePath('/');
  revalidatePath('/products');
  revalidatePath('/brands');
  revalidatePath('/blog');
  revalidatePath('/sitemap.xml');
  revalidatePath('/image-sitemap.xml');

  return {
    message: `Migrated ${productCount} products, ${categoryCount} categories, ${brandCount} brands, and ${blogCount} blogs.`,
    productCount,
    categoryCount,
    brandCount,
    blogCount,
  };
}

export async function POST() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const result = await runSlugMigration();
    return NextResponse.json(result);
  } catch (error) {
    console.error('Migration error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const result = await runSlugMigration();
    return NextResponse.json(result);
  } catch (error) {
    console.error('Migration error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
