import NextAuth from "next-auth";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import authConfig from "@/auth.config";

const { auth } = NextAuth(authConfig);

// A quick cookie-only check. The real one is requireOwner() in lib/dal.ts.
const checkSession = auth((request) => {
  // Check for the id, not just `auth`: NextAuth can put an error object there.
  if (!request.auth?.user?.id) {
    return NextResponse.redirect(new URL("/login", request.nextUrl.origin));
  }
});

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  // NextAuth's types describe this wrapper as a route handler; it takes the event at runtime.
  const response = await checkSession(request, event as never);

  // NextAuth renews the session cookie here. Only allow that on page loads: on
  // a server action it would compete with sign-out deleting the same cookie.
  if (request.method !== "GET") response?.headers.delete("set-cookie");
  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
