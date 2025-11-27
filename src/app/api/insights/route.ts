import { NextResponse } from 'next/server';
import { dummySleepInsights } from '@/lib/dummyData';

export async function GET() {
  try {
    return NextResponse.json({ insights: dummySleepInsights });
  } catch (error) {
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}

