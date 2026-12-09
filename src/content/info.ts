import type { L } from "@/lib/i18n";

/** INFO 오버레이 콘텐츠 */
export const info = {
  about: {
    ko: "PICA는 홍익대학교 산업디자인 제품폼펙터스튜디오(2)에서 진행한 프로젝트입니다. 작동하는 제품을 목표로, 리서치부터 프로토타입, 브랜딩과 촬영까지 세 명이 함께 만들었습니다.",
    en: "PICA is a project from Product Form Factor Studio (2), Hongik University Industrial Design. Aiming for a working product, three of us made it together — from research and prototypes to branding and photography.",
  } satisfies L,

  // 이름 영문 표기는 확인 후 수정해 주세요
  designers: [
    {
      name: { ko: "강한별", en: "Hanbyeol Kang" },
      role: {
        ko: "형태 시각화, 구조 설계, 베리에이션, 프로토타이핑",
        en: "Form visualisation, structural design, variations, prototyping",
      },
      contact: "",
    },
    {
      name: { ko: "김정재", en: "Jeongjae Kim" },
      role: {
        ko: "프로토타이핑, 디자인 구체화, 렌더링, 디테일 개선, 부자재 검토",
        en: "Prototyping, design development, rendering, detailing, hardware",
      },
      contact: "",
    },
    {
      name: { ko: "장민수", en: "Minsu Jang" },
      role: {
        ko: "촬영, 컨셉 기획, 방향 설정, 3D 프린팅, 원단 발품, 웹",
        en: "Photography, concept, direction, 3D printing, fabric sourcing, web",
      },
      contact: "",
    },
  ] satisfies { name: L; role: L; contact: string }[],

  course: {
    ko: "제품폼펙터스튜디오(2)\n홍익대학교 산업디자인\n2026 가을",
    en: "Product Form Factor Studio (2)\nHongik University Industrial Design\nFall 2026",
  } satisfies L,
};
