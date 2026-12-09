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

  designers: [
    {
      name: { ko: "강한별", en: "Hanbyeol Kang" },
      title: "Industrial Designer",
      role: {
        ko: "형태 시각화, 구조 설계, 베리에이션, 프로토타이핑",
        en: "Form visualisation, structural design, variations, prototyping",
      },
      instagram: "@starrrr_h",
      email: "strongstar@gmail.com",
    },
    {
      name: { ko: "김정재", en: "Jeongjae Kim" },
      title: "Industrial Designer",
      role: {
        ko: "프로토타이핑, 디자인 구체화, 렌더링, 디테일 개선, 부자재 검토",
        en: "Prototyping, design development, rendering, detailing, hardware",
      },
      instagram: "@jjae.1_9",
      email: "jjae@gmail.com",
    },
    {
      name: { ko: "장민수", en: "Minsu Jang" },
      title: "Industrial Designer",
      role: {
        ko: "촬영, 컨셉 기획, 방향 설정, 3D 프린팅, 원단 발품, 웹",
        en: "Photography, concept, direction, 3D printing, fabric sourcing, web",
      },
      instagram: "@mamins_00",
      email: "ms7563113@gmail.com",
    },
  ] satisfies { name: L; title: string; role: L; instagram: string; email: string }[],

  thanks: [
    { name: { ko: "김성미", en: "KIM SUNGMI" }, role: { ko: "제봉", en: "Quilting" } },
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
