import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/server/admin-auth";
import { getSiteContent, saveSiteContent } from "@/lib/server/ridemax-content-repository";
import type { RidemaxSiteContent } from "@/lib/ridemax-types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(await getSiteContent());
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as RidemaxSiteContent;
  await saveSiteContent(body);

  return NextResponse.json({ message: "Content saved successfully." });
}
