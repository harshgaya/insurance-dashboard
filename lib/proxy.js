import { NextResponse } from "next/server";

// Wraps a dummy payload as if it came from an upstream service.
// Later, swap the payload for a real fetch to the backend.
export async function proxyResponse(payload, ms = 450) {
  await new Promise((r) => setTimeout(r, ms));
  return NextResponse.json(payload);
}
