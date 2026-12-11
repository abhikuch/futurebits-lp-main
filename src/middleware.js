import { NextResponse } from "next/server";

import { appendVaryAccept } from "@/lib/accept-negotiation";

const STATIC_FILE = /\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|json|js|css|woff2?)$/i;

const BARE_HOST = "futurebits.tech";
const CANONICAL_ORIGIN = "https://www.futurebits.tech";
// Domain-ownership verification files must return HTTP 200 directly on the bare host.
const BARE_HOST_PASSTHROUGH_PATHS = new Set([
  "/openai-business-profile-92f284dcbda8ef1e601f05e2625a9fa001121e8ac069217f89a779c3df4f13d8.html",
]);

export function middleware(request) {
  // Do not pass inbound request headers into NextResponse.next()/rewrite().
  // CVE-2025-57822: reflecting those headers can enable SSRF when self-hosted.
  const { pathname, search } = request.nextUrl;

  if (BARE_HOST_PASSTHROUGH_PATHS.has(pathname)) {
    return NextResponse.next();
  }

  // One canonical host: send the bare domain to www with a permanent redirect.
  const host = (request.headers.get("host") || "").toLowerCase().split(":")[0];
  if (host === BARE_HOST) {
    return NextResponse.redirect(`${CANONICAL_ORIGIN}${pathname}${search}`, 301);
  }

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/_vercel") ||
    pathname === "/favicon.ico" ||
    pathname === "/llms.txt" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    STATIC_FILE.test(pathname)
  ) {
    const passThrough = NextResponse.next();
    appendVaryAccept(passThrough.headers);
    return passThrough;
  }

  // Markdown for agents (`.md` URLs and `Accept: text/markdown`) is routed by
  // the rewrites in next.config.mjs, not here. A middleware rewrite behind
  // nginx (X-Forwarded-Proto: https, next start -H 127.0.0.1) is treated as
  // an external proxy and fails with a 500. Unknown Accept values get HTML.
  const response = NextResponse.next();
  appendVaryAccept(response.headers);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
