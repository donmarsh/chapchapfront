import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
export async function GET() {
  try {
    const res = await fetch(`${API_URL}/property-types`, {
    });
    if (!res.ok) {
      throw new Error("Failed to fetch Property Types");
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch Property Types" }, { status: 500 });
  }
}