import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Media from "@/components/Media";
import {
  archive,
  archiveHead,
  chapters,
  overview,
  reflection,
  type ArchiveEntry,
} from "@/content/archive";
import { info } from "@/content/info";
import { hasLocale, t, type Locale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Archive" };

const entryById = new Map(archive.map((e) => [e.id, e]));
const no = (i: number) => String(i).padStart(2, "0");

function Entry({ entry, lang }: { entry: ArchiveEntry; lang: Locale }) {
  const [first, ...rest] = entry.media;
  return (
    <article className="arc-entry" id={entry.id}>
      <div className="arc-entry-text">
        <h3 className="arc-entry-title">{t(entry.title, lang)}</h3>
        <p className="arc-entry-meta">{t(entry.meta, lang)}</p>
        <p className="arc-entry-meta">{entry.date}</p>
        {entry.body?.map((b) => (
          <p key={b.en} className="arc-entry-body">
            {t(b, lang)}
          </p>
        ))}
        {entry.notes && (
          <>
            <p className="arc-notes-label">{t(entry.notes.label, lang)}</p>
            <ul className="arc-notes">
              {entry.notes.items.map((n) => (
                <li key={n.en}>{t(n, lang)}</li>
              ))}
            </ul>
          </>
        )}
      </div>
      <div className="arc-entry-media">
        {first && <Media item={first} lang={lang} sizes="(max-width: 760px) 100vw, 66vw" />}
        {rest.length > 0 && (
          <div className="arc-entry-grid">
            {rest.map((m) => (
              <Media key={m.src} item={m} lang={lang} sizes="(max-width: 760px) 50vw, 33vw" />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function ChapterHead({ index, title, lead }: { index: number; title: string; lead: string }) {
  return (
    <header className="arc-chapter-head">
      <p className="arc-chapter-no">{no(index)}</p>
      <h2 className="arc-chapter-title">{title}</h2>
      <p className="arc-chapter-lead">{lead}</p>
    </header>
  );
}

/** ARCHIVE — 디자인 과정을 5개 챕터로 위에서 아래로 읽는 페이지 (Figma 1920px 기준 수치) */
export default async function ArchivePage({ params }: PageProps<"/[lang]/archive">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const toc = [
    { id: overview.id, title: t(overview.title, lang) },
    ...chapters.map((c) => ({ id: c.id, title: t(c.title, lang) })),
  ];

  return (
    <article className="arc">
      <header className="arc-head">
        <h1 className="arc-title">{archiveHead.title}</h1>
        <p className="arc-lead">{t(archiveHead.lead, lang)}</p>
        <ol className="arc-toc">
          {toc.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`}>
                <span>{no(i + 1)}</span>
                {c.title}
              </a>
            </li>
          ))}
        </ol>
      </header>

      {/* 01 프로젝트 개요 */}
      <section className="arc-chapter" id={overview.id}>
        <ChapterHead index={1} title={t(overview.title, lang)} lead={t(overview.lead, lang)} />
        <dl className="arc-facts">
          {overview.rows.map((r) => (
            <div key={r.label.en}>
              <dt>{t(r.label, lang)}</dt>
              <dd>{t(r.value, lang)}</dd>
            </div>
          ))}
        </dl>
        <p className="arc-facts-label">{t(overview.teamLabel, lang)}</p>
        <div className="arc-team">
          {info.designers.map((d) => (
            <div key={d.name.en}>
              <p>{t(d.name, lang)}</p>
              <p className="arc-team-role">{t(d.role, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02–05 챕터 */}
      {chapters.map((c, ci) => (
        <section className="arc-chapter" id={c.id} key={c.id}>
          <ChapterHead index={ci + 2} title={t(c.title, lang)} lead={t(c.lead, lang)} />
          <div className="arc-entries">
            {c.ids.map((id) => {
              const entry = entryById.get(id);
              return entry ? <Entry key={id} entry={entry} lang={lang} /> : null;
            })}
          </div>
          {c.id === "result" && reflection.length > 0 && (
            <div className="arc-reflection">
              {reflection.map((r) => (
                <p key={r.en}>{t(r, lang)}</p>
              ))}
            </div>
          )}
        </section>
      ))}
    </article>
  );
}
