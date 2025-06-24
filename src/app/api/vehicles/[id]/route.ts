import { NextResponse } from 'next/server';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }

) {
    try {
        const { id } = await params;
        
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/vehicles/${id}`, {
            
        });

        if (!response.ok) {
            if (response.status === 404) {
                return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });
            }
            throw new Error('Failed to fetch vehicle details');
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching vehicle details:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to fetch vehicle details' },
            { status: 500 }
        );
    }
}



