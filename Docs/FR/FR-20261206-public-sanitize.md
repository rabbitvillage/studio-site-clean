# FR『功能修訂紀錄』：公開版去敏感化

日期：2026-12-06

## 1. 這次改了什麼
- 正式網域改成 `https://studio.example.com`（`lib/site.ts`、`public/sitemap.xml`、`public/robots.txt`、`deploy/wrangler.jsonc`、文件）。
- `deploy/wrangler.jsonc` 的 Cloudflare `account_id` 改成 `YOUR_CLOUDFLARE_ACCOUNT_ID_HERE`。
- 洽談群組邀請連結改成 `https://t.me/YOUR_GROUP_INVITE`（文案與兩個測試同步）。
- 案例客戶名稱改成通用的「Seaside Stay／海濱住宿網站」，專案代號 `kenting-myhome` 改為 `seaside-stay`，作品網址改成 `example.com` 佔位字。
- 團隊成員暱稱改成職稱（工程夥伴／Engineering partner／エンジニア／工程伙伴），字典鍵 `uyu` 改名為 `engineer`。
- 移除兩張圖片：客戶的客房照片（權利屬原權利人）與 2.4MB 的作品美術，改用自製示意圖 `public/work/sample-stay.svg`、`public/work/sample-art.svg`。
- 移除 `HANDOFF.md`；維護查詢文件刪除「推送帳號與金鑰路徑」段落；文件中的部署版本識別刪除。
- `tests/export.test.mjs` 的正式網址改從 `lib/site.ts` 讀取。
- README 改寫（英文為主、附繁體中文）；新增 `.env.example`、`LICENSE`；`.gitignore` 補上 `!.env.example`、資料庫與日誌。

## 2. 為什麼要改
準備以全新歷史公開，需移除網域、帳號 ID、私人群組邀請、客戶識別、成員暱稱與未授權公開的圖片。

## 3. 修改前行為
網站指向正式網域、真實群組與客戶網站，作品區顯示真實照片與美術。

## 4. 修改後行為
網站功能、版面、四語切換與互動不變；連結改為佔位網址，作品區顯示自製示意圖。部署前需依 README 替換佔位字。

## 5. 影響的檔案
lib/site.ts、components/studio.tsx、content/messages.json、deploy/wrangler.jsonc、public/sitemap.xml、public/robots.txt、public/work/（移除 2 張、新增 2 張 SVG）、tests/export.test.mjs、meta-tests/i18n/dictionaries.test.mjs、Docs/deployment.md、Docs/verification.md、Docs/portfolio-sources.md、Docs/custom-queries/verification.md、Docs/FR/ARCHIVE-2026.md、README.md、HANDOFF.md（移除）、.env.example、.gitignore、LICENSE。

## 6. 是否影響交易、下單、風控或資料判斷
否。本專案是靜態介紹網站，沒有交易、下單或風控功能。
