import { NextRequest, NextResponse } from "next/server";
import { getSession, updateSession } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const session = await getSession();

  const isAuthPage = request.nextUrl.pathname.startsWith("/login") || 
                     request.nextUrl.pathname.startsWith("/signup");
  const isProtectedPage = request.nextUrl.pathname.startsWith("/dashboard") || 
                          request.nextUrl.pathname.startsWith("/ideas") ||
                          request.nextUrl.pathname.startsWith("/start") ||
                          request.nextUrl.pathname.startsWith("/success");

  if (isAuthPage) {
    if (session) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  if (isProtectedPage) {
    if (!session) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return await updateSession(request) || NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/ideas/:path*", "/start/:path*", "/success/:path*", "/login", "/signup"],
};
