import { NextResponse } from "next/server";
import { getPublicProducts } from "@/lib/persistence";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await getPublicProducts();
    return NextResponse.json(
      { success: true, products },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Failed to fetch shop products:", err);
    return NextResponse.json(
      { success: false, error: "Unable to load products." },
      { status: 500 }
    );
  }
}
