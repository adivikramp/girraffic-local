import { type NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE = "session";
const LOGIN_PATH = "/login";

const PROTECTED_PREFIXES = ["/account"] as const;

const isProtectedPath = (pathname: string): boolean =>
  PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

const proxy = (req: NextRequest) => {
  const { pathname } = req.nextUrl;

  if (isProtectedPath(pathname) && !req.cookies.has(SESSION_COOKIE)) {
    const url = req.nextUrl.clone();
    url.pathname = LOGIN_PATH;
    url.search = "";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/account/:path*"],
};

export { proxy };
