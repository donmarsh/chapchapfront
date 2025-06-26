import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'; // Update as needed

export async function GET(req: NextRequest) {
  const search = req.nextUrl.search || '';
  const url = `${BACKEND_URL}/stores/services${search}`;

  try {
    const backendRes = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Forward auth header if needed:
        ...(req.headers.get('authorization') ? { 'authorization': req.headers.get('authorization')! } : {})
      },
      // Optionally, you can forward cookies or other headers if needed
    });
    const data = await backendRes.json();
    return NextResponse.json(data, { status: backendRes.status });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 });
  }
}
