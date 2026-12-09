import type { L } from "@/lib/i18n";
import type { MediaItem } from "@/lib/media";

/**
 * ARCHIVE 콘텐츠 — 디자인 과정을 5개 챕터로 나눠 위에서 아래로 읽는 구조
 * - id: 이미지 폴더 이름으로도 씁니다 → public/images/archive/<id>/01.jpg ...
 * - 항목 순서를 바꾸려면 chapters 안의 ids 배열 순서만 바꾸면 됩니다.
 */

export type ArchiveEntry = {
  id: string;
  title: L;
  /** 제목 아래의 짧은 정보 (재료, 방식 등) */
  meta: L;
  date: string;
  body?: L[];
  /** 인사이트 / 문제점 같은 bullet */
  notes?: { label: L; items: L[] };
  media: MediaItem[];
};

const img = (id: string, n: number, ratio = "3/2"): MediaItem => ({
  src: `/images/archive/${id}/${String(n).padStart(2, "0")}.jpg`,
  ratio,
});

const imgs = (id: string, count: number, ratio = "3/2") =>
  Array.from({ length: count }, (_, i) => img(id, i + 1, ratio));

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
    body: [
      {
        ko: "제품 방향을 정하기 전, 심층 인터뷰를 통해 실제 피크니커의 불편과 니즈, 사용 제품과 디자인 선호를 조사했다. 온라인·대면 설문으로 타깃층을 좁혀 진행했다.",
        en: "Before fixing a direction, we interviewed real picnickers about their discomforts, needs, the gear they use and the designs they like — through on-site and online surveys focused on our target.",
      },
    ],
    media: imgs("interview", 3),
  },
  {
    id: "sketch",
    title: { ko: "스케치", en: "Sketch" },
    meta: { ko: "폼팩터, 작동 구조", en: "Form factor, mechanism" },
    date: "2026.09",
    body: [
      {
        ko: "기본적인 폼팩터와 작동 구조를 스케치로 탐색했다. 운반할 때는 하나의 컴팩트한 볼륨, 현장에서는 펼쳐져 바닥과 지지 구조가 확장되는 형태.",
        en: "We sketched the basic form factor and mechanism: one compact volume for carrying, which unfolds on site into a mat and a supporting structure.",
      },
    ],
    media: imgs("sketch", 4, "4/3"),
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
    id: "consult",
    title: { ko: "을지로 자문", en: "Euljiro Consultation" },
    meta: { ko: "파이프 절곡, 견적", en: "Pipe bending, quotes" },
    date: "2026.10",
    body: [
      {
        ko: "스케치와 목업을 바탕으로 구조적 구현 가능성을 검토하고 견적을 받았다.",
        en: "We reviewed structural feasibility with sketches and mock-ups, and got quotes.",
      },
    ],
    notes: {
      label: { ko: "배운 것", en: "Learned" },
      items: [
        { ko: "알루미늄 파이프는 3m 단위로 판매 — 16mm, 12mm 비교", en: "Aluminium pipe is sold in 3m lengths — compared 16mm and 12mm" },
        { ko: "열처리되지 않은 파이프만 절곡 가능", en: "Only non-heat-treated pipe can be bent" },
        { ko: "절곡 시 완전한 직각은 불가, 반드시 R값이 생김", en: "Bends always leave a radius — no perfect right angles" },
      ],
    },
    media: imgs("consult", 2),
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

export const archiveHead = {
  title: "Archive",
  lead: {
    ko: "디자인 과정을 살펴보는 페이지.\n어떤 관찰과 선택을 거쳤을까?",
    en: "A look at the design process.\nWhat observations and choices got us here?",
  } satisfies L,
};

export type ArchiveChapter = {
  id: string;
  title: L;
  /** 챕터 한 줄 설명 */
  lead: L;
  /** 챕터에 들어가는 항목 id (위 archive 배열의 id) */
  ids: string[];
};

/** 프로젝트 개요 — 팀원 역할은 info.ts 에서 가져옵니다 */
export const overview = {
  id: "overview",
  title: { ko: "프로젝트 개요", en: "Project Overview" } satisfies L,
  lead: {
    ko: "진행 기간, 수업, 프로젝트 유형, 참여자와 역할",
    en: "Period, course, project type, team and roles",
  } satisfies L,
  rows: [
    { label: { ko: "진행 기간", en: "Period" }, value: { ko: "2026 가을학기", en: "Fall 2026" } },
    {
      label: { ko: "수업", en: "Course" },
      value: {
        ko: "제품폼펙터스튜디오(2)\n홍익대학교 산업디자인",
        en: "Product Form Factor Studio (2)\nHongik University Industrial Design",
      },
    },
    {
      label: { ko: "유형", en: "Type" },
      value: { ko: "제품 디자인 — 피크닉 아웃도어", en: "Product design — picnic outdoor gear" },
    },
  ] satisfies { label: L; value: L }[],
  teamLabel: { ko: "참여자와 역할", en: "Team & Roles" } satisfies L,
};

export const chapters: ArchiveChapter[] = [
  {
    id: "observation",
    title: { ko: "관찰과 문제 발견", en: "Observation & Problem Finding" },
    lead: {
      ko: "인터뷰와 분석을 거쳐 피크닉의 불편을 찾아낸 과정",
      en: "Interviews and analysis that surfaced the discomforts of picnicking",
    },
    ids: ["common-ground", "journey", "interview"],
  },
  {
    id: "exploration",
    title: { ko: "형태와 구조 탐색", en: "Form & Structure Exploration" },
    lead: {
      ko: "초기 스케치부터 형태 비교, 프로토타입까지 — 목업 중심",
      en: "From first sketches and form comparisons to prototypes — mock-up driven",
    },
    ids: ["sketch", "proto-00", "proto-01", "proto-02", "proto-03", "proto-04", "proto-05", "proto-06", "proto-08"],
  },
  {
    id: "making",
    title: { ko: "소재와 제작", en: "Materials & Making" },
    lead: {
      ko: "소재를 고르고 부자재를 찾아 제품으로 만들어 간 과정",
      en: "Choosing materials, finding hardware and making the real thing",
    },
    ids: ["consult", "bag", "cmf", "graphic"],
  },
  {
    id: "result",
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
