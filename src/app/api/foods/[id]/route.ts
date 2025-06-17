import { NextRequest, NextResponse } from 'next/server';

// Proxy handler for GET /api/foods/[id]
export async function GET(req: NextRequest,
        { params }: { params: Promise<{ id: string }> }

    ) {
    const { id } = await  params;
    if (!id) {
        return NextResponse.json({ error: 'Missing food item id' }, { status: 400 });
    }
    const apiUrl = `${process.env.BACKEND_API_URL || 'http://localhost:3001'}/food-items/${encodeURIComponent(id)}`;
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
