import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Forward the body to the backend Fastify /ratings endpoint
    const apiRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ratings/product`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(req.headers.get('authorization') ? { 'authorization': req.headers.get('authorization')! } : {})
      },
      body: JSON.stringify(body),
    });
    const data = await apiRes.json();
    return NextResponse.json(data, { status: apiRes.status });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to submit rating' }, { status: 500 });
  }
}
