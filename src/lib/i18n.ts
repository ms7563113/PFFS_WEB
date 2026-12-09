export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ko";

/** 한/영 텍스트 한 쌍 */
export type L = { ko: string; en: string };

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const t = (text: L, lang: Locale) => text[lang];
