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
        text: { ko: "어린이대공원 인터뷰 답사", en: "Field visit and interviews at Children's Grand Park" },
      },
      {
        label: "Purpose",
        text: {
          ko: "제품 타겟층 파악 및 사용자 불편한 점 조사",
          en: "Understand the target users and find their pain points",
        },
      },
      {
        label: "Participants",
        text: { ko: "개인 혹은 2인 피크니커, 총 30팀", en: "Solo or duo picnickers, 30 groups in total" },
      },
      {
        label: "Period",
        text: { ko: "2026.09.19, 14:00-16:00/ 17:00-18:00", en: "2026.09.19, 14:00-16:00 / 17:00-18:00" },
      },
      {
        label: "Method",
        text: { ko: "온라인·대면 설문, 타겟층 한정적 조사", en: "Online and in-person surveys, limited to the target group" },
      },
    ],
    body: [
      { ko: "1~2인 피크니커 인터뷰 30팀", en: "Interviews with 30 groups of solo or duo picnickers" },
      {
        ko: "분석 후 사용자가 원하는 것, 브랜딩 방향 등을 구체화\n그늘막, 디자인, 조립 편의성 등의 니즈 파악",
        en: "After analysis, we sharpened what users want and the branding direction\nNeeds found: shade, design, ease of assembly and more",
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
      { label: "Material", text: { ko: "철사, 트레이싱지", en: "Wire and tracing paper" } },
      {
        label: "Purpose",
        text: { ko: "폼팩터 및 작동 구조 파악", en: "Understand the form factor and mechanism" },
      },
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
        ko: "01 알루미늄 파이프는 3m 단위로 판매\n02 지름 16mm(5,000원), 12mm(4,000원)를 1개씩 구입, 무게 비교와 샘플로 사용 예정\n03 ㄱ자·ㄷ자 절곡은 쉽고 한 번에 가능하나, 3D 절곡이나 애매한 각도는 여분을 넉넉히 가져가야 함\n04 열처리되지 않은 알루미늄 파이프만 절곡 가능\n05 절곡하면 완전한 직각은 불가능하고, 반드시 R값이 생김\n06 스테인리스 파이프·환봉도 비교했으나 다소 무거움",
        en: "01 Aluminium pipe is sold in 3m lengths\n02 Bought one each of 16mm (5,000 KRW) and 12mm (4,000 KRW) to compare weight and use as samples\n03 L- and U-shaped bends are easy and done in one go, but 3D bends or odd angles need plenty of spare length\n04 Only aluminium pipe that has not been heat-treated can be bent\n05 A bend can never be a perfect right angle — there is always a radius\n06 Stainless steel pipe and round bar were compared too, but are rather heavy",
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
    title: { ko: "조인트 워크샵", en: "Joint Workshop" },
    meta: { ko: "쇼크 코드 연결구조, 조인트 디자인 발산", en: "Shock cord structure, joint ideas" },
    date: "2026.09.30",
    facts: [
      {
        label: "Study",
        text: { ko: "쇼크 코드 연결구조 스터디", en: "Study of the shock cord connection structure" },
      },
      {
        label: "Workshop",
        text: {
          ko: "각자 생각하는 조인트 디자인을 워크샵을 통해 발산",
          en: "Each member diverged on their own joint designs through a workshop",
        },
      },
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
      {
        label: "Purpose",
        text: {
          ko: "실제 사이즈감을 체감하며 적정 사이즈 및 비례 확인",
          en: "Felt the real scale to confirm the right size and proportions",
        },
      },
      { label: "Check", text: { ko: "사용성 함께 체크", en: "Checked usability at the same time" } },
      {
        label: "Material",
        text: { ko: "신문지, 알루미늄 파이프, 테이프, 낚싯줄", en: "Newspaper, aluminium pipe, tape, fishing line" },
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
      {
        label: "Purpose",
        text: { ko: "프로토타입 관절부 테스트", en: "Testing the joints of the prototype" },
      },
      {
        label: "Method",
        text: {
          ko: "도면과 스케치로 조인트를 검토하고, 3D 프린팅 부품과 알루미늄 파이프를 조립해 테스트",
          en: "Reviewed the joints in drawings and sketches, then tested them by assembling 3D-printed parts and aluminium pipe",
        },
      },
    ],
    body: [
      {
        ko: "01 고정 조인트가 헐거움 → 육각 조인트를 사각 또는 오각 조인트로 변경\n02 절곡 파트가 기울어짐 → 절곡부에 직각 보정 지지대를 추가하고, 파이프 절곡을 테스트\n03 연결부가 부러짐 → 연결부를 더 두껍게 하거나 심부에 황동봉을 넣어 강성 보강\n04 쇼크 코드 연결부 공차가 너무 좁음 → 공차를 0.2mm에서 0.5mm로 조정",
        en: "01 Fixed joint is loose → changed the hexagonal joint to a square or pentagonal one\n02 Bent part leans → added a support that corrects the bend to a right angle, and tested pipe bending\n03 Joint snaps → make it thicker, or add a brass rod at the core to stiffen it\n04 Shock cord joint tolerance too tight → widened it from 0.2mm to 0.5mm",
      },
    ],
    media: imgs("joint-test", 4),
    // 보드(메인)에는 스케치 1장 (번호는 npm run archive 출력 순서, 0부터)
    board: [7],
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
      {
        label: "Purpose",
        text: {
          ko: "사전 테스트를 바탕으로 실물 사이즈 1호기 프로토타입 제작",
          en: "Built a full-size No. 1 prototype based on the earlier tests",
        },
      },
      {
        label: "Method",
        text: {
          ko: "접고 펼칠 수 있는 목업을 먼저 제작하고, 작동 중 생긴 문제를 보완하며 구조를 개선",
          en: "Built a foldable mock-up first, then improved the structure by fixing problems found in use",
        },
      },
      {
        label: "Assembly",
        text: {
          ko: "연결부가 뻑뻑해 조립이 불편했고, 파이프가 많아 어디서 시작할지, 중앙부와 하단부 중 무엇부터 조립할지 알기 어려움",
          en: "Stiff joints made assembly awkward; with so many pipes it was unclear where to start — centre or base first",
        },
      },
    ],
    body: [
      {
        ko: "01 차양막이 길어 아래로 처짐 → 길이를 1100mm에서 700mm로, 하단부도 비율에 맞춰 1350mm에서 900mm로 줄이고 캐노피 조인트 각도를 95°로 수정\n02 차양막 패브릭이 처짐 → X자 뼈대를 추가해 캐노피 뼈대를 고정하고, 프레임을 바깥쪽으로 향하게 해 팽창하도록 설계",
        en: "01 Canopy sags because it is too long → shortened 1100mm to 700mm and the base 1350mm to 900mm to keep proportion; canopy joint angle set to 95°\n02 Fabric sags → added an X-shaped frame to hold the canopy frame still, and angled the frame outward so it tensions the fabric",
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
      {
        label: "Purpose",
        text: { ko: "초기 형태의 비율 및 지지 구조 조정", en: "Adjusted the proportions and support structure of the first form" },
      },
      {
        label: "Result",
        text: { ko: "구조적 불안정성은 해소되지 않음", en: "The structural instability was not resolved" },
      },
    ],
    body: [
      {
        ko: "더 나은 폼팩터를 찾기 위해 스케치 단계로 회귀하는 계기가 됨\n절곡부는 3D 프린팅으로 절대 버틸 수 없다는 것을 깨달은 계기",
        en: "This led us back to sketching to look for a better form factor\nIt made us realise that a 3D-printed bend can never hold",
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
      {
        label: "Process",
        text: {
          ko: "초기 단계로 돌아가 폼팩터 스케치를 신속히 다시 진행하고, 기존 디자인과 비교·검토",
          en: "Went back to the start, quickly re-sketched the form factor and compared it with the existing design",
        },
      },
      {
        label: "Purpose",
        text: {
          ko: "변경된 디자인을 채택해 1/2 크기 목재 목업을 제작하고, 전체적인 형태와 비율, 관절부 구조 확인",
          en: "Adopted the revised design and built a half-size timber mock-up to check the overall form, proportions and joint structure",
        },
      },
      {
        label: "Focus",
        text: {
          ko: "간편함과 편의성보다 구조적으로 무리가 없도록 의도적으로 제작",
          en: "Deliberately built for structural soundness rather than simplicity or convenience",
        },
      },
      { label: "Material", text: { ko: "각재, 원단, 나사", en: "Timber, fabric, screws" } },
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
      {
        label: "Focus",
        text: {
          ko: "3호기의 안정성은 가져오되, 우리만의 색깔을 디자인에 녹여내 보자",
          en: "Keep the stability of No. 3, but bring our own character into the design",
        },
      },
      {
        label: "Material",
        text: { ko: "알루미늄 파이프, 3D 프린팅, 테이프, 볼트, 너트, 각목", en: "Aluminium pipe, 3D printing, tape, bolts, nuts, timber" },
      },
    ],
    notes: {
      label: { ko: "Insight", en: "Insight" },
      items: [
        { ko: "01 복잡한 조립 과정", en: "01 Complicated assembly" },
        { ko: "02 수납 구조 미확보", en: "02 No storage structure" },
        { ko: "03 안정성은 확보했으나 사용 편의성 부족", en: "03 Stable, but not easy enough to use" },
      ],
    },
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
      {
        label: "Focus",
        text: { ko: "어디까지 심플해질 수 있을까?", en: "How simple can it get?" },
      },
      {
        label: "Material",
        text: { ko: "알루미늄 파이프, 3D 프린팅, PC 트윌 30'S 원단, 신문지", en: "Aluminium pipe, 3D printing, PC twill 30'S fabric, newspaper" },
      },
    ],
    notes: {
      label: { ko: "Insight", en: "Insight" },
      items: [
        { ko: "01 안정성과 휴대성을 겸비", en: "01 Both stable and portable" },
        { ko: "02 조립 경험 분석", en: "02 Analysed the assembly experience" },
        { ko: "03 십자 조인트의 사용", en: "03 Use of the cross joint" },
      ],
    },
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
      {
        label: "Focus",
        text: { ko: "조립 과정을 편하게 하자", en: "Make the assembly easy" },
      },
      {
        label: "Material",
        text: { ko: "알루미늄 파이프, 3D 프린팅, PC 트윌 30'S 원단", en: "Aluminium pipe, 3D printing, PC twill 30'S fabric" },
      },
    ],
    notes: {
      label: { ko: "Insight", en: "Insight" },
      items: [
        { ko: "01 돗자리 디테일 부족 (비율, 부자재)", en: "01 Mat lacks detail (proportion, trims)" },
        { ko: "02 다리 벌어짐 문제", en: "02 Legs splay apart" },
        { ko: "03 형태적으로는 안정권에 들었으나, 디테일 부족", en: "03 The form is settled, but the details are lacking" },
      ],
    },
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
    body: [
      {
        ko: "7호기에서 가장 크게 바뀐 것은 가운데 코어의 디자인과 캐노피를 고정하는 방식이다. 코어는 형상을 다시 설계하고 후방 지지대를 L자 베이어닛 마운트로 고정했으며, 캐노피는 프레임과 캐노피 안에 자석을 넣어 깔끔하게 결합되도록 했다. 또 공차를 수정하고 하단부 길이를 줄였고, 야외 테스트를 통해 자석 고정의 안정성과 차양 기능을 확인했다.",
        en: "The two biggest changes in No. 7 are the design of the central core and the way the canopy is fixed. We redesigned the core so that the rear support locks in through an L-shaped bayonet mount, and placed magnets inside both the frame and the canopy for a clean attachment. We also corrected the tolerances and shortened the lower section, and confirmed in outdoor tests that the magnets hold and the canopy gives shade.",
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
    title: { ko: "돗자리 to 가방 — 소재", en: "Mat to Bag: Materials" },
    meta: { ko: "부자재, 내장재 테스트", en: "Hardware and inner materials" },
    date: "2026.11.04 – 11.10",
    body: [
      {
        ko: "돗자리가 그대로 가방이 될 수 있도록, 가방에 필요한 부자재와 속에 들어갈 재료를 테스트했다. 웨빙과 고리 등 여러 부자재를 비교하며 스트랩을 달아 직접 메어 보았고, 돗자리 내부에는 PE 폼을 넣어 더 따뜻하고 폭신하게 만들었다.",
        en: "So that the mat could become the bag itself, we tested the hardware it needs and the materials that go inside. We compared webbing and fittings, sewed on straps and carried it ourselves, then added PE foam to make the mat warmer and softer.",
      },
    ],
    media: imgs("bag", 5),
    board: [2, 4],
    // 0 부자재, 1 스트랩 봉제, 2·3 착용, 4 PE 폼
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 0, w: 576, h: 384 }, { k: 1, w: 576, h: 384 }] },
      { top: 34, gap: 16, tiles: [{ k: 2, w: 576, h: 384 }, { k: 3, w: 576, h: 384 }] },
      { top: 34, gap: 0, tiles: [{ k: 4, w: 1168, h: 657 }] },
    ],
  },
  {
    id: "bag-method",
    title: { ko: "돗자리 to 가방 — 구조", en: "Mat to Bag: Folding" },
    meta: { ko: "접는 방식, 수납, 사용자 경험", en: "Folding, storage, user experience" },
    date: "2026.11.12 – 11.15",
    body: [
      {
        ko: "돗자리에서 가방으로 바뀌는 방법을 여러 가지로 만들어 보며 사용자 경험을 테스트했다. 접는 순서와 손잡이의 위치, 파이프를 수납하는 방식을 바꿔 가며 펴고 접는 과정이 가장 자연스러운 구조를 찾았다.",
        en: "We built several ways for the mat to turn into a bag and tested how each one feels to use. By changing the folding order, the position of the handles and the way the pipes are stored, we looked for the structure that opens and packs most naturally.",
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
    title: { ko: "돗자리 to 가방 — 그래픽", en: "Mat to Bag: Graphics" },
    meta: { ko: "설치 설명서, 실크스크린", en: "Setup guide, silkscreen" },
    date: "2026.11.19 – 11.23",
    body: [
      {
        ko: "돗자리에 들어갈 그래픽을 테스트하고 완성했다. 설치 설명서를 여러 크기와 구성으로 출력해 돗자리 위에 직접 올려 보며 위치를 정했다. 이후 노광과 세척을 거쳐 실크스크린 판을 만들고, 완성한 조립 순서 그림과 설명을 돗자리 원단에 인쇄했다.",
        en: "We tested and finalised the graphics for the mat. We printed the setup guide in different sizes and arrangements and laid it on the mat to decide where it should go, We then exposed and washed out the screens, and printed the finished assembly drawings and instructions onto the mat fabric.",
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
    body: [
      {
        ko: "코어 색과 원단 중 하나를 기준으로 컬러 하모니를 맞췄다. 동대문에서 원단을, 문래에서 후가공 샘플을 발품 팔았다.",
        en: "We built the colour harmony around either the core or the fabric — sourcing fabric in Dongdaemun and finishing samples in Mullae.",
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
    media: imgs("studio", 21),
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
    ],
  },
  {
    id: "outdoor",
    title: { ko: "야외 촬영", en: "Outdoor Shoot" },
    meta: { ko: "이동, 설치, 사용", en: "Carry, setup, use" },
    date: "2026.12.02",
    media: imgs("outdoor", 10),
    board: [0, 5, 4],
    // 0 누워 앉기, 1·2 세로(철탑), 3 측면, 4 손·파이프, 5 제품 단독, 6·7 세로, 8 캐노피, 9 접어 둔 상태
    layout: [
      { top: 0, gap: 0, tiles: [{ k: 0, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 1, w: 576, h: 864 }, { k: 2, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 3, w: 1168, h: 779 }] },
      { top: 34, gap: 16, tiles: [{ k: 4, w: 576, h: 384 }, { k: 5, w: 576, h: 384 }] },
      { top: 34, gap: 16, tiles: [{ k: 6, w: 576, h: 864 }, { k: 7, w: 576, h: 864 }] },
      { top: 34, gap: 0, tiles: [{ k: 8, w: 1168, h: 779 }] },
      { top: 34, gap: 0, tiles: [{ k: 9, w: 1168, h: 779 }] },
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
