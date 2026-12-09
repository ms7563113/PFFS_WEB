import Image from "next/image";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import Media from "@/components/Media";
import { pica } from "@/content/pica";
import { hasLocale, t } from "@/lib/i18n";
import { IMAGE_QUALITY } from "@/lib/media";

/** Figma 1920px 캔버스 기준 PICA 페이지 (node 1748:99) */
export default async function PicaPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const p = pica;
  const { frame } = p.setup;

  return (
    <article className="pica">
      {/* 히어로 — 화면 전체 폭 */}
      <section className="pica-hero">
        <Media item={p.hero} lang={lang} preload />
      </section>

      {/* 타이틀 · 컨셉 · 배경 */}
      <section className="pica-intro">
        <h1 className="pica-title">
          <span className="pica-name">{p.title}</span>
          <span className="pica-subtitle">{t(p.subtitle, lang)}</span>
        </h1>
        <p className="pica-meta">{t(p.meta, lang)}</p>
        <p className="pica-concept">{t(p.concept, lang)}</p>
        <p className="pica-body">{t(p.background, lang)}</p>
      </section>

      {/* 가방 + 그래픽 반복 */}
      <section className="pica-pair pica-row-1">
        <Media item={p.bag} lang={lang} sizes="(max-width: 760px) 100vw, 50vw" />
        <div className="pica-graphics" role="img" aria-label={p.graphics.map((g) => t(g.alt, lang)).join(", ")}>
          {p.graphics.map((g, i) => (
            <Image
              key={g.src}
              src={g.src}
              alt=""
              width={2048}
              height={2048}
              quality={IMAGE_QUALITY}
              sizes="(max-width: 760px) 100vw, 50vw"
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </div>
      </section>

      {/* 삼각대 — 오른쪽 끝으로 흘러나감 */}
      <section className="pica-tripod">
        <Media item={p.tripod} lang={lang} sizes="80vw" />
      </section>

      {/* 잔디 + 코어 */}
      <section className="pica-pair pica-row-2">
        <Media item={p.grass} lang={lang} sizes="(max-width: 760px) 100vw, 50vw" />
        <Media item={p.core} lang={lang} sizes="(max-width: 760px) 100vw, 50vw" />
      </section>

      {/* 사람 — 화면 전체 폭 */}
      <section className="pica-person">
        <Media item={p.person} lang={lang} />
      </section>

      {/* 설치: 왼쪽 일러스트는 스크롤, 오른쪽 영상은 고정 */}
      <section className="pica-setup">
        <div className="pica-setup-video">
          <video src={p.setup.video} poster={p.setup.poster} autoPlay muted loop playsInline preload="metadata" />
        </div>
        <ol
          className="pica-setup-steps"
          style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
        >
          {p.setup.steps.map((s, i) => (
            <li
              key={s.src}
              style={{
                left: `${(s.x / frame.width) * 100}%`,
                top: `${(s.y / frame.height) * 100}%`,
                width: `${(s.w / frame.width) * 100}%`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- 라인 일러스트 SVG는 최적화 없이 그대로 */}
              <img src={s.src} alt={`${String(i + 1).padStart(2, "0")} ${t(s.text, lang)}`} />
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
