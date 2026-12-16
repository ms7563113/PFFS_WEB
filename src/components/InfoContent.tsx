import Media from "@/components/Media";
import { info } from "@/content/info";
import { t, type Locale } from "@/lib/i18n";

/**
 * INFO를 열면 써지는 것처럼 한 글자씩 나타나는 텍스트 (동작은 globals.css 의 .tw)
 * at = 쓰기 시작하는 시점(ms). 긴 문장은 글자 간격을 줄여 0.9초 안에 끝냄
 */
function Typed({ text, at }: { text: string; at: number }) {
  const chars = Array.from(text);
  const step = Math.min(28, 900 / chars.length);
  return chars.map((c, i) =>
    c === "\n" ? (
      c
    ) : (
      <span key={i} className="tw" style={{ animationDelay: `${Math.round(at + i * step)}ms` }}>
        {c}
      </span>
    ),
  );
}

/** INFO 오버레이 — Figma 1920px 기준(node 1756:14529) */
export default function InfoContent({ lang }: { lang: Locale }) {
  const { labels } = info;

  return (
    <div className="info-inner">
      <section className="info-block">
        <h3 className="info-label"><Typed text={labels.designer} at={150} /></h3>
        <p className="info-note"><Typed text={t(info.teamNote, lang)} at={300} /></p>
        <div className="info-grid">
          {info.designers.map((d) => (
            <div key={d.name.en}>
              <p className="info-name"><Typed text={t(d.name, lang)} at={650} /></p>
              <p className="info-name"><Typed text={d.title} at={800} /></p>
              <p className="info-sub"><Typed text={t(d.role, lang)} at={950} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-block">
        <h3 className="info-label"><Typed text={labels.contact} at={1100} /></h3>
        <div className="info-grid">
          {info.designers.map((d) => (
            <div key={d.name.en}>
              <p className="info-name">
                <a href={`https://www.instagram.com/${d.instagram.replace(/^@/, "")}/`} target="_blank" rel="noopener noreferrer">
                  <Typed text={d.instagram} at={1250} />
                </a>
              </p>
              <p className="info-name">
                <a href={`mailto:${d.email}`}><Typed text={d.email} at={1400} /></a>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-block">
        <h3 className="info-label"><Typed text={labels.thanks} at={1550} /></h3>
        <div className="info-grid">
          {info.thanks.map((p) => (
            <div key={p.name.en}>
              <p className="info-name"><Typed text={t(p.name, lang)} at={1700} /></p>
              <p className="info-sub"><Typed text={t(p.role, lang)} at={1850} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-block">
        <h3 className="info-label"><Typed text={labels.course} at={2000} /></h3>
        <p className="info-name"><Typed text={t(info.course, lang)} at={2150} /></p>
      </section>

      <div className="info-photo">
        <Media item={info.photo} lang={lang} />
      </div>
    </div>
  );
}
