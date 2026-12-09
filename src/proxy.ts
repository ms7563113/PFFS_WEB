import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

// 언어 경로(/ko, /en)가 없는 요청을 브라우저 언어에 맞춰 리다이렉트
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const accept = request.headers.get("accept-language") ?? "";
  const locale = /^\s*ko\b/i.test(accept) || !/\ben\b/i.test(accept) ? defaultLocale : "en";
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // _next, 정적 파일(확장자 있는 경로), images 폴더는 제외
  matcher: ["/((?!_next|images|videos|favicon.ico|.*\\..*).*)"],
};
