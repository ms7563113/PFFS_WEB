import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArchiveBoard, { type BoardChapter, type BoardStep } from "@/components/ArchiveBoard";
import { archive, archiveHead, archiveLabels, chapters, reflection } from "@/content/archive";
import { hasLocale, t } from "@/lib/i18n";
import { mediaExists } from "@/lib/media";

export const metadata: Metadata = { title: "Archive" };

/** ARCHIVE — 디자인 과정을 한 장의 보드로 보고, 단계에 마우스를 올리면 묶이고, 누르면 펼쳐지는 페이지 */
export default async function ArchivePage({ params }: PageProps<"/[lang]/archive">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const stageOf = new Map<string, string>();
  const boardChapters: BoardChapter[] = chapters.map((c) => {
    c.ids.forEach((id) => stageOf.set(id, c.stage));
    return { id: c.id, stepIds: c.ids };
  });

  // 챕터 순서대로 전체 단계 번호를 매김
  const ordered = chapters.flatMap((c) => c.ids).flatMap((id) => archive.find((e) => e.id === id) ?? []);
  const steps: BoardStep[] = ordered.map((e, i) => ({
    id: e.id,
    no: i + 1,
    title: t(e.title, lang),
    titleEn: e.title.en,
    meta: t(e.meta, lang),
    date: e.date,
    by: e.by ? t(e.by, lang) : "",
    body: (e.body ?? []).map((b) => t(b, lang)),
    notesLabel: e.notes ? t(e.notes.label, lang) : "",
    notes: (e.notes?.items ?? []).map((n) => t(n, lang)),
    stage: stageOf.get(e.id) ?? "",
    facts: (e.facts ?? []).map((f) => ({ label: f.label, text: t(f.text, lang) })),
    layout: e.layout,
    images: e.media.map((m, k) => ({
      src: m.src,
      ratio: m.ratio ?? "3/2",
      alt: `${t(e.title, lang)} ${k + 1}`,
      exists: mediaExists(m.src),
      frames: m.frames,
    })),
    // 보드에는 대표 사진만 (없는 번호는 무시) — 상세에는 전부
    boardStill: e.boardStill ?? 0,
    board: (e.board ?? e.media.map((_, k) => k)).filter((k) => k >= 0 && k < e.media.length),
  }));

  return (
    <article className="arc">
      <header className="arc-head">
        <h1 className="arc-title">{archiveHead.title}</h1>
      </header>

      {/* 보드 */}
      <section className="arc-boardwrap">
        <ArchiveBoard
          chapters={boardChapters}
          steps={steps}
          labels={{
            step: t(archiveLabels.step, lang),
            date: t(archiveLabels.date, lang),
            by: t(archiveLabels.by, lang),
            close: t(archiveLabels.close, lang),
          }}
        />
      </section>

      {reflection.length > 0 && (
        <div className="arc-reflection">
          {reflection.map((r) => (
            <p key={r.en}>{t(r, lang)}</p>
          ))}
        </div>
      )}
    </article>
  );
}
