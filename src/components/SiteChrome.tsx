"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  labels: { pica: string; archive: string; info: string; close: string; summary: string };
  /** 서버에서 렌더한 INFO 오버레이 내용 */
  info: ReactNode;
};

/** 상단 고정 메뉴 + INFO 오버레이 */
export default function SiteChrome({ lang, labels, info }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [summary, setSummary] = useState(false);
  const overlayY = useRef(0);

  // 아래로 스크롤하면 메뉴를 숨기고, 위로 올리면 다시 보여줌
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      if (document.documentElement.classList.contains("no-scroll")) return; // INFO가 열려 있으면 오버레이 스크롤이 담당
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > 80 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // INFO 오버레이 안에서도 같은 방식으로 메뉴를 숨기고 보여줌
  const onOverlayScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const y = e.currentTarget.scrollTop;
    if (Math.abs(y - overlayY.current) < 6) return;
    setHidden(y > 80 && y > overlayY.current);
    overlayY.current = y;
  };

  // 페이지가 바뀌면 오버레이 닫기
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setHidden(false);
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("no-scroll");
    };
  }, [open]);

  const isArchive = pathname.startsWith(`/${lang}/archive`);

  // Summary: 단계마다 썸네일 하나만 보이게 (CSS가 html[data-summary]를 보고 나머지를 숨김)
  const summaryOn = summary && isArchive;
  useEffect(() => {
    const root = document.documentElement;
    if (summaryOn) root.dataset.summary = "on";
    else delete root.dataset.summary;
    return () => {
      delete root.dataset.summary;
    };
  }, [summaryOn]);

  const other: Locale = lang === "ko" ? "en" : "ko";
  const switchHref = pathname.replace(/^\/(ko|en)(?=\/|$)/, `/${other}`) || `/${other}`;

  return (
    <>
      <header className={`nav${hidden ? " is-hidden" : ""}`}>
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
          onClick={() => {
            overlayY.current = 0;
            setHidden(false);
            setOpen((v) => !v);
          }}
        >
          {open ? labels.close : labels.info}
        </button>
        <Link href={switchHref} className="nav-lang" hrefLang={other}>
          {other === "en" ? "EN" : "KO"}
        </Link>
        {isArchive && (
          <button
            type="button"
            className={`nav-summary${summaryOn ? " is-active" : ""}`}
            aria-pressed={summaryOn}
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "instant" });
              setSummary((v) => !v);
            }}
          >
            {labels.summary}
          </button>
        )}
      </header>

      <div
        className={`info-overlay${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
        onScroll={onOverlayScroll}
      >
        {info}
      </div>
    </>
  );
}
