# Rabbit Studio site (兔子接案所)

A four-language (Traditional Chinese, Simplified Chinese, English, Japanese) portfolio / landing site for a small design-and-engineering studio. Visitors can browse services, view portfolio cases, read about the team and process, copy an enquiry template, and open a group chat link. It is exported as a fully static site.

## Features

- Separate URL per language (`/zh-TW/`, `/zh-CN/`, `/en/`, `/ja/`) with full text, `lang` tags and share metadata; the root entry redirects by browser language or a saved choice.
- Switching language keeps the open case, page anchor and any unsent enquiry text.
- Team section, case-detail dialogs, a font-control demo, mobile navigation and FAQ.
- Shader background, title reveal, floating artwork, scroll parallax, pointer tilt; respects `prefers-reduced-motion`.
- Copyable enquiry template with a manual-copy fallback; input stays in page memory only.
- Contact button opens a chat group invite (placeholder `https://t.me/YOUR_GROUP_INVITE`); nothing is sent automatically.

## Tech stack

Vinext (static build on Vite), React, TypeScript, shadcn/ui + Radix UI, Tailwind CSS, Motion, Paper Design Shaders, i18next.

| Path | Purpose |
| --- | --- |
| `content/messages.json` | Main copy for all four languages. |
| `lib/extra-copy.ts` | Extra case copy and demo text. |
| `lib/site.ts` | Canonical site origin (placeholder `https://studio.example.com`). |
| `components/studio.tsx` | Page composition and interactions. |
| `app/globals.css` | Palette, typography and motion styling. |
| `public/work/` | Sample case images (original placeholder SVGs). |
| `deploy/wrangler.jsonc` | Static-assets deployment config (placeholders). |
| `tests/` | Checks against the built output; `meta-tests/` checks dictionary structure. |

## Getting started

Requires Node.js 22.13+ and npm.

```sh
npm ci
npm run dev          # http://127.0.0.1:5173/zh-TW/
```

Build and verify:

```sh
npm run typecheck
npm run lint
npm run build        # output: dist/client/
npm test
npm run test:meta
npm start            # preview the build at http://127.0.0.1:4173
```

## Configuration

The site has no runtime secrets. Before deploying your own copy, replace the placeholders:

| Where | Placeholder | Meaning |
| --- | --- | --- |
| `lib/site.ts`, `public/sitemap.xml`, `public/robots.txt` | `https://studio.example.com` | Canonical origin |
| `content/messages.json` → `contact.groupUrl` | `https://t.me/YOUR_GROUP_INVITE` | Contact group link (update `meta-tests/i18n/dictionaries.test.mjs` too) |
| `content/messages.json` → `work.items[].url` | `https://stay.example.com` | Portfolio links |
| `deploy/wrangler.jsonc` | `YOUR_CLOUDFLARE_ACCOUNT_ID_HERE`, `studio.example.com` | Cloudflare account and custom domain |
| env (CI only) | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | Wrangler deploy credentials, see `.env.example` |

`npm run deploy:check` runs a Wrangler dry run; `npm run deploy` publishes `dist/client/` as Cloudflare Workers Static Assets.

## License

MIT — see [LICENSE](LICENSE). Third-party components are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The rabbit brand mark under `public/brand/` is the studio's own artwork.

---

## 繁體中文說明

「兔子接案所」的四語接案網站（繁中、簡中、英文、日文），完全靜態輸出。訪客可選服務、看作品、了解團隊與合作流程、複製詢問範本，再自行加入洽談群組。

- 啟動：`npm ci` → `npm run dev`，開啟 http://127.0.0.1:5173/zh-TW/。
- 驗證：`npm run typecheck`、`npm run lint`、`npm run build`、`npm test`、`npm run test:meta`。
- 公開版已把正式網域、Cloudflare 帳號 ID、洽談群組邀請連結與作品網址都換成佔位字；原本的案例照片與作品美術也換成自製示意圖。部署自己的版本前，請依上表替換。

文件：[內容規劃](Docs/content-plan.md) · [作品來源](Docs/portfolio-sources.md) · [驗證紀錄](Docs/verification.md) · [維護查詢](Docs/custom-queries/verification.md) · [發布](Docs/deployment.md)
