import type { L } from "@/lib/i18n";

/** 메뉴, 버튼 등 공통 UI 문구 */
export const ui = {
  nav: {
    pica: { ko: "PICA", en: "PICA" },
    archive: { ko: "Archive", en: "Archive" },
    info: { ko: "Info", en: "Info" },
    close: { ko: "Close", en: "Close" },
    summary: { ko: "Summary", en: "Summary" },
  },
  all: { ko: "전체", en: "All" },
} satisfies Record<string, L | Record<string, L>>;
