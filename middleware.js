import { NextResponse } from "next/server";

const SESSION_COOKIE = "app_session";
const SESSION_VALUE = "authenticated-IP134942";

// Public paths that never require a session.
const PUBLIC_PATHS = ["/login", "/api/auth/login"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Allow Next internals and static assets through.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    PUBLIC_PATHS.some((p) => pathname === p)
  ) {
    return NextResponse.next();
  }

  const session = request.cookies.get(SESSION_COOKIE)?.value;
  const isAuthed = session === SESSION_VALUE;

  // Block API data routes when not authenticated.
  if (pathname.startsWith("/api")) {
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.next();
  }

  // If not authed, send to login. If authed and on login, send to dashboard.
  if (!isAuthed) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
