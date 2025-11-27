import { NextResponse } from 'next/server';
import { dummyUser } from '@/lib/dummyData';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Mock authentication
    if (email && password) {
      return NextResponse.json({
        success: true,
        user: dummyUser,
        token: 'mock-jwt-token',
      });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid credentials' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Server error' },
      { status: 500 }
    );
  }
}

