import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../globals.css";
import SiteChrome from "@/components/SiteChrome";
import InfoContent from "@/components/InfoContent";
import { ui } from "@/content/ui";
import { hasLocale, locales, t } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const ko = lang === "ko";
  return {
    metadataBase: new URL("https://www.picarchive.shop"),
    openGraph: { type: "website", siteName: "PICA", locale: ko ? "ko_KR" : "en_US" },
    twitter: { card: "summary_large_image" },
    title: { default: "PICA — Picnic With Canopy", template: "%s — PICA" },
    description: ko
      ? "가볍게 휴대하고 필요한 순간 펼쳐, 어디서든 나만의 휴식 공간을 만드는 피크닉 제품."
      : "A picnic product you carry lightly and unfold the moment you need it.",
    alternates: { languages: { ko: "/ko", en: "/en" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const labels = {
    pica: t(ui.nav.pica, lang),
    archive: t(ui.nav.archive, lang),
    info: t(ui.nav.info, lang),
    close: t(ui.nav.close, lang),
    summary: t(ui.nav.summary, lang),
  };

  return (
    <html lang={lang}>
      <body>
        <SiteChrome lang={lang} labels={labels} info={<InfoContent lang={lang} />} />
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
