import { NextResponse } from 'next/server';
import { dummyUser } from '@/lib/dummyData';

export async function GET() {
  try {
    return NextResponse.json({ user: dummyUser });
  } catch (error) {
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const updatedUser = { ...dummyUser, ...data };
    return NextResponse.json({ user: updatedUser });
  } catch (error) {
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}

