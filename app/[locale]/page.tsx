import type { Metadata } from "next";
import Studio from "@/components/studio";
import messages from "@/content/messages.json";
import { locales, isLocale } from "@/lib/locales";
import { siteOrigin } from "@/lib/site";

export function generateStaticParams() { return locales.map(locale => ({ locale })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lng = isLocale(locale) ? locale : "zh-TW";
  const { title, description } = messages[lng].metadata;
  const url = `${siteOrigin}/${lng}/`;
  return {
    title, description, metadataBase: new URL(siteOrigin),
    alternates: {
      canonical: url,
      languages: {
        "zh-Hant": `${siteOrigin}/zh-TW/`, "zh-Hans": `${siteOrigin}/zh-CN/`,
        en: `${siteOrigin}/en/`, ja: `${siteOrigin}/ja/`, "x-default": `${siteOrigin}/`,
      },
    },
    openGraph: { title, description, url, locale: lng === "en" ? "en_US" : lng === "ja" ? "ja_JP" : lng.replace("-", "_"), type: "website" },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <Studio initialLocale={isLocale(locale) ? locale : "zh-TW"} />;
}
