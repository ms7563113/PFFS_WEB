import Image from "next/image";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import Media from "@/components/Media";
import SetupSteps from "@/components/SetupSteps";
import SetupVideo from "@/components/SetupVideo";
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
        <Media item={p.hero} lang={lang} sizes="(max-width: 760px) 180vw, 100vw" preload />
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

      {/* 사람 — 화면 전체 폭 */}
      <section className="pica-person">
        <Media item={p.person} lang={lang} sizes="(max-width: 760px) 240vw, 100vw" />
      </section>

      {/* 디테일 3장 + Structure */}
      <section className="pica-details">
        <div className="pica-trio">
          {p.details.map((m) => (
            <Media key={m.src} item={m} lang={lang} sizes="(max-width: 760px) 100vw, 33vw" />
          ))}
        </div>
        <div className="pica-structure">
          <h2>{t(p.structure.label, lang)}</h2>
          <p>{t(p.structure.text, lang)}</p>
        </div>
      </section>

      {/* 잔디 + 코어 */}
      <section className="pica-pair pica-row-2">
        <Media item={p.grass} lang={lang} sizes="(max-width: 760px) 100vw, 50vw" />
        <Media item={p.core} lang={lang} sizes="(max-width: 760px) 100vw, 50vw" />
      </section>

      {/* 설명서 읽는 뒷모습 — 화면 전체 폭 */}
      <section className="pica-manual">
        <Media item={p.manual} lang={lang} />
      </section>

      {/* 이동 장면 2장 */}
      <section className="pica-move">
        {p.move.map((m) => (
          <Media key={m.src} item={m} lang={lang} sizes="(max-width: 760px) 100vw, 66vw" />
        ))}
      </section>

      {/* 설치: 왼쪽 일러스트는 스크롤, 오른쪽 영상은 고정 */}
      <section className="pica-setup">
        <div className="pica-setup-video">
          <SetupVideo src={p.setup.video} poster={p.setup.poster} />
        </div>
        <SetupSteps style={{ aspectRatio: `${frame.width} / ${frame.height}` }}>
          {p.setup.steps.map((s, i) => {
            const [rw, rh] = s.still.ratio.split("/").map(Number);
            return (
            <li
              key={s.src}
              style={{ top: `${(s.y / frame.height) * 100}%` }}
            >
              <p className="pica-step-caption">
                <span className="pica-step-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="pica-step-text">{t(s.text, lang)}</span>
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element -- 라인 일러스트 SVG는 최적화 없이 그대로 */}
              <img
                src={s.src}
                alt=""
                style={{
                  marginLeft: `${(s.x / frame.width) * 100}%`,
                  width: `${(s.w / frame.width) * 100}%`,
                }}
              />
              {/* 일러스트에 마우스를 올리면 커서 오른쪽을 따라다니는 스틸컷 */}
              <Image
                className="pica-still"
                src={s.still.src}
                alt={t(s.still.alt, lang)}
                width={1600}
                height={Math.round((1600 * rh) / rw)}
                quality={IMAGE_QUALITY}
                sizes="(max-width: 760px) 100vw, 40vw"
                style={{ "--w": s.still.w, aspectRatio: s.still.ratio } as CSSProperties}
              />
            </li>
            );
          })}
        </SetupSteps>
      </section>
      {/* 설치 영상 다음 2장 */}
      <section className="pica-after">
        {p.after.map((m) => (
          <Media key={m.src} item={m} lang={lang} sizes="(max-width: 760px) 100vw, 66vw" />
        ))}
      </section>
    </article>
  );
}
