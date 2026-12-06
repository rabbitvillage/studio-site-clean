export const locales = ["zh-TW", "zh-CN", "en", "ja"] as const;
export type Locale = typeof locales[number];
export const languageNames: Record<Locale, string> = { "zh-TW": "繁體中文", "zh-CN": "简体中文", en: "English", ja: "日本語" };
export const htmlLanguages: Record<Locale, string> = { "zh-TW": "zh-Hant", "zh-CN": "zh-Hans", en: "en", ja: "ja" };
export function isLocale(value: string): value is Locale { return locales.includes(value as Locale); }
