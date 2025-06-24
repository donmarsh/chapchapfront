import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    try {
        
        const { searchParams } = new URL(request.url);
        const queryString = searchParams.toString();
        const url = `${process.env.NEXT_PUBLIC_API_URL}/vehicles${queryString ? `?${queryString}` : ""}`;

        const response = await fetch(url, {
            headers: {
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch vehicles');
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to fetch vehicles' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const token = request.headers.get('Authorization')?.split(' ')[1];
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const formData = await request.formData();
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/vehicles`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to create vehicle');
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error creating vehicle:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to create vehicle' },
            { status: 500 }
        );
    }
}
