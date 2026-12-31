import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/db';
import { Blog, slugifyText } from '@/lib/models';
import { getBlogSlug, isObjectIdString, normalizeKeywordsInput } from '@/lib/utils';
import { getSession } from '@/lib/auth';
import { isValidObjectId } from 'mongoose';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectToDatabase();

    let blog;
    if (isValidObjectId(id)) {
      blog = await Blog.findById(id);
    } else {
      blog = await Blog.findOne({ slug: id });
      if (!blog) {
        const normalizedTarget = slugifyText(decodeURIComponent(id));
        const allBlogs = await Blog.find({}).lean();
        blog = allBlogs.find(
          (b: any) =>
            getBlogSlug(b) === normalizedTarget ||
            slugifyText(b.title || '') === normalizedTarget
        );
      }
    }

    if (!blog) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    return NextResponse.json(blog);
  } catch (error) {
    console.error('Blog GET error:', error);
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
      ? await Blog.findById(id).lean()
      : await Blog.findOne({ slug: id }).lean();

    if (!existing) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    if ((existing as any).slug && !isObjectIdString((existing as any).slug)) {
      // Preserve existing live blog URL slug to prevent 404 errors without a 301 redirect
      body.slug = (existing as any).slug;
    } else if (typeof body.slug === 'string' && body.slug.trim() && !isObjectIdString(body.slug)) {
      body.slug = slugifyText(body.slug);
    } else {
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

    let updatedBlog;
    if (isValidObjectId(id)) {
      updatedBlog = await Blog.findByIdAndUpdate(id, body, { new: true });
    } else {
      updatedBlog = await Blog.findOneAndUpdate({ slug: id }, body, { new: true });
    }

    if (!updatedBlog) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    revalidatePath('/blog');
    revalidatePath('/sitemap.xml');
    revalidatePath(`/blog/${getBlogSlug(updatedBlog)}`);

    return NextResponse.json(updatedBlog);
  } catch (error) {
    console.error('Blog PUT error:', error);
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

    let deletedBlog;
    if (isValidObjectId(id)) {
      deletedBlog = await Blog.findByIdAndDelete(id);
    } else {
      deletedBlog = await Blog.findOneAndDelete({ slug: id });
    }

    if (!deletedBlog) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    revalidatePath('/blog');
    revalidatePath('/sitemap.xml');
    revalidatePath(`/blog/${getBlogSlug(deletedBlog)}`);

    return NextResponse.json({ message: 'Blog post deleted successfully' });
  } catch (error) {
    console.error('Blog DELETE error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
