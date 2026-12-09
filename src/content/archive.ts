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
export type LayoutRow = { top: number; gap: number; tiles: LayoutTile[] };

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
    media: imgs("common-ground", 2),
  },
  {
    id: "journey",
    title: { ko: "피크닉 여정 분석", en: "Picnic Journey Analysis" },
    meta: { ko: "준비 → 귀가, 9단계", en: "Prepare → Return, 9 stages" },
    date: "2026.09",
    body: [
      {
        ko: "준비, 이동, 자리 탐색, 설치, 식사, 휴식, 자세 변경, 정리, 귀가. 각 단계의 행동과 불편, 그리고 디자인 기회를 정리했다.",
        en: "Prepare, move, find a spot, set up, eat, rest, shift posture, pack up, return. We mapped behaviours, pain points and design opportunities at each stage.",
      },
    ],
    notes: {
      label: { ko: "발견한 불편", en: "Pain points" },
      items: [
        { ko: "손이 부족하고 무게가 한쪽으로 쏠린다", en: "Not enough hands; weight pulls to one side" },
        { ko: "바람에 돗자리가 접히고 물건이 흩어진다", en: "Wind folds the mat and scatters things" },
        { ko: "햇빛 방향이 바뀌고 그늘이 없다", en: "The sun moves and there is no shade" },
        { ko: "펼치고 조립하는 과정이 귀찮다", en: "Unfolding and assembling is a chore" },
      ],
    },
    media: imgs("journey", 1, "16/9"),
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
    board: [1],
    // 상세 화면 배치 (0 DSC03136, 1 DSC03139, 2 DSC03144, 3 IMG_2642 메모)
    layout: [
      { top: 0, gap: 16, tiles: [{ k: 1, w: 576, h: 864 }, { k: 2, w: 576, h: 864 }] },
      { top: 34, gap: 16, tiles: [{ k: 0, w: 576, h: 864 }, { k: 3, w: 576, h: 768 }] },
    ],
  },
  {
    id: "proto-00",
    title: { ko: "0호기", en: "No. 0" },
    meta: { ko: "신문지, 알루미늄 파이프, 테이프, 낚싯줄", en: "Newspaper, aluminium pipe, tape, fishing line" },
    date: "2026.09",
    notes: {
      label: { ko: "인사이트", en: "Insight" },
      items: [
        { ko: "휴먼 스케일 확인", en: "Checked human scale" },
        { ko: "적정 차양막 높이 확인 — 1,000 / 1,550 / 700mm", en: "Found the right canopy height — 1,000 / 1,550 / 700mm" },
      ],
    },
    media: imgs("proto-00", 2),
  },
  {
    id: "proto-01",
    title: { ko: "1호기", en: "No. 1" },
    meta: { ko: "알루미늄 파이프, PLA, 폴리에스터 옥스퍼드", en: "Aluminium pipe, PLA, polyester oxford" },
    date: "2026.10.08",
    notes: {
      label: { ko: "문제점", en: "Issues" },
      items: [
        { ko: "프린팅 절곡부와 캐노피 중앙부 처짐", en: "Sagging at printed bends and canopy centre" },
        { ko: "ㄷ자 구조로 무게중심이 앞으로 쏠림", en: "U-shaped frame tips the centre of gravity forward" },
        { ko: "캐노피와 돗자리의 비례 불균형", en: "Canopy and mat out of proportion" },
        { ko: "원형 조인트의 헛돌음", en: "Round joint spins freely" },
      ],
    },
    media: imgs("proto-01", 3),
  },
  {
    id: "proto-02",
    title: { ko: "2호기", en: "No. 2" },
    meta: { ko: "알루미늄 파이프, 3D 프린팅", en: "Aluminium pipe, 3D printing" },
    date: "2026.10",
    body: [
      {
        ko: "복잡해져도 괜찮으니, 구조적 안정성만 고려했다.",
        en: "We only cared about structural stability — complexity was allowed.",
      },
    ],
    notes: {
      label: { ko: "문제점", en: "Issues" },
      items: [
        { ko: "ㄷ자 구조의 불안정성 미해결", en: "U-frame instability unresolved" },
        { ko: "무게중심의 후방 이동 필요", en: "Centre of gravity needs to move back" },
      ],
    },
    media: imgs("proto-02", 2),
  },
  {
    id: "proto-03",
    title: { ko: "3호기", en: "No. 3" },
    meta: { ko: "나무 각재, 폴리에스터 옥스퍼드, 나사 — 1:1", en: "Timber, polyester oxford, screws — 1:1" },
    date: "2026.10",
    notes: {
      label: { ko: "인사이트", en: "Insight" },
      items: [
        { ko: "안정성 확보", en: "Stability achieved" },
        { ko: "Y자 지지의 가능성 확인", en: "Y-shaped support proved viable" },
      ],
    },
    media: imgs("proto-03", 2),
  },
  {
    id: "proto-04",
    title: { ko: "4호기", en: "No. 4" },
    meta: { ko: "알루미늄 파이프, 3D 프린팅, 볼트, 너트, 각목", en: "Aluminium pipe, 3D printing, bolts, nuts, timber" },
    date: "2026.10",
    body: [
      {
        ko: "3호기의 안정성을 가져오되, 우리만의 색깔을 디자인에 녹여내 보자.",
        en: "Keep the stability of No. 3, but make the design our own.",
      },
    ],
    notes: {
      label: { ko: "문제점", en: "Issues" },
      items: [
        { ko: "복잡한 조립 과정", en: "Complicated assembly" },
        { ko: "수납 구조 미확보", en: "No storage structure" },
        { ko: "안정성은 확보했지만 사용 편의성 부족", en: "Stable, but not easy to use" },
      ],
    },
    media: imgs("proto-04", 2),
  },
  {
    id: "proto-05",
    title: { ko: "5호기", en: "No. 5" },
    meta: { ko: "알루미늄 파이프, 3D 프린팅, PC 트윌 원단, 신문지", en: "Aluminium pipe, 3D printing, PC twill, newspaper" },
    date: "2026.10.15",
    body: [{ ko: "어디까지 심플해질 수 있을까?", en: "How simple can it get?" }],
    notes: {
      label: { ko: "인사이트", en: "Insight" },
      items: [
        { ko: "안정성과 휴대성 겸비", en: "Both stable and portable" },
        { ko: "조립 경험 분석", en: "Analysed the assembly experience" },
        { ko: "십자 조인트의 사용", en: "Introduced the cross joint" },
      ],
    },
    media: imgs("proto-05", 2),
  },
  {
    id: "proto-06",
    title: { ko: "6호기", en: "No. 6" },
    meta: { ko: "알루미늄 파이프, 3D 프린팅, PC 트윌 원단 — V1–V4", en: "Aluminium pipe, 3D printing, PC twill — V1–V4" },
    date: "2026.10.22",
    body: [{ ko: "조립 과정을 편하게 하자.", en: "Make assembly effortless." }],
    notes: {
      label: { ko: "문제점", en: "Issues" },
      items: [
        { ko: "돗자리 디테일 부족 (비율, 부자재)", en: "Mat lacks detail (proportion, hardware)" },
        { ko: "다리 벌어짐 문제", en: "Legs splay apart" },
        { ko: "형태는 안정권, 디테일 부족", en: "Form is settled, details are not" },
      ],
    },
    media: imgs("proto-06", 3),
  },
  {
    id: "proto-08",
    title: { ko: "8호기", en: "No. 8" },
    meta: { ko: "자석 캐노피, 베이어닛 지지대, 돗자리 to 가방", en: "Magnetic canopy, bayonet support, mat-to-bag" },
    date: "2026.11",
    body: [
      {
        ko: "캐노피는 단순하고 단단한 자석 탈착으로, 후방 지지대는 L자 베이어닛 마운트로 고정했다. 야외 테스트에서 자석의 안정성과 차양 기능을 확인했다.",
        en: "The canopy attaches with simple, firm magnets; the rear support locks with an L-shaped bayonet mount. Outdoor tests confirmed the magnets and the shade.",
      },
    ],
    notes: {
      label: { ko: "개선", en: "Improvements" },
      items: [
        { ko: "공차 수정, 하단부 길이 단축", en: "Tolerances fixed, shorter lower section" },
        { ko: "돗자리 내부에 PE 폼 — 더 따뜻하고 폭신하게", en: "PE foam inside the mat — warmer and softer" },
      ],
    },
    media: imgs("proto-08", 4),
  },
  {
    id: "bag",
    title: { ko: "돗자리 to 가방", en: "Mat to Bag" },
    meta: { ko: "A–D안 테스트, 부자재", en: "Options A–D, hardware" },
    date: "2026.11",
    body: [
      {
        ko: "돗자리가 그대로 가방이 되는 구조를 여러 안으로 테스트했다. 벨크로, 단추, 자석 등 부자재를 비교하며 단단하게 연결하는 방법을 찾았다.",
        en: "We tested several ways for the mat to become the bag itself, comparing velcro, buttons and magnets to find a firm connection.",
      },
    ],
    media: imgs("bag", 4),
  },
  {
    id: "cmf",
    title: { ko: "CMF & 후가공", en: "CMF & Finishing" },
    meta: { ko: "원단, 샌드블라스트, 아노다이징", en: "Fabric, sandblasting, anodizing" },
    date: "2026.11",
    body: [
      {
        ko: "코어 색과 원단 중 하나를 기준으로 컬러 하모니를 맞췄다. 동대문에서 원단을, 문래에서 후가공 샘플을 발품 팔았다.",
        en: "We built the colour harmony around either the core or the fabric — sourcing fabric in Dongdaemun and finishing samples in Mullae.",
      },
    ],
    media: imgs("cmf", 4),
  },
  {
    id: "graphic",
    title: { ko: "그래픽 & 데칼", en: "Graphic & Decals" },
    meta: { ko: "실크스크린, 그래픽 스펙 시트", en: "Silkscreen, graphic spec sheet" },
    date: "2026.11",
    body: [
      {
        ko: "제품 안쪽에는 정보가 많기에, 외관에는 대비를 위해 로고 하나만 심플하게. L/R, 방향, 자석 위치는 데칼로 안내한다.",
        en: "With so much information inside, the outside carries only the logo for contrast. Decals guide L/R, direction and magnet positions.",
      },
    ],
    media: imgs("graphic", 3),
  },
  {
    id: "studio",
    title: { ko: "스튜디오 촬영", en: "Studio Shoot" },
    meta: { ko: "제품 단독, 디테일, 조립", en: "Product, details, assembly" },
    date: "2026.11.26",
    media: imgs("studio", 6),
  },
  {
    id: "outdoor",
    title: { ko: "야외 촬영", en: "Outdoor Shoot" },
    meta: { ko: "이동, 설치, 사용", en: "Carry, setup, use" },
    date: "2026.11",
    media: imgs("outdoor", 6),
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
    ids: ["common-ground", "journey", "interview"],
  },
  {
    id: "exploration",
    stage: "Exploration",
    title: { ko: "형태와 구조 탐색", en: "Form & Structure Exploration" },
    lead: {
      ko: "초기 스케치부터 형태 비교, 프로토타입까지 — 목업 중심",
      en: "From first sketches and form comparisons to prototypes — mock-up driven",
    },
    ids: ["softmock-up", "consult", "proto-00", "proto-01", "proto-02", "proto-03", "proto-04", "proto-05", "proto-06", "proto-08"],
  },
  {
    id: "making",
    stage: "Making",
    title: { ko: "소재와 제작", en: "Materials & Making" },
    lead: {
      ko: "소재를 고르고 부자재를 찾아 제품으로 만들어 간 과정",
      en: "Choosing materials, finding hardware and making the real thing",
    },
    ids: ["bag", "cmf", "graphic"],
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
};
