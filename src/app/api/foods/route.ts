import { NextRequest, NextResponse } from 'next/server';

// Proxy handler for GET /api/foods?store_id=123
export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const store_id = searchParams.get('store_id');
    if (!store_id) {
        return NextResponse.json({ error: 'Missing store_id parameter' }, { status: 400 });
    }
    // Forward the request to the Fastify backend
    const apiUrl = `${process.env.BACKEND_API_URL || 'http://localhost:3001'}/food-items?store_id=${encodeURIComponent(store_id)}`;
    const backendRes = await fetch(apiUrl, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            ...(req.headers.get('authorization') ? { 'authorization': req.headers.get('authorization')! } : {})
        }
    });
    const data = await backendRes.json();
    return NextResponse.json(data, { status: backendRes.status });
}
