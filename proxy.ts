/*
 * File: proxy.ts
 * Author: Douglas Dickens
 * Date: 2026-12-03
 * Description: This file runs on the server before every page request. Its
 * input is the incoming request, including the Supabase login cookies. It
 * asks Supabase who the user is and refreshes their session cookie if needed.
 * Logged-out users are redirected to /login, and logged-in users who visit
 * /login are sent to the movie list; everyone else continues to the page.
 */

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  // ---- Prepare a response to attach refreshed cookies to ----
  let response = NextResponse.next({ request });

  // ---- Supabase client that reads and writes request cookies ----
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // ---- getUser verifies the token with Supabase ----
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // ---- Redirect rules ----
  const isLoginPage = request.nextUrl.pathname.startsWith("/login");
  if (!user && !isLoginPage) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (user && isLoginPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return response;
}

// ---- Skip static files and images so CSS, JS and posters still load ----
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};