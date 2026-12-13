/**
 * Language routing (docs/adr/0001-internacionalizacion.md). Every page lives under app/[lang];
 * Spanish keeps unprefixed URLs, served by an internal rewrite to /es/…; other languages are
 * prefixed (/en/…). The decision itself is i18n/routing.ts (pure, tested).
 */
import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE } from "@/i18n/locales";
import { decideLocaleRoute } from "@/i18n/routing";

export function proxy(request: NextRequest) {
  const decision = decideLocaleRoute({
    pathname: request.nextUrl.pathname,
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });
  const url = request.nextUrl.clone();
  url.pathname = decision.pathname;
  const response =
    decision.kind === "redirect"
      ? NextResponse.redirect(url)
      : decision.kind === "rewrite"
        ? NextResponse.rewrite(url)
        : NextResponse.next();
  // An unprefixed address depends on the visitor's language preference; tell caches so.
  if (decision.variesByVisitor) response.headers.append("Vary", "Cookie, Accept-Language");
  if (decision.alternates.length > 0) {
    const links = decision.alternates.map((a) => `<${new URL(a.href, request.nextUrl.origin)}>; rel="alternate"; hreflang="${a.hreflang}"`);
    response.headers.set("Link", links.join(", "));
  }
  return response;
}

export const config = {
  // Pages only: not API routes, Next.js internals, or files in public/ (anything with an extension).
  matcher: ["/((?!api/|_next/|_vercel/|.*\\.\\w+$).*)"],
};
