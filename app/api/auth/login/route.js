import { NextResponse } from "next/server";
import { checkCredentials, VALID_USER, SESSION_COOKIE, SESSION_VALUE } from "@/lib/auth";

export async function POST(request) {
  const { id, password } = await request.json();
  if (!checkCredentials(id, password)) {
    return NextResponse.json({ error: "Invalid partner ID or password" }, { status: 401 });
  }
  const res = NextResponse.json({
    ok: true,
    user: { name: VALID_USER.name, code: VALID_USER.code },
  });
  res.cookies.set(SESSION_COOKIE, SESSION_VALUE, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
