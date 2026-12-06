import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get("nexvigil_session")?.value;
  const hasValidFormat =
    typeof sessionCookie === "string" && sessionCookie.includes(".");

  if (request.nextUrl.pathname.startsWith("/dashboard") && !hasValidFormat) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};