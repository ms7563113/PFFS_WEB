"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  labels: { pica: string; archive: string; info: string; close: string };
  /** 서버에서 렌더한 INFO 오버레이 내용 */
  info: ReactNode;
};

/** 상단 고정 메뉴 + INFO 오버레이 */
export default function SiteChrome({ lang, labels, info }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // 아래로 스크롤하면 메뉴를 숨기고, 위로 올리면 다시 보여줌
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > 80 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 페이지가 바뀌면 오버레이 닫기
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("no-scroll");
    };
  }, [open]);

  const other: Locale = lang === "ko" ? "en" : "ko";
  const switchHref = pathname.replace(/^\/(ko|en)(?=\/|$)/, `/${other}`) || `/${other}`;
  const isArchive = pathname.startsWith(`/${lang}/archive`);

  return (
    <>
      <header className={`nav${hidden && !open ? " is-hidden" : ""}`}>
        <Link href={`/${lang}`} className={!isArchive && !open ? "is-active" : ""}>
          {labels.pica}
        </Link>
        <Link href={`/${lang}/archive`} className={isArchive && !open ? "is-active" : ""}>
          {labels.archive}
        </Link>
        <button
          type="button"
          className={open ? "is-active" : ""}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? labels.close : labels.info}
        </button>
        <Link href={switchHref} className="nav-lang" hrefLang={other}>
          {other === "en" ? "EN" : "KO"}
        </Link>
      </header>

      <div className={`info-overlay${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        {info}
      </div>
    </>
  );
}
