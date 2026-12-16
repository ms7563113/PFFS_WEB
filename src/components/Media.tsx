import Image from "next/image";
import SwapFrame from "@/components/SwapFrame";
import { IMAGE_QUALITY, isVideo, mediaExists, type MediaItem } from "@/lib/media";
import { t, type Locale } from "@/lib/i18n";

type Props = {
  item: MediaItem;
  lang: Locale;
  /** next/image sizes 힌트. 그리드 폭에 맞춰 넘겨주세요 */
  sizes?: string;
  /** 첫 화면 이미지는 미리 불러오기 */
  preload?: boolean;
};

export default function Media({ item, lang, sizes = "100vw", preload }: Props) {
  const ratio = item.ratio ?? "3/2";
  const exists = mediaExists(item.src);
  const alt = item.alt ? t(item.alt, lang) : "";
  const hover = item.hover && mediaExists(item.hover) ? item.hover : null;
  const Frame = hover ? SwapFrame : "div";

  return (
    <figure className="media">
      <Frame className={`media-frame${hover ? " has-hover" : ""}`} style={{ aspectRatio: ratio }}>
        {!exists ? (
          <div className="media-placeholder">
            <span>{item.src}</span>
            <span>{ratio}</span>
          </div>
        ) : isVideo(item.src) ? (
          <video src={item.src} autoPlay muted loop playsInline preload="metadata" />
        ) : (
          <>
            <Image src={item.src} alt={alt} fill sizes={sizes} quality={IMAGE_QUALITY} preload={preload} />
            {hover && (
              <Image
                className="media-hover"
                src={hover}
                alt=""
                aria-hidden
                fill
                sizes={sizes}
                quality={IMAGE_QUALITY}
                loading="eager"
              />
            )}
          </>
        )}
      </Frame>
      {item.caption && <figcaption className="caption">{t(item.caption, lang)}</figcaption>}
    </figure>
  );
}
