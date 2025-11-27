import { NextResponse } from 'next/server';
import { dummySleepLogs } from '@/lib/dummyData';

export async function GET() {
  try {
    return NextResponse.json({ logs: dummySleepLogs });
  } catch (error) {
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const newLog = {
      id: `log_${Date.now()}`,
      userId: 'user_1',
      ...data,
    };
    return NextResponse.json({ log: newLog });
  } catch (error) {
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}

