"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { LayoutRow, LayoutTile } from "@/content/archive";
import { IMAGE_QUALITY } from "@/lib/image-quality";

export type BoardImage = {
  src: string;
  ratio: string;
  alt: string;
  exists: boolean;
  frames?: string[];
  /** 플립북 한 장이 머무는 시간(ms). 없으면 기본값 */
  frameMs?: number;
  /** 보드 썸네일로 자를 때의 object-position */
  focus?: string;
  /** 영상 파일 (src 는 포스터) */
  video?: string;
};

export type BoardStep = {
  id: string;
  /** 1부터 시작하는 전체 순번 */
  no: number;
  title: string;
  /** 보드에 작게 보이는 영어 제목 */
  titleEn: string;
  meta: string;
  date: string;
  body: string[];
  notesLabel: string;
  notes: string[];
  /** 상세 "Step" 줄에 보이는 영어 단계 이름 */
  stage: string;
  facts: { label: string; text: string }[];
  layout?: LayoutRow[];
  images: BoardImage[];
  /** 보드에 올릴 대표 사진의 images 번호 */
  board: number[];
  /** 보드에서 플립북 타일이 보여줄 정지 프레임 */
  boardStill: number;
  boardMatte: string;
};

export type BoardChapter = { id: string; stepIds: string[] };

type Labels = {
  step: string;
  date: string;
  close: string;
  next: string;
};

type Props = { chapters: BoardChapter[]; steps: BoardStep[]; labels: Labels };

/** 레퍼런스(gilhuybrecht.com)와 같은 수치: 호버 시 나머지 0.2, 0.25s / 열릴 때 expo-out FLIP */
const OPEN_MS = 900;
const CLOSE_MS = 650;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** 인터뷰지처럼 여러 장을 아주 빠르게 넘겨 한 타일로 보여줍니다 (화면에 보일 때만 돌아감) */
const FLIP_MS = 150;
// 블록 위에 이만큼 머물러야 나머지가 흐려짐
const HOVER_DELAY = 400;

function FlipBook({
  frames,
  alt,
  sizes,
  ms = FLIP_MS,
}: {
  frames: string[];
  alt: string;
  sizes: string;
  ms?: number;
}) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting)
        timer = window.setInterval(
          () => setI((n) => (n + 1) % frames.length),
          ms,
        );
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [frames.length, ms]);
  return (
    <span className="arc-flip" ref={ref}>
      {frames.map((src, k) => (
        <Image
          key={src}
          src={src}
          alt={k === 0 ? alt : ""}
          fill
          sizes={sizes}
          quality={IMAGE_QUALITY}
          style={{ visibility: k === i ? "visible" : "hidden" }}
          loading="eager"
        />
      ))}
    </span>
  );
}

/** 영상: 소리 포함. 타일을 눌러 열었을 때는 바로 재생을 시도하고, 브라우저가 막으면 재생 버튼으로 켭니다 */
function VideoPlayer({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    ref.current?.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      className="arc-video"
      src={src}
      poster={poster}
      controls
      playsInline
      preload="metadata"
    />
  );
}

function Img({
  im,
  sizes,
  showPath,
  matte,
  matteColor,
}: {
  im: BoardImage;
  sizes: string;
  showPath?: boolean;
  /** 세로 문서(인터뷰지)를 검은 가로 박스 안에 넣어 보여줌 — 보드에서 혼자 길게 튀어나오지 않게 */
  matte?: boolean;
  matteColor?: string;
}) {
  return (
    <span
      className={`arc-img${matte ? " is-matte" : ""}`}
      style={{ aspectRatio: im.ratio, background: matte ? matteColor : undefined }}
      data-img=""
    >
      {im.exists ? (
        im.video ? (
          <VideoPlayer src={im.video} poster={im.src} />
        ) : im.frames ? (
          <FlipBook frames={im.frames} alt={im.alt} sizes={sizes} ms={im.frameMs} />
        ) : (
          <Image
            src={im.src}
            alt={im.alt}
            fill
            sizes={sizes}
            quality={IMAGE_QUALITY}
            style={im.focus ? { objectPosition: im.focus } : undefined}
          />
        )
      ) : (
        <span className="arc-ph">{showPath ? im.src : null}</span>
      )}
    </span>
  );
}

/** Figma 시안대로 잘라 놓은 사진 칸: 프레임 안에서 사진이 지정한 위치·크기로 놓이고 넘치는 부분은 잘림 */
function Tile({ tile, im }: { tile: LayoutTile; im: BoardImage }) {
  const [x, y, w, h] = tile.box ?? [0, 0, tile.w, tile.h];
  const sizes = `(max-width: 760px) 100vw, ${Math.ceil((w / 1920) * 100)}vw`;
  return (
    <div
      className="arc-tile"
      data-flip=""
      data-k={tile.k}
      style={{ aspectRatio: `${tile.w} / ${tile.h}`, background: tile.bg }}
    >
      <span
        className="arc-place"
        style={{
          left: `${(x / tile.w) * 100}%`,
          top: `${(y / tile.h) * 100}%`,
          width: `${(w / tile.w) * 100}%`,
          height: `${(h / tile.h) * 100}%`,
        }}
      >
        {!im.exists ? (
          <span className="arc-ph" />
        ) : im.video ? (
          <VideoPlayer src={im.video} poster={im.src} />
        ) : im.frames ? (
          <FlipBook frames={im.frames} alt={im.alt} sizes={sizes} ms={im.frameMs} />
        ) : (
          <Image
            src={im.src}
            alt={im.alt}
            fill
            sizes={sizes}
            quality={IMAGE_QUALITY}
          />
        )}
      </span>
    </div>
  );
}

export default function ArchiveBoard({ chapters, steps, labels }: Props) {
  const byId = useMemo(() => new Map(steps.map((s) => [s.id, s])), [steps]);
  const boardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const [hover, setHover] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const enterTimer = useRef<number | null>(null);
  const fromRects = useRef<(DOMRect | null)[]>([]);
  const pushed = useRef(false);
  const closing = useRef(false);
  const instant = useRef(false);
  const swapping = useRef(false);

  // 상세의 k번째 사진에 대응하는 보드 타일 위치 (보드에 없는 사진은 null)
  const gridRects = useCallback(
    (id: string) => {
      const out: (DOMRect | null)[] = Array(
        byId.get(id)?.images.length ?? 0,
      ).fill(null);
      boardRef.current
        ?.querySelectorAll<HTMLElement>(`[data-step="${id}"]`)
        .forEach((el) => {
          const r = el
            .querySelector<HTMLElement>("[data-img]")
            ?.getBoundingClientRect();
          const k = Number(el.dataset.k);
          if (
            r &&
            r.bottom > 0 &&
            r.top < window.innerHeight &&
            r.right > 0 &&
            r.left < window.innerWidth
          )
            out[k] = r;
        });
      return out;
    },
    [byId],
  );

  const openStep = useCallback(
    (id: string, { push = true, animate = true } = {}) => {
      if (!byId.has(id) || closing.current) return;
      fromRects.current = animate ? gridRects(id) : [];
      instant.current = !animate;
      swapping.current = false;
      if (push) {
        history.pushState({ step: id }, "", `#${id}`);
        pushed.current = true;
      }
      if (enterTimer.current) window.clearTimeout(enterTimer.current);
      setHover(null);
      setActive(id);
    },
    [byId, gridRects],
  );

  // 열기: 그리드 위치에서 상세 위치로 날아오는 FLIP
  useLayoutEffect(() => {
    if (!active || !overlayRef.current) return;
    const overlay = overlayRef.current;
    document.documentElement.classList.add("no-scroll");
    if (instant.current) return;
    if (swapping.current) {
      // 다음 단계로 넘길 때는 배경은 그대로 두고 내용만 새로 올라옴
      overlay.scrollTop = 0;
    } else {
      overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 350,
        easing: "ease-out",
      });
    }
    overlay.querySelectorAll<HTMLElement>("[data-up]").forEach((el, i) => {
      el.animate(
        [
          { opacity: 0, transform: "translateY(24px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 900, delay: 120 + i * 50, easing: EASE, fill: "backwards" },
      );
    });
    overlay.querySelectorAll<HTMLElement>("[data-flip]").forEach((el, i) => {
      const r1 = el.getBoundingClientRect();
      const r0 = fromRects.current[Number(el.dataset.k)];
      const delay = i * 45;
      if (r0 && r1.top < window.innerHeight) {
        el.animate(
          [
            {
              transformOrigin: "0 0",
              transform: `translate(${r0.left - r1.left}px, ${r0.top - r1.top}px) scale(${r0.width / r1.width})`,
            },
            { transformOrigin: "0 0", transform: "none" },
          ],
          { duration: OPEN_MS, delay, easing: EASE, fill: "backwards" },
        );
      } else {
        el.animate(
          [
            { opacity: 0, transform: "translateY(60px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: OPEN_MS,
            delay: 150 + delay,
            easing: EASE,
            fill: "backwards",
          },
        );
      }
    });
  }, [active]);

  // 닫기: 상세 위치에서 다시 그리드 위치로
  const finishClose = useCallback(() => {
    document.documentElement.classList.remove("no-scroll");
    closing.current = false;
    setActive(null);
  }, []);

  const closeStep = useCallback(() => {
    const overlay = overlayRef.current;
    if (!active || !overlay || closing.current) return;
    closing.current = true;
    const to = gridRects(active);
    const flips = Array.from(
      overlay.querySelectorAll<HTMLElement>("[data-flip]"),
    );
    const anims: Animation[] = [];
    flips.forEach((el) => {
      const r1 = el.getBoundingClientRect();
      const r0 = to[Number(el.dataset.k)];
      if (r0 && r1.top < window.innerHeight && r1.bottom > 0) {
        anims.push(
          el.animate(
            [
              { transformOrigin: "0 0", transform: "none" },
              {
                transformOrigin: "0 0",
                transform: `translate(${r0.left - r1.left}px, ${r0.top - r1.top}px) scale(${r0.width / r1.width})`,
              },
            ],
            { duration: CLOSE_MS, easing: EASE, fill: "forwards" },
          ),
        );
      } else {
        anims.push(
          el.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 300,
            fill: "forwards",
          }),
        );
      }
    });
    overlay.querySelectorAll<HTMLElement>("[data-up]").forEach((el) => {
      anims.push(
        el.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 250,
          fill: "forwards",
        }),
      );
    });
    const bg = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 350,
      delay: CLOSE_MS - 300,
      easing: "ease-in",
      fill: "forwards",
    });
    bg.finished.then(finishClose, finishClose);
  }, [active, finishClose, gridRects]);

  // 보드 순서상 다음 단계 (마지막 단계에서는 없음)
  const next = useMemo(() => {
    const no = active ? byId.get(active)?.no : undefined;
    return no === undefined ? undefined : steps.find((s) => s.no === no + 1);
  }, [active, byId, steps]);

  const goNext = useCallback(() => {
    if (!next || closing.current) return;
    // 기록을 쌓지 않고 주소만 바꿈 — 몇 단계를 넘겼든 Close / 뒤로가기 한 번이면 보드로
    history.replaceState(
      pushed.current ? { step: next.id } : null,
      "",
      `#${next.id}`,
    );
    fromRects.current = [];
    instant.current = false;
    swapping.current = true;
    setActive(next.id);
  }, [next]);

  const requestClose = useCallback(() => {
    if (pushed.current) {
      pushed.current = false;
      history.back(); // popstate 에서 closeStep 호출
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      closeStep();
    }
  }, [closeStep]);

  // 뒤로가기 / 직접 열기(#id) / Esc
  useEffect(() => {
    const onPop = () => {
      const id = location.hash.slice(1);
      if (id && byId.has(id)) openStep(id, { push: false, animate: false });
      else closeStep();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [byId, openStep, closeStep]);

  useEffect(() => {
    const id = location.hash.slice(1);
    if (id && byId.has(id)) openStep(id, { push: false, animate: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && requestClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active, requestClose]);

  useEffect(
    () => () => document.documentElement.classList.remove("no-scroll"),
    [],
  );

  // 호버: 한 블록 위에 1초 머문 뒤에야 나머지를 흐리게 (스치듯 지나갈 때 깜빡여 눈이 피로하지 않게).
  // 이미 흐려진 상태에서 다른 블록으로 옮기면 바로 따라가고, 나가는 건 한 틱 늦춰 사진 사이를 지날 때 깜빡이지 않게
  const enter = (id: string) => {
    if (!window.matchMedia("(hover: hover)").matches || active) return;
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    if (enterTimer.current) window.clearTimeout(enterTimer.current);
    if (hover) {
      setHover(id);
      return;
    }
    enterTimer.current = window.setTimeout(() => setHover(id), HOVER_DELAY);
  };
  const leave = () => {
    if (enterTimer.current) window.clearTimeout(enterTimer.current);
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setHover(null), 0);
  };

  const step = active ? byId.get(active) : null;

  // 상세 사진 배치 (메인 PICA 페이지처럼): 가로 사진은 꽉 차게, 세로 사진은 둘씩 나란히
  const layout = useMemo(() => {
    const rows: { k: number; wide: boolean }[] = [];
    let pending: number | null = null;
    step?.images.forEach((im, k) => {
      const [w, h] = im.ratio.split("/").map(Number);
      if (w >= h) rows.push({ k, wide: true });
      else if (pending === null) pending = k;
      else {
        rows.push({ k: pending, wide: false }, { k, wide: false });
        pending = null;
      }
    });
    if (pending !== null) rows.push({ k: pending, wide: false });
    return rows;
  }, [step]);

  return (
    <>
      <div className="arc-board" ref={boardRef} onMouseLeave={leave}>
        {chapters.map((c) => (
          <div className="arc-board-chapter" key={c.id}>
            <div className="arc-grid">
              {c.stepIds.flatMap((sid) => {
                const s = byId.get(sid);
                if (!s) return [];
                const tiles = s.board.map((k, i) => {
                  const im = s.images[k];
                  return (
                    <button
                      type="button"
                      key={`${sid}-${k}`}
                      data-step={sid}
                      data-k={k}
                      data-first={i === 0 ? "1" : "0"}
                      className={`arc-item${hover && hover !== sid ? " is-dim" : ""}${active === sid ? " is-lifted" : ""}`}
                      onMouseEnter={() => enter(sid)}
                      onMouseLeave={leave}
                      onFocus={() => enter(sid)}
                      onClick={() => openStep(sid)}
                      aria-label={`${s.title} ${i + 1}`}
                    >
                      <span className="arc-item-head">
                        {i === 0 ? s.titleEn : ""}
                      </span>
                      <Img
                        im={
                          im.frames
                            ? {
                                ...im,
                                src: im.frames[s.boardStill] ?? im.src,
                                ratio: "3 / 2",
                                frames: undefined,
                              }
                            : /* 보드에서는 모든 사진을 3:2로 잘라 줄이 들쭉날쭉해지지 않게 함 (영상은 포스터 사진만) */ { ...im, ratio: "3 / 2", video: undefined }
                        }
                        matte={!!im.frames && s.boardMatte !== "none"}
                        matteColor={s.boardMatte}
                        sizes="(max-width: 760px) 50vw, 14vw"
                      />
                    </button>
                  );
                });
                // 한 단계는 한 덩어리로 줄바꿈: 줄 끝에서 타일이 쪼개져 다음 줄로 내려가지 않게
                return (
                  <div
                    className="arc-step"
                    key={sid}
                    style={{ "--span-full": s.board.length * 2 } as React.CSSProperties}
                  >
                    {tiles}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {step && (
        <div
          className="arc-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label={step.title}
        >
          <button type="button" className="arc-close" onClick={requestClose}>
            {labels.close}
          </button>
          {next && (
            <button
              type="button"
              className="arc-next"
              onClick={goNext}
              aria-label={`${labels.next}: ${next.title}`}
              title={next.title}
            >
              <svg viewBox="0 0 10 20" fill="none" aria-hidden="true">
                <path
                  d="M1.5 1 L8.5 10 L1.5 19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </button>
          )}
          {/* key: 단계가 바뀌면 사진·영상·플립북을 새로 만듦 */}
          <div className="arc-detail" key={step.id}>
            <div className="arc-detail-info">
              <h1 data-up="">{step.title}</h1>
              <dl className="arc-detail-rows" data-up="">
                <div>
                  <dt>{labels.step}</dt>
                  <dd>{step.stage}</dd>
                </div>
                <div>
                  <dt>{labels.date}</dt>
                  <dd>{step.date}</dd>
                </div>
              </dl>
              {step.facts.length > 0 && (
                <p className="arc-detail-facts" data-up="">
                  {step.facts.map((f) => (
                    <span key={f.label}>
                      <b>{f.label}</b> / {f.text}
                    </span>
                  ))}
                </p>
              )}
              {step.body.map((b) => (
                <p key={b} className="arc-detail-body" data-up="">
                  {b}
                </p>
              ))}
              {step.notes.length > 0 && (
                <div className="arc-detail-notes" data-up="">
                  <p>{step.notesLabel}</p>
                  <ul>
                    {step.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div
              className={`arc-detail-images${step.layout ? " is-custom" : ""}`}
            >
              {step.layout
                ? step.layout.map((row, ri) => (
                    <div
                      key={ri}
                      className="arc-row"
                      // 모바일 배치 분기용: 칸 수와, 모두 가로 사진인지
                      data-n={row.tiles.length}
                      data-land={row.tiles.every((t) => t.w > t.h) ? "1" : "0"}
                      style={
                        {
                          "--cols": row.cols ?? row.tiles.map((t) => `${t.w}fr`).join(" "),
                          "--gap-x": `calc(${row.gap} * var(--u))`,
                          "--top": `calc(${row.top} * var(--u))`,
                        } as React.CSSProperties
                      }
                    >
                      {row.tiles.map((t) => (
                        <Tile key={t.k} tile={t} im={step.images[t.k]} />
                      ))}
                    </div>
                  ))
                : layout.map(({ k, wide }) => (
                    <div
                      key={k}
                      data-flip=""
                      data-k={k}
                      className={`arc-detail-img${wide ? " is-wide" : ""}`}
                    >
                      <Img
                        im={step.images[k]}
                        sizes={
                          wide
                            ? "(max-width: 760px) 100vw, 64vw"
                            : "(max-width: 760px) 100vw, 32vw"
                        }
                        showPath
                      />
                    </div>
                  ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
