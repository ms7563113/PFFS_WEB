"use client";

import { useEffect, useRef, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from "react";

/**
 * 설치 일러스트 목록. 일러스트 위에서 마우스를 움직이면
 * 해당 단계의 스틸컷(.pica-still)이 커서 오른쪽을 따라다닙니다.
 * 커서 좌표는 CSS 변수(--mx, --my)로만 넘기므로 리렌더링은 없습니다.
 * 커서가 없는 기기에서는 일러스트나 설명을 탭하면 스틸컷이 뜨고(li.is-open), 다시 탭하거나 스크롤하면 닫힙니다.
 */
export default function SetupSteps({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const close = () => ref.current?.querySelector("li.is-open")?.classList.remove("is-open");
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, []);

  const tap = (e: MouseEvent<HTMLOListElement>) => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const open = e.currentTarget.querySelector("li.is-open");
    if (open) return open.classList.remove("is-open");
    const hit = (e.target as Element).closest("li > img, .pica-step-caption");
    hit?.closest("li")?.classList.add("is-open");
  };

  const follow = (e: PointerEvent<HTMLOListElement>) => {
    if (e.pointerType === "touch") return;
    const target = e.target as Element;
    const li = target.closest("li");
    if (!li) return;
    li.style.setProperty("--mx", `${e.clientX}px`);
    li.style.setProperty("--my", `${e.clientY}px`);
  };

  return (
    <ol ref={ref} className="pica-setup-steps" style={style} onClick={tap} onPointerOver={follow} onPointerMove={follow}>
      {children}
    </ol>
  );
}
