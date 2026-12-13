import type { L } from "@/lib/i18n";
import type { MediaItem } from "@/lib/media";

/**
 * INFO 오버레이 콘텐츠 — Figma "Slide 16:9 - 16" (node 1756:14529) 기준
 * 영문 이름 표기는 확인 후 수정해 주세요.
 */
export const info = {
  title: "PICA",

  labels: {
    designer: "DESIGNER",
    contact: "CONTACT",
    thanks: "SPECIAL THANKS",
    course: "COURSE",
  },

  /** 팀 소개 위 한 줄 — 함께한 작업. 아래 role 에는 각자 맡은 것만 적습니다 */
  teamNote: {
    ko: "리서치, 컨셉, 구조 설계, 베리에이션, 목업까지 셋이 함께했습니다.",
    en: "Research, concept, structure, variations and mock-ups were done by all three of us.",
  } satisfies L,

  designers: [
    {
      name: { ko: "강한별", en: "Hanbyeol Kang" },
      title: "Industrial Designer",
      role: {
        ko: "가방, 그래픽·데칼",
        en: "Bag, graphics & decals",
      },
      instagram: "@starrrr_h",
      email: "remon5766@gmail.com",
    },
    {
      name: { ko: "김정재", en: "Jeongjae Kim" },
      title: "Industrial Designer",
      role: {
        ko: "코어 디자인, 모델링",
        en: "Core design, modelling",
      },
      instagram: "@jjae.1_9",
      email: "jjraphael0109@gmail.com",
    },
    {
      name: { ko: "장민수", en: "Minsu Jang" },
      title: "Industrial Designer",
      role: {
        ko: "촬영, 아카이브·웹, 3D 프린팅",
        en: "Photography, archive & web, 3D printing",
      },
      instagram: "@mamins_00",
      email: "ms7563113@gmail.com",
    },
  ] satisfies { name: L; title: string; role: L; instagram: string; email: string }[],

  thanks: [
    { name: { ko: "김성미", en: "KIM SUNGMI" }, role: { ko: "제봉", en: "Sewing" } },
    { name: { ko: "고건녕", en: "KYLE KO" }, role: { ko: "실크스크린", en: "Silkscreen" } },
    { name: { ko: "임수미", en: "LIM SUMI" }, role: { ko: "모델, 촬영 도움", en: "Model\nPhoto Assistant" } },
  ] satisfies { name: L; role: L }[],

  /** 한글 페이지에서도 영어로 유지 */
  course: {
    ko: "Product Form Factor Studio (2) Hongik University Industrial Design Fall 2026",
    en: "Product Form Factor Studio (2) Hongik University Industrial Design Fall 2026",
  } satisfies L,

  /** 팀 사진 — 원본을 public/images/info-team.jpg 로 교체하면 선명해집니다 */
  photo: {
    src: "/images/info-team.jpg",
    ratio: "1925/1283",
    alt: { ko: "PICA 팀 세 명의 단체 사진", en: "Group photo of the three PICA team members" },
  } satisfies MediaItem,
};
