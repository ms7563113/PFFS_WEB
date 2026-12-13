import Media from "@/components/Media";
import { info } from "@/content/info";
import { t, type Locale } from "@/lib/i18n";

/** INFO 오버레이 — Figma 1920px 기준(node 1756:14529) */
export default function InfoContent({ lang }: { lang: Locale }) {
  const { labels } = info;

  return (
    <div className="info-inner">
      <section className="info-block">
        <h3 className="info-label">{labels.designer}</h3>
        <p className="info-note">{t(info.teamNote, lang)}</p>
        <div className="info-grid">
          {info.designers.map((d) => (
            <div key={d.name.en}>
              <p className="info-name">{t(d.name, lang)}</p>
              <p className="info-name">{d.title}</p>
              <p className="info-sub">{t(d.role, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-block">
        <h3 className="info-label">{labels.contact}</h3>
        <div className="info-grid">
          {info.designers.map((d) => (
            <div key={d.name.en}>
              <p className="info-name">{d.instagram}</p>
              <p className="info-name">
                <a href={`mailto:${d.email}`}>{d.email}</a>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-block">
        <h3 className="info-label">{labels.thanks}</h3>
        <div className="info-grid">
          {info.thanks.map((p) => (
            <div key={p.name.en}>
              <p className="info-name">{t(p.name, lang)}</p>
              <p className="info-sub">{t(p.role, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-block">
        <h3 className="info-label">{labels.course}</h3>
        <p className="info-name">{t(info.course, lang)}</p>
      </section>

      <div className="info-photo">
        <Media item={info.photo} lang={lang} />
      </div>
    </div>
  );
}
