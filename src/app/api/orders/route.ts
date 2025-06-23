import { NextRequest, NextResponse } from "next/server";

// Proxy POST /api/orders to backend API
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1];
    const body = await req.json();
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    console.log("Creating order with body:", body);
    const response = await fetch(`${baseUrl}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    console.log(data);
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create order" }, { status: 500 });
  }
}
