# 正式網站發布

## 發布位置

- 正式網址：[studio.example.com『兔子接案所官網』](https://studio.example.com/)。
- Cloudflare Workers Static Assets『靜態網站託管』，服務名稱為 rabbit-studio-site『接案所網站服務』。
- 只綁定指定子網域。平台的預設網址與版本預覽網址均停用。
- 只發布 `dist/client/`『網站建置成果』。排除來源對照檔、建置工具清單、品牌母圖與舊範本素材；保留原始檔在本機與既有版本紀錄中。
- 四語使用帶尾斜線網址；不帶尾斜線會轉址且保留查詢參數。不存在的路徑回傳真正的 404『找不到頁面』。
- 四語頁面具有正式網址、語言替代網址，並提供搜尋引擎規則與網站地圖。

## 更新流程

先確認工作區，再依序執行。最後一項會更新正式網站。

```sh
git status --short
npm run typecheck
npm run lint
npm run build
npm test
npm run test:meta
npm run deploy:check
npm run deploy
```

- `deploy:check`『發布預檢』只檢查打包，不會更新正式網站。
- `deploy`『正式發布』使用已建置的成果；修改原始碼後務必重新建置與驗證。
- 部署設定刻意放在 `deploy/wrangler.jsonc`『發布設定檔』，避免建置工具把純靜態網站誤判為需要伺服器的專案。
- 部署前請把 `deploy/wrangler.jsonc` 的 `account_id`（`YOUR_CLOUDFLARE_ACCOUNT_ID_HERE`）與 `routes`（`studio.example.com`）改成自己的值，並同步修改 `lib/site.ts`、`public/sitemap.xml`、`public/robots.txt` 的網址。
- 不把登入憑證、原始碼、私人作品資料或本機工具狀態放進發布目錄。

## 導覽維護

四語是同一個互動頁面的不同文字版本。語言、作品與頁內定位由網站本身管理；歷史事件處理必須在框架載入前註冊，以免返回時誤向靜態主機要求伺服器渲染資料。新增真正獨立頁面時，需要重新評估這個範圍。

## 官方依據

- [靜態網站路由](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)
- [網址尾斜線](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/)
- [自訂網域](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [回應標頭](https://developers.cloudflare.com/workers/static-assets/headers/)
