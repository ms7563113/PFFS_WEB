"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

/**
 * 설치 일러스트 목록. 일러스트 위에서 마우스를 움직이면
 * 해당 단계의 스틸컷(.pica-still)이 커서 오른쪽을 따라다닙니다.
 * 커서 좌표는 CSS 변수(--mx, --my)로만 넘기므로 리렌더링은 없습니다.
 */
export default function SetupSteps({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const follow = (e: PointerEvent<HTMLOListElement>) => {
    if (e.pointerType === "touch") return;
    const target = e.target as Element;
    const li = target.closest("li");
    if (!li) return;
    li.style.setProperty("--mx", `${e.clientX}px`);
    li.style.setProperty("--my", `${e.clientY}px`);
  };

  return (
    <ol className="pica-setup-steps" style={style} onPointerOver={follow} onPointerMove={follow}>
      {children}
    </ol>
  );
}
