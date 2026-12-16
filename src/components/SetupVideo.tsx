"use client";

import { useEffect, useRef } from "react";

/**
 * 폰에서는 세로 영상을 16:9 로 잘라 보여주기 때문에, 동작이 있는 높이를 따라 크롭 위치를 옮깁니다.
 * [재생 시점(초), object-position y] — 0 = 영상 맨 위, 1 = 맨 아래. 사이는 부드럽게 이어집니다.
 * 영상을 교체하면 이 값도 다시 잡아야 합니다.
 */
const PAN: [t: number, y: number][] = [
  [0, 0.53], // 쪼그려 앉아 돗자리 펴기
  [10.5, 0.57],
  [12, 0.24], // 일어서서 봉 연결
  [22.5, 0.3],
  [23.5, 0.55], // 앉아서 봉 집기
  [25, 0.55],
  [26, 0.21], // 일어서서 조인트
  [29, 0.24],
  [30, 0.33],
  [31.5, 0.5], // 앉아서 고정
  [33, 0.5],
  [34, 0.25], // 상단 봉, 캐노피
  [57, 0.26],
  [60, 0.43], // 돗자리에 앉기
  [63.2, 0.48],
];

function panAt(t: number) {
  const i = PAN.findIndex(([at]) => at > t);
  if (i === -1) return PAN[PAN.length - 1][1];
  if (i === 0) return PAN[0][1];
  const [t0, y0] = PAN[i - 1];
  const [t1, y1] = PAN[i];
  const k = (t - t0) / (t1 - t0);
  return y0 + (y1 - y0) * k * k * (3 - 2 * k); // smoothstep
}

export default function SetupVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mobile = window.matchMedia("(max-width: 760px)");
    let raf = 0;
    const tick = () => {
      video.style.objectPosition = `50% ${(panAt(video.currentTime) * 100).toFixed(2)}%`;
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (mobile.matches) tick();
      else video.style.objectPosition = "";
    };
    sync();
    mobile.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      mobile.removeEventListener("change", sync);
    };
  }, []);

  return <video ref={ref} src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" />;
}
