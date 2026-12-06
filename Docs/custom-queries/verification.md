# 客製化查詢指令

先在本專案根目錄執行 `git status --short`，確認既有修改後再操作。

## 我想檢查四語是否完整

```sh
npm run test:meta
```

不需參數；確認四語鍵值結構、必填文案及作品識別一致。結構一致不代表譯文已經通過母語編輯審稿。

## 我想知道準備上線的檔案是否有效

```sh
npm run typecheck
npm run lint
npm run build
npm test
npm start
```

不需參數；前四項檢查程式與輸出，最後在本機提供預覽。請實際點四語切換、作品、複製範本及手機選單。


## 我想確認本機與遠端版本相同

```sh
git rev-parse HEAD
git ls-remote origin refs/heads/main
gh repo view <owner>/<repo> --json nameWithOwner,isPrivate,defaultBranchRef
```

兩個版本雜湊應相同，私人欄位應為 true。這些查詢不代表網站已公開部署。所有指令都不是交易訊號，不可據此下單。

## 我想找兔子品牌的原圖和各種尺寸

```sh
git ls-files public/brand public/favicon.ico
```

不需參數。原始主圖、網站版本與頁籤尺寸說明見 [品牌識別](../brand-identity.md)。替換品牌時需同步更新同一主圖衍生的所有尺寸；不使用交易判斷。

## 我想查看每個語言的角色介紹

```sh
node --input-type=module -e 'import fs from "node:fs";const copy=JSON.parse(fs.readFileSync("content/messages.json","utf8"));for(const [lang,data] of Object.entries(copy))console.log(lang,JSON.stringify(data.team,null,2));'
```

不需參數；主理人和工程師是人物，其餘兩項為協作職能。工程師介紹應維持空值，直到本人內容經使用者提供。此查詢只讀網站文案，不涉及交易判斷。

## 我想確認正式網站目前的版本與連線

```sh
npx --no-install wrangler deployments list --config deploy/wrangler.jsonc
dig @1.1.1.1 studio.example.com A +short
dig @8.8.8.8 studio.example.com A +short
curl --head --max-time 20 https://studio.example.com/zh-TW/
```

不需參數；第一項列出雲端發布版本，最新項目的流量應為百分之百。兩個解析結果應有有效位址，網站回應應為 200『成功』。本機解析可能暫時保留網域啟用前的查詢結果，不能把這項快取誤認成公開服務失敗；不要停用憑證檢查。這些查詢會連線雲端，只讀取部署狀態，不涉及交易或下單。

## 我想更新正式網站

依照 [正式發布文件](../deployment.md) 先建置、驗證、預檢，再發布。`npm run deploy`『更新正式網站』是寫入操作，與前一節的只讀查詢不同。
