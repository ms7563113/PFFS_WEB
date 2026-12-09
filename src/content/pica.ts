import type { L } from "@/lib/i18n";
import type { MediaItem } from "@/lib/media";

/**
 * PICA 페이지 콘텐츠 — Figma "Slide 16:9 - 3" (node 1748:99) 기준
 * 사진은 public/images/pica, 영상은 public/videos 에 있습니다.
 * 원본에서 웹용 사진을 다시 만들려면: npm run images
 */

export const pica = {
  title: "PICA",
  subtitle: { ko: "Picnic with Canopy", en: "Picnic with Canopy" } satisfies L,
  meta: { ko: "Product, 2026, Seoul", en: "Product, 2026, Seoul" } satisfies L,

  concept: {
    ko: "가볍게 휴대하고 필요한 순간 펼쳐, 어디서든 나만의 휴식 공간을 만드는 피크닉 제품.",
    en: "A picnic product you carry lightly and unfold the moment you need it — your own place to rest, anywhere.",
  } satisfies L,

  background: {
    ko: "피크닉에는 오랫동안 캠핑 제품이 사용되어 왔습니다. 거칠고 무거운 인상, 멀리 떠나야 할 것 같은 이미지가 가까운 곳에서 가볍게 즐기는 피크닉에도 어울릴지 질문을 던졌습니다. PICA는 이 질문에서 출발해, 실제 피크닉 경험에서 확인한 그늘의 필요성과 간편한 조립에 대한 요구를 바탕으로 피크닉에 어울리는 휴식 공간을 제안합니다.",
    en: "For a long time, picnics have relied on camping gear. We asked whether its rugged, heavy image — of having to travel far — really suits a light picnic close to home. PICA starts from that question and, drawing on the need for shade and easy setup we found in real picnics, proposes a resting place made for the picnic.",
  } satisfies L,

  hero: {
    src: "/images/pica/hero.jpg",
    ratio: "16/9",
    alt: { ko: "펼쳐진 PICA — 캐노피와 돗자리", en: "PICA unfolded — canopy and mat" },
  } satisfies MediaItem,

  bag: {
    src: "/images/pica/bag.jpg",
    ratio: "930/1068",
    alt: { ko: "가방으로 접힌 PICA를 들고 있는 모습", en: "Carrying PICA folded into its bag" },
  } satisfies MediaItem,

  /** 가방 옆 칸에서 차례로 바뀌는 그래픽 4장 */
  graphics: [
    { src: "/images/pica/graphic-1.png", alt: { ko: "Light", en: "Light" } },
    { src: "/images/pica/graphic-2.png", alt: { ko: "Leisure", en: "Leisure" } },
    { src: "/images/pica/graphic-3.png", alt: { ko: "My Place", en: "My Place" } },
    { src: "/images/pica/graphic-4.png", alt: { ko: "Wandering", en: "Wandering" } },
  ] satisfies MediaItem[],

  /** 손잡이·체결·모서리 디테일 3장 (613×868) + Structure 설명 */
  details: [
    { src: "/images/pica/detail-1.jpg", ratio: "613/868", alt: { ko: "PICA 가방 손잡이 디테일", en: "PICA bag handle detail" } },
    { src: "/images/pica/detail-2.jpg", ratio: "613/868", alt: { ko: "봉을 끼워 체결하는 손", en: "Hands joining two poles" } },
    { src: "/images/pica/detail-3.jpg", ratio: "613/868", alt: { ko: "하늘을 배경으로 한 캐노피 모서리", en: "Canopy corner against the sky" } },
  ] satisfies MediaItem[],

  structure: {
    label: { ko: "Structure", en: "Structure" } satisfies L,
    text: {
      ko: "캐노피, 매트, 프레임으로 구성됩니다. 캐노피는 그늘을 만들고, 매트는 쉴 수 있는 자리이자 가방이 됩니다.",
      en: "PICA is made of a canopy, a mat and a frame. The canopy makes shade; the mat is a place to rest and also becomes the bag.",
    } satisfies L,
  },

  grass: {
    src: "/images/pica/grass-wide.jpg",
    hover: "/images/pica/grass-hover.jpg",
    ratio: "930/1068",
    alt: { ko: "그늘이 드리운 잔디", en: "Shade falling on the grass" },
  } satisfies MediaItem,

  core: {
    src: "/images/pica/core.jpg",
    hover: "/images/pica/core-hover.jpg",
    ratio: "930/1068",
    alt: { ko: "십자 조인트 코어 디테일", en: "Cross-joint core detail" },
  } satisfies MediaItem,

  person: {
    src: "/images/pica/person-edited.jpg",
    ratio: "1920/615",
    alt: { ko: "PICA 그늘 아래에서 책을 읽는 사람", en: "Reading in the shade of PICA" },
  } satisfies MediaItem,

  /** 스크롤되는 설치 일러스트 — x/y/w는 Figma 프레임(950×7469) 안의 위치 */
  setup: {
    video: "/videos/setup.mp4",
    poster: "/videos/setup-poster.jpg",
    frame: { width: 950, height: 7469 },
    steps: [
      { src: "/images/pica/setup/step-01.svg", x: 239.2, y: 419, w: 471.3, text: { ko: "돗자리를 펼칩니다.", en: "Unfold the picnic mat." }, still: { src: "/images/pica/setup/still-01.jpg", ratio: "1600/1050", w: 0.38, alt: { ko: "돗자리를 펼치기 전, 가방을 여는 모습", en: "The bag before it is opened" } } },
      { src: "/images/pica/setup/step-02.svg", x: 165.4, y: 997, w: 619, text: { ko: "양쪽 사이드 패널을 펼칩니다.", en: "Unfold both side panels." }, still: { src: "/images/pica/setup/still-02.jpg", ratio: "1600/1047", w: 0.47, alt: { ko: "가방 안의 봉과 설명서", en: "Poles and manual inside the bag" } } },
      { src: "/images/pica/setup/step-03.svg", x: 341.4, y: 1661.5, w: 266.8, text: { ko: "다리 봉을 먼저 연결합니다.", en: "Connect the leg poles first." }, still: { src: "/images/pica/setup/still-03.jpg", ratio: "2000/775", w: 0.7, alt: { ko: "다리 봉을 연결하는 손", en: "Connecting the leg poles" } } },
      { src: "/images/pica/setup/step-04.svg", x: 177.4, y: 2602.4, w: 594.9, text: { ko: "방향 표시에 맞춰 다리 봉을 십자 조인트에 끼웁니다.", en: "Insert the leg poles into the cross joint, following the direction markings." }, still: { src: "/images/pica/setup/still-04.jpg", ratio: "1200/1721", w: 0.37, alt: { ko: "봉을 십자 조인트에 끼우는 손", en: "Inserting a pole into the cross joint" } } },
      { src: "/images/pica/setup/step-05.svg", x: 203.2, y: 3502.5, w: 543.2, text: { ko: "후방 지지봉을 조인트 뒤쪽에 끼웁니다.", en: "Insert the rear support pole\ninto the back of the joint." }, still: { src: "/images/pica/setup/still-05.jpg", ratio: "1600/926", w: 0.68, alt: { ko: "다리를 세우는 모습", en: "Setting up the legs on the mat" } } },
      { src: "/images/pica/setup/step-06.svg", x: 83.7, y: 4304.2, w: 782.3, text: { ko: "표시된 방향으로 상단 봉을 조인트에 끼웁니다.", en: "Insert the upper poles into the\njoint in the indicated direction." }, still: { src: "/images/pica/setup/still-06.jpg", ratio: "1800/1001", w: 0.78, alt: { ko: "상단 봉을 조인트에 끼우는 모습", en: "Fitting the upper poles to the joint" } } },
      { src: "/images/pica/setup/step-07.svg", x: 83.7, y: 5423.5, w: 782.3, text: { ko: "캐노피를 봉에 끼운 뒤 자석으로 고정합니다.", en: "Slide the canopy onto the poles,\nthen secure it with the magnets." }, still: { src: "/images/pica/setup/still-07.jpg", ratio: "1800/1001", w: 0.8, alt: { ko: "캐노피를 봉에 끼우는 손", en: "Sliding the canopy onto the poles" } } },
      { src: "/images/pica/setup/step-08.svg", x: 83.7, y: 6527.2, w: 782.3, text: { ko: "완성. 나만의 그늘에서 쉬어 가세요.", en: "All set.\nTake a break in your own shade." }, still: { src: "/images/pica/setup/still-08.jpg", ratio: "1600/1060", w: 0.68, alt: { ko: "PICA의 그늘에서 쉬는 모습", en: "Resting in the shade of PICA" } } },
    ] satisfies {
      src: string;
      x: number;
      y: number;
      w: number;
      text: L;
      /** 일러스트에 마우스를 올리면 커서 오른쪽을 따라다니는 스틸컷. w는 화면 폭 60% 대비 비율 */
      still: { src: string; ratio: string; w: number; alt: L };
    }[],
  },

  /** 설명서 읽는 뒷모습 — 전체 폭 */
  manual: {
    src: "/images/pica/manual.jpg",
    ratio: "1978/1113",
    alt: { ko: "가방 안의 봉과 설명서를 보는 모습", en: "Looking over the poles and manual inside the bag" },
  } satisfies MediaItem,

  /** 이동 장면 2장 (613×655 / 1247×655) */
  move: [
    { src: "/images/pica/move-1.jpg", ratio: "613/655", alt: { ko: "PICA 가방을 들고 서 있는 모습", en: "Standing with the PICA bag" } },
    { src: "/images/pica/move-2.jpg", ratio: "1247/655", alt: { ko: "강가에서 PICA 가방을 들고 이동하는 모습", en: "Carrying the PICA bag along the riverside" } },
  ] satisfies MediaItem[],

  /** 설치 영상 다음 2장 (613×926 / 1236×696) */
  after: [
    { src: "/images/pica/after-1.jpg", ratio: "613/926", alt: { ko: "PICA 가방을 들고 지나가는 모습", en: "Passing by with the PICA bag" } },
    { src: "/images/pica/after-2.jpg", ratio: "1236/696", alt: { ko: "설명서 그래픽과 십자 조인트 코어", en: "Instruction graphics and the cross-joint core" } },
  ] satisfies MediaItem[],
};
