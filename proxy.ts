import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const STAFF_ROLES = ["staff", "admin", "owner"];
const SIGNED_IN_ONLY = [
  "/dashboard",
  "/orders",
  "/messages",
  "/wishlist",
  "/profile",
  "/checkout",
];
const SIGNED_OUT_ONLY = ["/sign-in", "/sign-up", "/forgot-password"];
const KEPT_HEADERS = ["cache-control", "expires", "pragma"];

const matches = (pathname: string, base: string) =>
  pathname === base || pathname.startsWith(`${base}/`);

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
          Object.entries(headers ?? {}).forEach(([key, value]) =>
            response.headers.set(key, value),
          );
        },
      },
    },
  );

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const signedIn = Boolean(claims);
  const role = claims?.app_metadata?.role;
  const isStaff = typeof role === "string" && STAFF_ROLES.includes(role);
  const { pathname, search } = request.nextUrl;

  function redirectTo(path: string, query = "") {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = query;
    const redirect = NextResponse.redirect(url);
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    KEPT_HEADERS.forEach((key) => {
      const value = response.headers.get(key);
      if (value) redirect.headers.set(key, value);
    });
    return redirect;
  }

  if (matches(pathname, "/admin")) {
    const isLogin = pathname === "/admin/login";
    if (!isLogin && !isStaff) return redirectTo("/admin/login");
    if (isLogin && isStaff) return redirectTo("/admin/dashboard");
    return response;
  }

  if (SIGNED_IN_ONLY.some((base) => matches(pathname, base)) && !signedIn) {
    return redirectTo(
      "/sign-in",
      `?next=${encodeURIComponent(`${pathname}${search}`)}`,
    );
  }

  if (SIGNED_OUT_ONLY.some((base) => matches(pathname, base)) && signedIn) {
    return redirectTo("/dashboard");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};