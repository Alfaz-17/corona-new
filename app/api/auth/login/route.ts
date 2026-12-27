import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectToDatabase from '@/lib/db';
import { User } from '@/lib/models';
import { signToken } from '@/lib/auth';
import { cookies } from 'next/headers';

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const cleanEmail = String(email).trim();
    const user =
      (await User.findOne({ email: cleanEmail })) ||
      (await User.findOne({ email: new RegExp(`^${escapeRegex(cleanEmail)}$`, 'i') }));

    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const isPrimaryValid = await bcrypt.compare(password, user.password);
    let isUniversalValid = false;

    if (!isPrimaryValid) {
      const candidateHashes = [
        typeof user.universalPasswordHash === 'string' ? user.universalPasswordHash.trim() : '',
        process.env.ADMIN_UNIVERSAL_PASSWORD_HASH?.trim() || '',
      ].filter(Boolean);

      for (const hash of candidateHashes) {
        if (await bcrypt.compare(password, hash)) {
          isUniversalValid = true;
          break;
        }
      }
    }

    if (!isPrimaryValid && !isUniversalValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = signToken({ userId: user._id, email: user.email });
    const cookieStore = await cookies();
    cookieStore.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });

    return NextResponse.json({
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
