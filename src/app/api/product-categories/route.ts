
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // Adjust the backend URL as needed
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/';
    const res = await fetch(`${API_URL}/product-categories`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!res.ok) {
      return new Response(JSON.stringify({ error: 'Failed to fetch categories' }), { status: res.status });
    }
    const data = await res.json();
    return new Response(JSON.stringify(data), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}
