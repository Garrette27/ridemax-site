import { NextResponse } from "next/server";
import { searchSite } from "@/lib/server/ridemax-content-repository";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? "";
  const results = await searchSite(query);

  return NextResponse.json({
    query,
    total: results.length,
    results,
  });
}
