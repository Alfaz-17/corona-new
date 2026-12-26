
import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import { Product } from '@/lib/models';
import { isValidObjectId } from 'mongoose';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { userName, rating, comment } = await req.json();

    if (!userName || typeof userName !== 'string' || !comment || typeof comment !== 'string') {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const numericRating = Number(rating);
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
    }

    await connectToDatabase();
    
    let product;
    if (isValidObjectId(id)) {
      product = await Product.findOne({ _id: id, published: { $ne: false } });
    } else {
      product = await Product.findOne({ slug: id, published: { $ne: false } });
    }
    
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Add unverified review for admin moderation
    product.reviews.push({
      userName: userName.trim().slice(0, 80),
      rating: Math.round(numericRating),
      comment: comment.trim().slice(0, 1000),
      date: new Date(),
      isVerified: false,
    });

    await product.save();

    return NextResponse.json({ message: 'Review submitted for moderation' }, { status: 201 });
  } catch (error) {
    console.error('Review POST error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
