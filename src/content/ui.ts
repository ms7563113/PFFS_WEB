import type { L } from "@/lib/i18n";

/** 메뉴, 버튼 등 공통 UI 문구 */
export const ui = {
  nav: {
    pica: { ko: "PICA", en: "PICA" },
    archive: { ko: "Archive", en: "Archive" },
    info: { ko: "Info", en: "Info" },
    close: { ko: "Close", en: "Close" },
  },
  expandAll: { ko: "모두 펼치기", en: "Expand all" },
  collapseAll: { ko: "모두 접기", en: "Collapse all" },
  designers: { ko: "디자이너", en: "Designers" },
  course: { ko: "수업", en: "Course" },
  all: { ko: "전체", en: "All" },
} satisfies Record<string, L | Record<string, L>>;
