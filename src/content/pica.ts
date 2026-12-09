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

  tripod: {
    src: "/images/pica/tripod.jpg",
    ratio: "1531/734",
    alt: { ko: "삼각 다리를 세우는 손", en: "Hands setting up the tripod legs" },
  } satisfies MediaItem,

  grass: {
    src: "/images/pica/grass-wide.jpg",
    ratio: "930/1068",
    alt: { ko: "그늘이 드리운 잔디", en: "Shade falling on the grass" },
  } satisfies MediaItem,

  core: {
    src: "/images/pica/core.jpg",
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
      { src: "/images/pica/setup/step-01.svg", x: 239.2, y: 419, w: 471.3, text: { ko: "돗자리를 펼칩니다.", en: "Unfold the picnic mat." } },
      { src: "/images/pica/setup/step-02.svg", x: 165.4, y: 997, w: 619, text: { ko: "양쪽 사이드 패널을 펼칩니다.", en: "Unfold both side panels." } },
      { src: "/images/pica/setup/step-03.svg", x: 341.4, y: 1661.5, w: 266.8, text: { ko: "다리 봉을 먼저 연결합니다.", en: "Connect the leg poles first." } },
      { src: "/images/pica/setup/step-04.svg", x: 177.4, y: 2602.4, w: 594.9, text: { ko: "방향 표시에 맞춰 다리 봉을 십자 조인트에 끼웁니다.", en: "Insert the leg poles into the cross joint, following the direction markings." } },
      { src: "/images/pica/setup/step-05.svg", x: 203.2, y: 3502.5, w: 543.2, text: { ko: "후방 지지봉을 조인트 뒤쪽에 끼웁니다.", en: "Insert the rear support pole into the back of the joint." } },
      { src: "/images/pica/setup/step-06.svg", x: 83.7, y: 4304.2, w: 782.3, text: { ko: "표시된 방향으로 상단 봉을 조인트에 끼웁니다.", en: "Insert the upper poles into the joint in the indicated direction." } },
      { src: "/images/pica/setup/step-07.svg", x: 83.7, y: 5423.5, w: 782.3, text: { ko: "캐노피를 봉에 끼운 뒤 자석으로 고정합니다.", en: "Slide the canopy onto the poles, then secure it with the magnets." } },
      { src: "/images/pica/setup/step-08.svg", x: 83.7, y: 6527.2, w: 782.3, text: { ko: "완성. 나만의 그늘에서 쉬어 가세요.", en: "All set. Take a break in your own shade." } },
    ] satisfies { src: string; x: number; y: number; w: number; text: L }[],
  },
};
