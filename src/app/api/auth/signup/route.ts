import { NextResponse } from 'next/server';
import { dummyUser } from '@/lib/dummyData';

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    // Mock signup
    if (email && password && name) {
      return NextResponse.json({
        success: true,
        user: { ...dummyUser, email, name },
        token: 'mock-jwt-token',
      });
    }

    return NextResponse.json(
      { success: false, error: 'Missing required fields' },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Server error' },
      { status: 500 }
    );
  }
}

