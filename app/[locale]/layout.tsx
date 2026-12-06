import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { htmlLanguages, isLocale } from "@/lib/locales";
import "../globals.css";

// Register before framework modules: these exported routes are managed by the
// same mounted client screen and have no server navigation endpoint.
const staticHistory = String.raw`window.addEventListener('popstate',function(event){
  if(!/^\/(zh-TW|zh-CN|en|ja)\/?$/.test(window.location.pathname))return;
  event.stopImmediatePropagation();
  window.dispatchEvent(new Event('rabbit-studio:navigate'));
});`;

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/brand/favicon-48.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/brand/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
  robots: { index: true, follow: true },
};

export default async function Layout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={htmlLanguages[locale]}><head><script id="studio-history" dangerouslySetInnerHTML={{ __html: staticHistory }} /></head><body>{children}<noscript><style>{`.motion-reveal{opacity:1!important;transform:none!important;filter:none!important}.title-line>span{transform:none!important}`}</style><nav><a href="/zh-TW/">繁體中文</a> · <a href="/zh-CN/">简体中文</a> · <a href="/en/">English</a> · <a href="/ja/">日本語</a></nav></noscript></body></html>;
}
