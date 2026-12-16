"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

/** 두 번째 사진이 있는 프레임. 커서가 없는 기기에서는 탭으로 두 사진을 오갑니다 (커서가 있으면 CSS :hover 가 처리) */
export default function SwapFrame({
  className,
  style,
  children,
}: {
  className: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [swapped, setSwapped] = useState(false);
  return (
    <div
      className={`${className}${swapped ? " is-swapped" : ""}`}
      style={style}
      onClick={() => {
        if (window.matchMedia("(hover: none)").matches) setSwapped((v) => !v);
      }}
    >
      {children}
    </div>
  );
}
