import type { L } from "@/lib/i18n";
import type { MediaItem } from "@/lib/media";
import media from "./archive-media.json";

const generated = media as Record<string, MediaItem[]>;

/**
 * ARCHIVE 콘텐츠 — 디자인 과정을 5개 챕터로 나눠 위에서 아래로 읽는 구조
 * - id: 이미지 폴더 이름으로도 씁니다 → public/images/archive/<id>/01.jpg ...
 * - 항목 순서를 바꾸려면 chapters 안의 ids 배열 순서만 바꾸면 됩니다.
 */

/** 상세 화면의 사진 한 칸 — 수치는 Figma 1920px 캔버스 값(px) */
export type LayoutTile = {
  /** media 번호 (0부터) */
  k: number;
  /** 칸(프레임)의 가로·세로 */
  w: number;
  h: number;
  /** 칸 안에서 사진이 놓이는 위치와 크기 (프레임 왼쪽 위 기준). 칸보다 크면 잘려 보입니다. 생략하면 칸을 꽉 채움 */
  box?: [x: number, y: number, w: number, h: number];
  /** 칸 배경색 (검은 매트 등) */
  bg?: string;
};
/** 한 줄에 놓이는 칸들. gap = 칸 사이 간격, top = 윗줄과의 간격 (px) */
export type LayoutRow = {
  top: number;
  gap: number;
  tiles: LayoutTile[];
  /** 칸 너비 비율을 직접 지정 (한 줄에 타일이 모자랄 때 빈 칸을 남기려고 씀) */
  cols?: string;
};

export type ArchiveEntry = {
  id: string;
  title: L;
  /** 제목 아래의 짧은 정보 (재료, 방식 등) */
  meta: L;
  date: string;
  /** "Label / 내용" 형태의 개요 줄들 (라벨은 굵게) */
  facts?: { label: string; text: L }[];
  /** 문단. 한 문단 안의 줄바꿈은 \n */
  body?: L[];
  /** 인사이트 / 문제점 같은 bullet */
  notes?: { label: L; items: L[] };
  media: MediaItem[];
  /** 보드(메인)에 보여줄 대표 사진의 media 번호(0부터). 비우면 전부. 상세 화면에는 항상 전부 나옵니다 */
  board?: number[];
  /** 보드에서 플립북 타일이 보여줄 정지 프레임 번호(0부터). 보드에서는 움직이지 않고 이 한 장만 보입니다 */
  boardStill?: number;
  /** 플립북 한 장이 머무는 시간(ms). 기본 150 — 클수록 느림 */
  flipMs?: number;
  /** 플립북 정지 프레임 뒤에 깔리는 색 (기본 검정 — 흰 문서용). 밝은 배경 렌더는 배경색에 맞추고, 사진처럼 칸을 꽉 채우려면 "none" */
  boardMatte?: string;
  /** 보드 썸네일(3:2)로 자를 때의 기준 위치. media 번호 → CSS object-position. 세로 사진에서 제품이 잘릴 때 씀 */
  boardFocus?: Record<number, string>;
  /** 상세 화면 사진 배치를 직접 지정 (Figma 시안대로). 없으면 가로 사진은 꽉 차게, 세로 사진은 둘씩 자동 배치 */
  layout?: LayoutRow[];
};

const img = (id: string, n: number, ratio = "3/2"): MediaItem => ({
  src: `/images/archive/${id}/${String(n).padStart(2, "0")}.jpg`,
  ratio,
});

/**
 * 사진이 있으면(npm run archive 로 만든 archive-media.json) 실제 사진과 비율을, 없으면 자리표시를 씁니다.
 * count / ratio 는 자리표시일 때만 쓰입니다.
 */
const imgs = (id: string, count: number, ratio = "3/2"): MediaItem[] =>
  generated[id]?.length ? generated[id] : Array.from({ length: count }, (_, i) => img(id, i + 1, ratio));

export const archive: ArchiveEntry[] = [
  {
    id: "common-ground",
    title: { ko: "공통의 경험", en: "Our Common Ground" },
    meta: { ko: "주제 선정", en: "Topic" },
    date: "2026.09",
    body: [
      {
        ko: "팀원 모두가 가진 야외 피크닉 경험을 바탕으로 피크닉 아웃도어 제품을 주제로 정했다. 해 질 무렵 한강에 자리를 펴고, 음악을 틀고, 노을을 보며 머무르던 시간에서 출발했다.",
        en: "Drawing on the outdoor picnic experiences we all shared, we chose picnic outdoor gear as our topic — starting from evenings on the Han River, sitting on a mat, music on, watching the sunset.",
      },
    ],
    // 0 콜라주 사진, 1 영상 (소리 포함 — 상세 화면에서 재생)
    media: imgs("common-ground", 2),
    board: [0],
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 703 }] },
      { top: 34, gap: 0, cols: "576fr 592fr", tiles: [{ k: 1, w: 576, h: 432 }] },
    ],
  },
  {
    id: "interview",
    title: { ko: "어린이대공원 인터뷰", en: "Field Interview, Children's Grand Park" },
    meta: { ko: "1–2인 피크니커 30팀", en: "30 solo / duo picnickers" },
    date: "2026.09.19",
    facts: [
      {
        label: "Survey Overview",
        text: { ko: "어린이대공원 현장 조사 및 인터뷰", en: "Field research and interviews at Children's Grand Park" },
      },
      {
        label: "Purpose",
        text: {
          ko: "주요 사용자층 파악 및 피크닉 중 불편 사항 조사",
          en: "Identify the main user group and investigate discomforts during picnics",
        },
      },
      {
        label: "Participants",
        text: { ko: "1~2인 피크닉 이용객 총 30팀", en: "30 groups of solo or duo picnickers" },
      },
      {
        label: "Period",
        text: { ko: "2026.09.19 14:00–16:00 / 17:00–18:00", en: "2026.09.19 14:00–16:00 / 17:00–18:00" },
      },
      {
        label: "Method",
        text: { ko: "1~2인 피크닉 이용객 대상 온라인 및 대면 설문", en: "Online and in-person surveys of solo or duo picnickers" },
      },
    ],
    body: [
      {
        ko: "01 어린이대공원 내 1~2인 피크닉 이용객 30팀 인터뷰 진행\n02 그늘막의 필요성, 디자인 선호도 및 조립 편의성에 대한 요구 파악\n03 인터뷰 결과를 바탕으로 제품 및 브랜딩 방향 구체화",
        en: "01 Interviewed 30 groups of solo or duo picnickers in Children's Grand Park\n02 Identified the need for shade, design preferences and demand for easy assembly\n03 Defined the product and branding direction from the interview findings",
      },
    ],
    media: imgs("interview", 3),
    // 보드(메인)에 올리는 대표 사진: 풍경 / 인터뷰하는 모습 / 인터뷰지 한 장 (번호는 npm run archive 출력 순서, 0부터)
    board: [5, 1, 8],
    boardStill: 15,
    // 상세 화면 배치 — Figma 시안 (사진 번호: 0 스크린샷, 1 DSC02796, 4 DSC02807, 5 DSC02876, 7 DSC02889, 8 인터뷰지 플립북)
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 1, w: 1168, h: 711, box: [-41, -104, 1378, 919] }] },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 8, w: 576, h: 761, box: [49, 43, 478, 676], bg: "#000" },
          { k: 4, w: 576, h: 761, box: [-63, -383, 852, 1278], bg: "#000" },
        ],
      },
      {
        top: 60,
        gap: 20,
        tiles: [
          { k: 0, w: 455, h: 523, box: [-123, 0, 701, 524], bg: "#959595" },
          { k: 5, w: 693, h: 523, box: [-46, 0, 784, 523], bg: "#959595" },
        ],
      },
      { top: 30, gap: 0, tiles: [{ k: 7, w: 1168, h: 509, box: [0, -135, 1168, 778] }] },
    ],
  },
  {
    id: "softmock-up",
    title: { ko: "소프트 목업", en: "Soft Mock-up" },
    meta: { ko: "철사, 트레이싱지", en: "Wire, tracing paper" },
    date: "2026.09.22",
    facts: [
      { label: "Material", text: { ko: "철사, 트레이싱지", en: "Wire, tracing paper" } },
      { label: "Purpose", text: { ko: "목업을 만들어 제품의 형태와 작동 방식 검토", en: "Built a mock-up to review the product's form and how it works" } },
    ],
    media: imgs("softmock-up", 5),
    // 보드(메인)에 올리는 사진 5장 (번호는 npm run archive 출력 순서, 0부터)
    board: [0, 5, 8, 9, 11],
    // 상세 화면 배치 (사진 번호는 파일 이름순: 0 DSC02963 … 11 DSC03105)
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 2, w: 576, h: 864 }, { k: 6, w: 576, h: 864 }] },
      { top: 34, gap: 16, tiles: [{ k: 1, w: 576, h: 384 }, { k: 3, w: 576, h: 384 }] },
      { top: 34, gap: 16, tiles: [{ k: 4, w: 576, h: 864 }, { k: 7, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 5, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 8, w: 576, h: 384 }, { k: 9, w: 576, h: 384 }] },
      { top: 34, gap: 16, tiles: [{ k: 10, w: 576, h: 384 }, { k: 11, w: 576, h: 384 }] },
    ],
  },
  {
    id: "consult",
    title: { ko: "1차 자문", en: "First Consultation, Euljiro" },
    meta: { ko: "을지로, 파이프 절곡 견적", en: "Euljiro, pipe bending quote" },
    date: "2026.09.23",
    facts: [
      {
        label: "Purpose",
        text: {
          ko: "실제 가공의 제약과 가공 방식을 알아보기 위해 을지로 방문",
          en: "Visited Euljiro to learn the limits and methods of real fabrication",
        },
      },
      {
        label: "Purchase",
        text: {
          ko: "샘플 알루미늄 파이프 (지름 16mm, 12mm) 각 1개",
          en: "One sample aluminium pipe each (16mm and 12mm)",
        },
      },
      { label: "Quote", text: { ko: "파이프 절곡 견적", en: "Pipe bending estimate" } },
    ],
    body: [
      {
        ko: "01 알루미늄 파이프는 3m 단위로 판매\n02 무게 비교 및 샘플 제작을 위해 Ø16mm(5,000원), Ø12mm(4,000원) 각 1개씩 구매\n03 ㄱ자·ㄷ자 벤딩은 한 번에 가공 가능하며, 3차원 벤딩이나 각도에 따라 여분의 소재 필요\n04 방문 업체에서는 열처리되지 않은 알루미늄 파이프만 벤딩 가능\n05 스테인리스 파이프와 환봉도 비교했으나 알루미늄에 비해 다소 무거웠음",
        en: "01 Aluminium pipe is sold in 3m lengths\n02 Bought one each of Ø16mm (5,000 KRW) and Ø12mm (4,000 KRW) to compare weight and make samples\n03 L- and U-shaped bends can be done in one go; 3D bends or certain angles need spare material\n04 The shop we visited can only bend aluminium pipe that has not been heat-treated\n05 We also compared stainless steel pipe and round bar, but they were heavier than aluminium",
      },
    ],
    media: imgs("consult", 2),
    // 보드(메인)에는 1장만 (가로로 잘라 보여줌)
    board: [1, 0],
    // 상세 화면 배치 (0 DSC03136, 1 DSC03139, 2 DSC03144, 3 IMG_2642 메모)
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 1, w: 576, h: 864 }, { k: 2, w: 576, h: 864 }] },
      { top: 34, gap: 16, tiles: [{ k: 0, w: 576, h: 864 }, { k: 3, w: 576, h: 768 }] },
    ],
  },
  {
    id: "joint-workshop",
    title: { ko: "조인트 워크숍", en: "Joint Workshop" },
    meta: { ko: "쇼크 코드 연결구조, 조인트 디자인 발산", en: "Shock cord structure, joint ideas" },
    date: "2026.09.30",
    facts: [
      { label: "Study", text: { ko: "쇼크 코드로 파이프를 연결하는 구조 검토", en: "Reviewed a structure that connects pipes with shock cord" } },
      { label: "Workshop", text: { ko: "팀원 각자가 구상한 조인트의 형태와 연결 방식을 공유하고 비교함", en: "Shared and compared the joint forms and connection methods each member came up with" } },
    ],
    media: imgs("joint-workshop", 4),
    board: [0, 2, 1],
    // 사진 번호: 0 DSC03178, 1 DSC03181, 2 DSC03192, 3 DSC03200
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 1, w: 1168, h: 779 }] },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 0, w: 378, h: 567 },
          { k: 2, w: 378, h: 567 },
          { k: 3, w: 378, h: 567 },
        ],
      },
    ],
  },
  {
    id: "proto-00",
    title: { ko: "0호기", en: "No. 0" },
    meta: { ko: "신문지, 알루미늄 파이프, 테이프, 낚싯줄", en: "Newspaper, aluminium pipe, tape, fishing line" },
    date: "2026.09.30",
    facts: [
      { label: "Material", text: { ko: "신문지, 알루미늄 파이프, 테이프, 낚싯줄", en: "Newspaper, aluminium pipe, tape, fishing line" } },
    ],
    body: [
      {
        ko: "01 실물 크기로 목업을 제작해 각 부분의 크기와 비례를 비교함\n02 목업을 직접 사용하며 불편한 점이 있는지 살펴봄",
        en: "01 Built a full-size mock-up to compare the size and proportion of each part\n02 Used the mock-up ourselves to look for anything uncomfortable",
      },
    ],
    media: imgs("proto-00", 4),
    board: [0], // 보드에는 1장만 (상세 화면에는 4장 모두)
    // 사진 번호: 0 DSC03229, 1 DSC03233, 2 DSC03242, 3 DSC03258
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 779 }] },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 1, w: 378, h: 567 },
          { k: 2, w: 378, h: 567 },
          { k: 3, w: 378, h: 567 },
        ],
      },
    ],
  },
  {
    id: "joint-test",
    title: { ko: "관절부 테스트", en: "Joint Test" },
    meta: { ko: "도면, 스케치, 부품 조립", en: "Drawings, sketches, assembling parts" },
    date: "2026.10.03 – 10.07",
    facts: [
      { label: "Purpose", text: { ko: "조인트의 결합 상태와 강도 확인", en: "Check the fit and strength of the joints" } },
      { label: "Method", text: { ko: "도면과 스케치로 구조를 검토한 뒤 3D 프린팅한 조인트와 알루미늄 파이프를 조립함", en: "Reviewed the structure in drawings and sketches, then assembled 3D-printed joints with aluminium pipe" } },
    ],
    body: [
      {
        ko: "01 육각 조인트가 헐거워 사각형과 오각형 단면을 대안으로 검토함\n02 굽힌 부분이 기울어져 직각을 유지하는 지지대를 추가하고 파이프 벤딩을 테스트함\n03 연결부가 부러져 두께를 늘리거나 내부에 황동봉을 넣는 방안을 검토함\n04 쇼크 코드 연결부가 너무 빡빡해 공차를 0.2 mm에서 0.5 mm로 늘림",
        en: "01 The hexagonal joint was loose, so we considered square and pentagonal sections instead\n02 The bent part leaned, so we added a support to hold a right angle and tested pipe bending\n03 The connection snapped, so we considered making it thicker or inserting a brass rod\n04 The shock cord connection was too tight, so we increased the tolerance from 0.2 mm to 0.5 mm",
      },
    ],
    media: imgs("joint-test", 4),
    // 보드(메인)에는 부품 사진 1장 (번호는 npm run archive 출력 순서, 0부터)
    board: [1],
    // 0 도면, 1 DSC03330 부품, 2 DSC03355 조립, 3 DSC03362 파이프, 4 DSC03639 조인트, 5 스케치 띠, 6 Rhino, 7 스케치, 8 스케치
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 657 }] },
      { top: 34, gap: 0, tiles: [{ k: 5, w: 1168, h: 186 }] },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 6, w: 576, h: 605 },
          { k: 8, w: 576, h: 405 },
        ],
      },
      { top: 34, gap: 0, tiles: [{ k: 7, w: 1168, h: 746 }] },
      { top: 34, gap: 0, tiles: [{ k: 1, w: 1168, h: 657 }] },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 2, w: 378, h: 567 },
          { k: 3, w: 378, h: 567 },
          { k: 4, w: 378, h: 567 },
        ],
      },
    ],
  },
  {
    id: "proto-01",
    title: { ko: "1호기", en: "No. 1" },
    meta: { ko: "알루미늄 파이프, PLA, 폴리에스터 옥스퍼드", en: "Aluminium pipe, PLA, polyester oxford" },
    date: "2026.10.03 – 10.07",
    facts: [
      { label: "Purpose", text: { ko: "접고 펼 수 있는 실물 크기의 프로토타입 제작", en: "Build a full-size prototype that folds and unfolds" } },
      { label: "Assembly", text: { ko: "연결부가 뻑뻑하고 파이프 수가 많아 중앙과 하단 중 어디부터 조립해야 할지 알기 어려웠음", en: "The connections were stiff, and with so many pipes it was hard to tell whether to start from the centre or the base" } },
    ],
    body: [
      {
        ko: "01 차양막이 아래로 처져 길이를 1,100 mm에서 700 mm로 줄임\n02 전체 비례에 맞춰 하단 길이를 1,350 mm에서 900 mm로 줄이고 캐노피 조인트 각도를 95°로 조정함\n03 원단이 팽팽하게 펴지도록 X자 지지대를 추가하고 프레임이 바깥쪽으로 벌어지게 설계함",
        en: "01 The canopy sagged, so we shortened it from 1,100 mm to 700 mm\n02 To match the overall proportion, we shortened the base from 1,350 mm to 900 mm and set the canopy joint angle to 95°\n03 Added an X-shaped support and angled the frame outward so the fabric stays taut",
      },
    ],
    media: imgs("proto-01", 3),
    // 보드(메인)에는 1장만 — 목업 사진 (번호는 npm run archive 출력 순서, 0부터)
    board: [3],
    // 0 DSC03289, 1 DSC03292, 2 DSC03320, 3 DSC03643 목업, 4 Frame 12, 5 KakaoTalk 사진
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 576, h: 864 }, { k: 1, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 2, w: 1168, h: 779 }] },
      { top: 34, gap: 0, tiles: [{ k: 3, w: 1168, h: 781 }] },
      { top: 34, gap: 16, tiles: [{ k: 4, w: 576, h: 768 }, { k: 5, w: 576, h: 768 }] },
    ],
  },
  {
    id: "proto-02",
    title: { ko: "2호기", en: "No. 2" },
    meta: { ko: "알루미늄 파이프, 3D 프린팅", en: "Aluminium pipe, 3D printing" },
    date: "2026.10.11",
    facts: [
      { label: "Purpose", text: { ko: "1호기의 비례와 지지 구조 조정", en: "Adjust the proportions and support structure of No. 1" } },
    ],
    body: [
      {
        ko: "01 비례와 지지 구조를 바꾼 뒤에도 구조가 여전히 불안정했음\n02 3D 프린팅으로 제작한 절곡부가 하중을 견디지 못함\n03 스케치 단계로 돌아가 전체 형태와 지지 방식을 다시 검토함",
        en: "01 The structure was still unstable after changing the proportions and supports\n02 The 3D-printed bends could not take the load\n03 We went back to sketching to rethink the overall form and support method",
      },
    ],
    media: imgs("proto-02", 1, "3/2"),
    layout: [{ top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 814 }] }],
  },
  {
    id: "proto-03",
    title: { ko: "3호기", en: "No. 3" },
    meta: { ko: "나무 각재, 원단, 나사 — 1/2 목업", en: "Timber, fabric, screws — 1/2 mock-up" },
    date: "2026.10.13",
    facts: [
      { label: "Focus", text: { ko: "구조적 안정성을 우선해 형태와 관절부 검토", en: "Review the form and joints with structural stability first" } },
      { label: "Material", text: { ko: "목재 각재, 원단, 나사", en: "Timber battens, fabric, screws" } },
    ],
    body: [
      {
        ko: "01 새로 그린 스케치를 기존 안과 비교해 형태를 정함\n02 선택한 안을 1:2 축척의 목재 목업으로 제작해 전체 비례와 관절부 구조를 확인함",
        en: "01 Chose the form by comparing new sketches with the existing design\n02 Built the chosen design as a 1:2 timber mock-up to check overall proportions and joint structure",
      },
    ],
    media: imgs("proto-03", 2),
    // 보드(메인)에는 3장 (번호는 npm run archive 출력 순서, 0부터)
    board: [3, 5, 6],
    // 0 스케치 베리에이션, 1 DSC03686, 2 DSC03732, 3 DSC04658, 4 DSC04663, 5 Frame 9, 6 Frame 12
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 576, h: 768 }, { k: 5, w: 576, h: 768 }] },
      { top: 34, gap: 0, tiles: [{ k: 3, w: 1168, h: 779 }] },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 4, w: 576, h: 768, box: [0, -48, 576, 864] },
          { k: 6, w: 576, h: 768 },
        ],
      },
      { top: 34, gap: 16, tiles: [{ k: 1, w: 576, h: 864 }, { k: 2, w: 576, h: 864 }] },
    ],
  },
  {
    id: "proto-04",
    title: { ko: "4호기", en: "No. 4" },
    meta: { ko: "알루미늄 파이프, 3D 프린팅, 테이프, 볼트, 너트, 각목", en: "Aluminium pipe, 3D printing, tape, bolts, nuts, timber" },
    date: "2026.10.14",
    facts: [
      { label: "Focus", text: { ko: "3호기의 안정성을 유지하면서 자연적인 무드를 디자인에 녹여냄", en: "Keep the stability of No. 3 while working a natural mood into the design" } },
      { label: "Material", text: { ko: "알루미늄 파이프, 3D 프린팅 부품, 테이프, 볼트, 너트, 각재", en: "Aluminium pipe, 3D-printed parts, tape, bolts, nuts, timber battens" } },
    ],
    body: [
      {
        ko: "01 구조는 안정적이었으나 조립 과정이 복잡해 사용하기 불편했음\n02 사용 후 부품을 수납할 구조가 마련되지 않았음",
        en: "01 The structure was stable, but the complicated assembly made it inconvenient to use\n02 There was no structure for storing the parts after use",
      },
    ],
    media: imgs("proto-04", 2),
    // 보드(메인)에는 3장 (번호는 npm run archive 출력 순서, 0부터)
    board: [4, 3, 2],
    // 0 DSC03858, 1 DSC03859, 2 DSC03928 1, 3 DSC04827, 4 Group 677 1
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 576, h: 864 }, { k: 1, w: 576, h: 864 }] },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 2, w: 576, h: 864, box: [-12, 0, 601, 864], bg: "#000" },
          { k: 3, w: 576, h: 864 },
        ],
      },
      { top: 34, gap: 0, tiles: [{ k: 4, w: 1168, h: 764 }] },
    ],
  },
  {
    id: "proto-05",
    title: { ko: "5호기", en: "No. 5" },
    meta: { ko: "알루미늄 파이프, 3D 프린팅, PC 트윌 30'S 원단, 신문지", en: "Aluminium pipe, 3D printing, PC twill 30'S fabric, newspaper" },
    date: "2026.10.15",
    facts: [
      { label: "Focus", text: { ko: "구조 단순화", en: "Simplify the structure" } },
      { label: "Material", text: { ko: "알루미늄 파이프, 3D 프린팅 부품, PC 트윌 30수 원단, 신문지", en: "Aluminium pipe, 3D-printed parts, PC twill 30s fabric, newspaper" } },
    ],
    body: [
      {
        ko: "01 삼각대 구조를 활용해서 구조적 안정성과 단순함을 겸비함\n02 십자형 조인트를 적용하고 조립 과정을 단계별로 살펴봄\n03 직접 조립한 뒤 구조의 안정성과 휴대성을 확인함",
        en: "01 A tripod structure gave us both structural stability and simplicity\n02 Applied a cross-shaped joint and examined the assembly step by step\n03 Assembled it ourselves to check stability and portability",
      },
    ],
    media: imgs("proto-05", 2),
    board: [3, 1],
    // 0 DSC04699, 1 DSC04703, 2 DSC04712, 3 Group 678 1
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 378, h: 567 }, { k: 1, w: 378, h: 567 }, { k: 2, w: 378, h: 567 }] },
      { top: 34, gap: 0, tiles: [{ k: 3, w: 1168, h: 764 }] },
    ],
  },
  {
    id: "proto-06",
    title: { ko: "6호기", en: "No. 6" },
    meta: { ko: "알루미늄 파이프, 3D 프린팅, PC 트윌 30'S 원단", en: "Aluminium pipe, 3D printing, PC twill 30'S fabric" },
    date: "2026.10.22",
    facts: [
      { label: "Focus", text: { ko: "조립 과정 간소화", en: "Streamline the assembly" } },
      { label: "Material", text: { ko: "알루미늄 파이프, 3D 프린팅 부품, PC 트윌 30수 원단", en: "Aluminium pipe, 3D-printed parts, PC twill 30s fabric" } },
    ],
    body: [
      {
        ko: "01 전체 형태는 어느 정도 정리됐으나 다리가 바깥쪽으로 벌어지는 문제가 남음\n02 돗자리의 비례와 부자재를 더 구체적으로 검토할 필요가 있었음",
        en: "01 The overall form was largely settled, but the legs still splayed outward\n02 The mat's proportions and hardware needed closer review",
      },
    ],
    media: imgs("proto-06", 2),
    board: [7, 0, 1],
    // 0 DSC04729, 1 DSC04754, 2 DSC04755, 3 DSC04788, 4 DSC04812, 5 DSC04864, 6 DSC04872, 7 Frame 2147227563
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 378, h: 567 }, { k: 1, w: 378, h: 567 }, { k: 2, w: 378, h: 567 }] },
      { top: 34, gap: 16, tiles: [{ k: 3, w: 378, h: 567 }, { k: 4, w: 378, h: 567 }, { k: 5, w: 378, h: 567 }] },
      { top: 34, gap: 0, tiles: [{ k: 6, w: 1168, h: 657 }] },
      { top: 34, gap: 0, tiles: [{ k: 7, w: 1168, h: 764 }] },
    ],
  },
  {
    id: "proto-07",
    title: { ko: "7호기", en: "No. 7" },
    meta: { ko: "코어 L자 베이어닛 마운트, 캐노피 자석 고정", en: "Core with L-shaped bayonet mount, magnetic canopy" },
    date: "2026.11.09 – 11.14",
    facts: [
      { label: "Focus", text: { ko: "중앙 코어의 형태와 캐노피 고정 방식 개선", en: "Improve the central core's form and the way the canopy is fixed" } },
      { label: "Test", text: { ko: "야외에서 자석의 고정력과 차양 효과 확인", en: "Check magnet holding strength and shading outdoors" } },
    ],
    body: [
      {
        ko: "01 중앙 코어를 다시 설계하고 후방 지지대를 L자형 베이어닛 마운트로 고정함\n02 프레임과 캐노피 안쪽에 자석을 넣어 두 부분이 서로 붙도록 함\n03 결합부의 공차를 조정하고 하단 길이를 줄임\n04 조인트를 세워 출력하면 적층면을 따라 부러져, 눕혀 출력해 강도를 높임",
        en: "01 Redesigned the central core and locked the rear support with an L-shaped bayonet mount\n02 Placed magnets inside the frame and the canopy so the two attach to each other\n03 Adjusted the tolerances at the connections and shortened the lower section\n04 Printed the joints lying flat for strength, as upright prints broke along the layer lines",
      },
    ],
    media: imgs("proto-07", 9),
    // 보드: 야외 테스트, 캐노피 결합부, 자석 고정
    board: [7, 1, 4],
    boardFocus: { 7: "50% 68%" },
    // 0 코어 모델링, 1–4 캐노피 자석 고정, 5 타공, 6 파이프 조립, 7·8 야외 테스트
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 618 }] },
      { top: 34, gap: 0, tiles: [{ k: 1, w: 1168, h: 657 }] },
      { top: 34, gap: 16, tiles: [{ k: 2, w: 576, h: 864 }, { k: 3, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 4, w: 1168, h: 876 }] },
      { top: 34, gap: 16, tiles: [{ k: 5, w: 576, h: 384 }, { k: 6, w: 576, h: 384 }] },
      { top: 34, gap: 16, tiles: [{ k: 7, w: 576, h: 768 }, { k: 8, w: 576, h: 768 }] },
    ],
  },
  {
    id: "midterm",
    title: { ko: "미드텀 아카이빙", en: "Midterm Archive" },
    meta: { ko: "", en: "" },
    date: "2026.10.29",
    media: imgs("midterm", 4),
    board: [0, 2],
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 657 }] },
      { top: 34, gap: 16, tiles: [{ k: 1, w: 576, h: 324 }, { k: 2, w: 576, h: 324 }] },
      { top: 34, gap: 0, cols: "576fr 592fr", tiles: [{ k: 3, w: 576, h: 1024 }] },
    ],
  },
  {
    id: "bag",
    title: { ko: "BAG TO MAT — 소재", en: "BAG TO MAT: Materials" },
    meta: { ko: "부자재, 내장재 테스트", en: "Hardware and inner materials" },
    date: "2026.11.04 – 11.10",
    facts: [
      { label: "Purpose", text: { ko: "돗자리를 가방으로 사용할 때 필요한 부자재와 충전재 검토", en: "Review the hardware and filling needed to use the mat as a bag" } },
    ],
    body: [
      {
        ko: "01 웨빙과 고리를 비교하고 스트랩을 달아 직접 메어 봄\n02 바닥의 냉기를 줄이고 푹신하게 앉을 수 있도록 돗자리 안에 PE 폼을 넣음\n03 가방의 크기가 커서, 휴대성이 불편하고, 처짐 문제로 예쁘지 않았음",
        en: "01 Compared webbing and hooks, attached straps and carried it ourselves\n02 Put PE foam inside the mat to reduce cold from the ground and make it soft to sit on\n03 The bag was large, so it was awkward to carry, and it sagged and didn't look good",
      },
    ],
    media: imgs("bag", 5),
    board: [0, 4],
    // 0 부자재, 1 스트랩 봉제, 2·3 착용, 4 PE 폼
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 576, h: 384 }, { k: 1, w: 576, h: 384 }] },
      { top: 34, gap: 16, tiles: [{ k: 2, w: 576, h: 384 }, { k: 3, w: 576, h: 384 }] },
      { top: 34, gap: 0, tiles: [{ k: 4, w: 1168, h: 657 }] },
    ],
  },
  {
    id: "bag-method",
    title: { ko: "BAG TO MAT — 구조", en: "BAG TO MAT: Folding" },
    meta: { ko: "접는 방식, 수납, 사용자 경험", en: "Folding, storage, user experience" },
    date: "2026.11.12 – 11.15",
    facts: [
      { label: "Purpose", text: { ko: "돗자리를 접어 가방으로 만드는 방식 검토", en: "Review ways of folding the mat into a bag" } },
    ],
    body: [
      {
        ko: "01 돗자리를 접는 순서와 손잡이 위치를 바꿔 가며 가방 형태를 비교함\n02 파이프를 넣는 방식에 따라 돗자리를 접고 펼 때 동작이 어떻게 달라지는지 살펴봄\n03 여러 안을 직접 사용해 보고 접고 펴는 동작이 가장 자연스러운 구조를 선택함",
        en: "01 Compared bag forms by changing the folding order and handle position\n02 Looked at how the way the pipes go in changes the motion of folding and unfolding\n03 Tried the options ourselves and chose the structure that folds and unfolds most naturally",
      },
    ],
    media: imgs("bag-method", 7),
    board: [6, 1],
    boardStill: 3,
    boardMatte: "none",
    flipMs: 450,
    // 0 파이프 수납, 1 스트랩·버클, 2–5 접는 방식 비교, 6 플립북(접고 펴기)
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 6, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 0, w: 576, h: 384 }, { k: 1, w: 576, h: 384 }] },
      { top: 34, gap: 16, tiles: [{ k: 2, w: 576, h: 384 }, { k: 3, w: 576, h: 384 }] },
      { top: 34, gap: 16, tiles: [{ k: 4, w: 576, h: 384 }, { k: 5, w: 576, h: 384 }] },
    ],
  },
  {
    id: "graphic",
    title: { ko: "BAG TO MAT — 그래픽", en: "BAG TO MAT: Graphics" },
    meta: { ko: "설치 설명서, 실크스크린", en: "Setup guide, silkscreen" },
    date: "2026.11.19 – 11.23",
    facts: [
      { label: "Purpose", text: { ko: "돗자리에 인쇄할 조립 안내 그래픽의 크기와 위치 결정", en: "Decide the size and position of the assembly guide graphics printed on the mat" } },
      { label: "Method", text: { ko: "실크스크린 인쇄", en: "Silkscreen printing" } },
    ],
    body: [
      {
        ko: "01 조립 안내를 여러 크기와 구성으로 출력해 돗자리 위에 놓고 비교함\n02 크기와 위치를 정한 뒤 노광과 세척을 거쳐 실크스크린 판을 제작함\n03 조립 순서를 담은 그림과 설명을 돗자리 원단에 인쇄함",
        en: "01 Printed the assembly guide in several sizes and layouts and compared them on the mat\n02 After fixing size and position, made the screens through exposure and washout\n03 Printed the assembly drawings and instructions onto the mat fabric",
      },
    ],
    media: imgs("graphic", 8),
    board: [6],
    // 0·1·2 설명서 배치 테스트, 3 노광, 4 세척, 5 원단 인쇄, 6·7 완성된 설명서
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 576, h: 384 }, { k: 1, w: 576, h: 384 }] },
      { top: 34, gap: 0, tiles: [{ k: 2, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 3, w: 576, h: 768 }, { k: 4, w: 576, h: 768 }] },
      { top: 34, gap: 0, tiles: [{ k: 5, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 6, w: 576, h: 384 }, { k: 7, w: 576, h: 384 }] },
    ],
  },
  {
    id: "cmf",
    title: { ko: "CMF 베리에이션", en: "CMF Variation" },
    meta: { ko: "컬러, 원단, 렌더링", en: "Colour, fabric, rendering" },
    date: "2026.11.23 – 11.24",
    facts: [
      { label: "Focus", text: { ko: "코어와 원단의 색상 조합 검토", en: "Review colour combinations of the core and fabric" } },
    ],
    body: [
      {
        ko: "01 키샷 내에서 컬러 베리에이션을 진행함\n02 어두운 색, 쑥 색 등을 고려했으나 캠핑용품의 이미지에서 벗어나지 못했음\n03 코어 색상을 먼저 정하고 원단을 맞춘 안과 원단을 기준으로 코어 색상을 맞춘 안을 비교함",
        en: "01 Ran colour variations in KeyShot\n02 Considered dark tones, mugwort green and others, but they still looked like camping gear\n03 Compared options that matched the fabric to a chosen core colour with options that matched the core to the fabric",
      },
    ],
    media: imgs("cmf", 7),
    // 0–4 띠 맛보기 렌더, 5 코어 컬러 플립북, 6 제품 렌더 플립북 (상세 화면은 플립북 두 개가 위)
    // 보드: 색이 들어간 정지 프레임 한 장 (상세 화면에서는 따다다닥 넘어감)
    board: [5],
    boardStill: 2,
    boardMatte: "none",
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 5, w: 1168, h: 878 }] },
      { top: 34, gap: 0, tiles: [{ k: 6, w: 1168, h: 700, box: [294, -127, 675, 900], bg: "#f1f1f1" }] },
      { top: 34, gap: 16, tiles: [{ k: 0, w: 576, h: 360 }, { k: 1, w: 576, h: 360 }] },
      { top: 16, gap: 16, tiles: [{ k: 2, w: 576, h: 360 }, { k: 3, w: 576, h: 360 }] },
      { top: 16, gap: 0, tiles: [{ k: 4, w: 1168, h: 730 }] },
    ],
  },
  {
    id: "final-mockup",
    title: { ko: "파이널 목업", en: "Final Mock-up" },
    meta: { ko: "도색, 파이프, 속지, 재단, 봉제", en: "Painting, pipes, inner sheet, cutting, sewing" },
    date: "2026.11.23 – 11.24",
    facts: [
      { label: "Fabric", text: { ko: "라이트 그레이 혼방 원단(폴리에스터 65%, 면 35%)", en: "Light grey blended fabric (65% polyester, 35% cotton)" } },
      { label: "Filling", text: { ko: "PE 폼, 심지", en: "PE foam, interfacing" } },
      { label: "Finish", text: { ko: "금속 부품 샌드블라스트 및 아노다이징", en: "Sandblasted and anodised metal parts" } },
    ],
    body: [
      {
        ko: "01 코어, 조인트 부분은 3D프린팅으로 제작 후, 사포질 및 도색을 진행함\n02 앉았을 때 푹신하도록 돗자리에 PE 폼을 넣고, 가방으로 접었을 때 형태가 유지되도록 심지를 덧댐\n03 금속 부품은 샌드블라스트와 아노다이징으로 균일한 무광 질감을 냄",
        en: "01 The core and joints were 3D-printed, then sanded and painted\n02 Put PE foam in the mat for a soft seat, and added interfacing so it holds its shape when folded into a bag\n03 Sandblasted and anodised the metal parts for an even matte finish",
      },
    ],
    media: imgs("final-mockup", 9),
    // 0–2 조인트 도색, 3 파이프, 4 속지, 5·6 재단, 7 완성된 돗자리, 8 재봉 영상
    board: [2],
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 576, h: 864 }, { k: 1, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 2, w: 1168, h: 779 }] },
      { top: 34, gap: 0, tiles: [{ k: 3, w: 1168, h: 622 }] },
      { top: 34, gap: 0, tiles: [{ k: 4, w: 1168, h: 526 }] },
      { top: 34, gap: 16, tiles: [{ k: 5, w: 576, h: 768 }, { k: 6, w: 576, h: 768 }] },
      { top: 34, gap: 0, cols: "576fr 592fr", tiles: [{ k: 8, w: 576, h: 1024 }] },
      { top: 34, gap: 0, tiles: [{ k: 7, w: 1168, h: 876 }] },
    ],
  },
  {
    id: "studio",
    title: { ko: "스튜디오 촬영", en: "Studio Shoot" },
    meta: { ko: "제품 단독, 디테일, 조립", en: "Product, details, assembly" },
    date: "2026.11.26",
    media: imgs("studio", 22),
    // 보드: 제품 단독(13), 누워서 읽기(04), 가방(01) — 번호는 0부터. 겹치는 컷은 _originals/archive/studio/_unused 로 옮겨 뺐음
    board: [13, 3, 0],
    layout: [
      {
        top: 0,
        gap: 16,
        tiles: [
          { k: 0, w: 576, h: 768, box: [-395, 0, 1365, 768] },
          { k: 12, w: 576, h: 768, box: [0, -48, 576, 864] },
        ],
      },
      {
        top: 34,
        gap: 0,
        tiles: [
          { k: 13, w: 1168, h: 600, box: [-58, -92, 1285, 712] },
        ],
      },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 2, w: 378, h: 540, box: [0, -14, 378, 567] },
          { k: 18, w: 378, h: 540, box: [0, 0, 378, 569] },
          { k: 17, w: 378, h: 540, box: [-15, 0, 409, 540] },
        ],
      },
      {
        top: 34,
        gap: 0,
        tiles: [
          { k: 3, w: 1168, h: 520, box: [-113, 0, 1453, 520] },
        ],
      },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 6, w: 378, h: 378, box: [-123, 0, 567, 378] },
          { k: 1, w: 378, h: 378, box: [-189, 0, 567, 378] },
          { k: 8, w: 378, h: 378, box: [-281, 0, 672, 378] },
        ],
      },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 10, w: 576, h: 768, box: [0, -26, 576, 1024] },
          { k: 16, w: 576, h: 768, box: [0, -26, 576, 1024] },
        ],
      },
      {
        top: 34,
        gap: 0,
        tiles: [
          { k: 9, w: 1168, h: 657, box: [0, 0, 1168, 657] },
        ],
      },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 11, w: 576, h: 576, box: [-122, 0, 1024, 576] },
          { k: 5, w: 576, h: 576, box: [-173, 0, 1024, 576] },
        ],
      },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 14, w: 576, h: 576, box: [-403, 0, 1440, 576] },
          { k: 4, w: 576, h: 576, box: [-420, -92, 1415, 691] },
        ],
      },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 7, w: 378, h: 504, box: [-349, 0, 896, 504] },
          { k: 15, w: 378, h: 504, box: [0, 0, 378, 567] },
          { k: 20, w: 378, h: 504, box: [0, -17, 378, 672] },
        ],
      },
      {
        top: 34,
        gap: 0,
        tiles: [
          { k: 19, w: 1168, h: 670, box: [0, 0, 1169, 670] },
        ],
      },
      { top: 34, gap: 0, tiles: [{ k: 21, w: 1168, h: 778 }] },
    ],
  },
  {
    id: "outdoor",
    title: { ko: "야외 촬영", en: "Outdoor Shoot" },
    meta: { ko: "이동, 설치, 사용", en: "Carry, setup, use" },
    date: "2026.12.02",
    media: imgs("outdoor", 18),
    board: [8, 17, 15],
    // 이동 0–2, 펼치기·조립 3·4, 사용 5–11, 디테일 12–16, 제품 단독 17
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 1, w: 576, h: 864 }, { k: 2, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 3, w: 1168, h: 779 }] },
      { top: 34, gap: 0, tiles: [{ k: 4, w: 1168, h: 453 }] },
      { top: 34, gap: 0, tiles: [{ k: 5, w: 1168, h: 780 }] },
      { top: 34, gap: 16, tiles: [{ k: 6, w: 576, h: 864 }, { k: 7, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 8, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 9, w: 576, h: 864 }, { k: 10, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 11, w: 1168, h: 779 }] },
      {
        top: 34,
        gap: 16,
        tiles: [
          { k: 12, w: 378, h: 567 },
          { k: 13, w: 378, h: 567 },
          { k: 14, w: 378, h: 567 },
        ],
      },
      { top: 34, gap: 16, tiles: [{ k: 15, w: 576, h: 384 }, { k: 16, w: 576, h: 384 }] },
      { top: 34, gap: 0, tiles: [{ k: 17, w: 1168, h: 779 }] },
    ],
  },
];

export type ArchiveChapter = {
  /** 상세 화면 "Step" 줄에 보이는 영어 단계 이름 */
  stage: string;
  id: string;
  title: L;
  /** 챕터 한 줄 설명 */
  lead: L;
  /** 챕터에 들어가는 항목 id (위 archive 배열의 id) */
  ids: string[];
};

export const chapters: ArchiveChapter[] = [
  {
    id: "observation",
    stage: "Research",
    title: { ko: "관찰과 문제 발견", en: "Observation & Problem Finding" },
    lead: {
      ko: "인터뷰와 분석을 거쳐 피크닉의 불편을 찾아낸 과정",
      en: "Interviews and analysis that surfaced the discomforts of picnicking",
    },
    ids: ["common-ground", "interview"],
  },
  {
    id: "exploration",
    stage: "Exploration",
    title: { ko: "형태와 구조 탐색", en: "Form & Structure Exploration" },
    lead: {
      ko: "초기 스케치부터 형태 비교, 프로토타입까지 — 목업 중심",
      en: "From first sketches and form comparisons to prototypes — mock-up driven",
    },
    ids: ["softmock-up", "consult", "joint-workshop", "proto-00", "joint-test", "proto-01", "proto-02", "proto-03", "proto-04", "proto-05", "proto-06", "proto-07", "midterm"],
  },
  {
    id: "making",
    stage: "Making",
    title: { ko: "소재와 제작", en: "Materials & Making" },
    lead: {
      ko: "소재를 고르고 부자재를 찾아 제품으로 만들어 간 과정",
      en: "Choosing materials, finding hardware and making the real thing",
    },
    ids: ["bag", "bag-method", "graphic", "cmf", "final-mockup"],
  },
  {
    id: "result",
    stage: "Result",
    title: { ko: "최종 결과와 회고", en: "Final Result & Reflection" },
    lead: {
      ko: "완성된 PICA와 이번 프로젝트를 돌아보며",
      en: "The finished PICA, and a look back at the project",
    },
    ids: ["studio", "outdoor"],
  },
];

/** 회고 문구 — 비워 두면 화면에 나오지 않습니다. 문단별로 { ko, en } 을 추가하세요 */
export const reflection: L[] = [];

/** 보드와 상세 화면의 라벨 */
export const archiveLabels = {
  step: { ko: "Step", en: "Step" } satisfies L,
  date: { ko: "Date", en: "Date" } satisfies L,
  chapter: { ko: "챕터", en: "Chapter" } satisfies L,
  close: { ko: "Close", en: "Close" } satisfies L,
  next: { ko: "다음 단계", en: "Next step" } satisfies L,
};
