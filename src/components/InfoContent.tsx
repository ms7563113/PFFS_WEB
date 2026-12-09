import { info } from "@/content/info";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";

export default function InfoContent({ lang }: { lang: Locale }) {
  return (
    <div className="info-inner">
      <section className="line">
        <p className="col col-12 text-l">{t(info.about, lang)}</p>
      </section>

      <section className="line">
        <p className="col col-12 label">{t(ui.designers, lang)}</p>
        {info.designers.map((d) => (
          <div key={d.name.en} className="col col-4 designer">
            <p className="text-l">{t(d.name, lang)}</p>
            <p className="text-s">{t(d.role, lang)}</p>
            {d.contact && <p className="text-s">{d.contact}</p>}
          </div>
        ))}
      </section>

      <section className="line">
        <p className="col col-12 label">{t(ui.course, lang)}</p>
        <p className="col col-12 text-l pre">{t(info.course, lang)}</p>
      </section>
    </div>
  );
}
