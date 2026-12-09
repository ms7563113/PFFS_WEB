import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArchiveList, { type ArchiveRow } from "@/components/ArchiveList";
import Media from "@/components/Media";
import { archive, archiveIntro, groupLabels, type ArchiveEntry } from "@/content/archive";
import { ui } from "@/content/ui";
import { hasLocale, t, type Locale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Archive" };

function EntryBody({ entry, lang }: { entry: ArchiveEntry; lang: Locale }) {
  const [first, ...rest] = entry.media;
  return (
    <div className="line entry">
      <div className="col col-4 entry-text">
        {entry.body?.map((b) => (
          <p key={b.en} className="text-m">
            {t(b, lang)}
          </p>
        ))}
        {entry.notes && (
          <>
            <p className="label">{t(entry.notes.label, lang)}</p>
            <ul className="notes">
              {entry.notes.items.map((n) => (
                <li key={n.en}>{t(n, lang)}</li>
              ))}
            </ul>
          </>
        )}
      </div>
      <div className="col col-8 entry-media">
        {first && <Media item={first} lang={lang} sizes="66vw" />}
        {rest.length > 0 && (
          <div className="entry-grid">
            {rest.map((m) => (
              <Media key={m.src} item={m} lang={lang} sizes="33vw" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default async function ArchivePage({ params }: PageProps<"/[lang]/archive">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const rows: ArchiveRow[] = archive.map((entry, i) => ({
    id: entry.id,
    index: String(i + 1).padStart(2, "0"),
    group: t(groupLabels[entry.group], lang),
    title: t(entry.title, lang),
    meta: t(entry.meta, lang),
    date: entry.date,
    body: <EntryBody entry={entry} lang={lang} />,
    cover: entry.media[0] ? <Media item={entry.media[0]} lang={lang} sizes="30vw" /> : null,
  }));

  return (
    <article className="page">
      <section className="line page-head">
        <div className="col col-12">
          <p className="label">Archive</p>
          <h1 className="text-l">{t(archiveIntro, lang)}</h1>
        </div>
      </section>
      <ArchiveList
        rows={rows}
        labels={{ expandAll: t(ui.expandAll, lang), collapseAll: t(ui.collapseAll, lang) }}
      />
    </article>
  );
}
