import { NextResponse } from "next/server";
import { listProductCategories } from "@/lib/server/ridemax-content-repository";

export async function GET() {
  const categories = await listProductCategories();
  return NextResponse.json({ total: categories.length, categories });
}
