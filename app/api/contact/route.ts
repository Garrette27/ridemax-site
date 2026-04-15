import { NextResponse } from "next/server";
import { submitContactMessage } from "@/lib/server/ridemax-content-repository";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    firstName?: string;
    lastName?: string;
    email?: string;
    message?: string;
  };

  const firstName = body.firstName?.trim() ?? "";
  const lastName = body.lastName?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!firstName || !email || !message) {
    return NextResponse.json({ error: "First name, email, and message are required." }, { status: 400 });
  }

  await submitContactMessage({
    firstName,
    lastName,
    email,
    message,
  });

  return NextResponse.json({ message: "Your message has been sent to the admin panel." });
}
