import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import messages from "@/content/messages.json";
import { locales, type Locale } from "./locales";
export { locales, languageNames, htmlLanguages, isLocale, type Locale } from "./locales";
export type Copy = typeof messages["zh-TW"];
export function makeI18n(locale: Locale) {
  const instance = createInstance();
  instance.use(initReactI18next).init({
    lng: locale, fallbackLng: "zh-TW", supportedLngs: [...locales], initAsync: false,
    resources: Object.fromEntries(Object.entries(messages).map(([lng, translation]) => [lng, { translation }])),
    interpolation: { escapeValue: false }, react: { useSuspense: false },
  });
  return instance;
}
