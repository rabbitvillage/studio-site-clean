# 兔子品牌識別

## 視覺與來源

使用內建 imagegen『圖片生成技能』於 2026-10-02 產生一隻原創簡約兔子：側面坐姿、圓潤身體、清楚的長耳，暖陶土色，透明背景，沒有文字。主圖為 PNG『點陣圖片』，沒有建立向量標誌。

網站導覽、手機選單、頁尾、語言入口、找不到頁面、瀏覽器頁籤和手機收藏皆沿用同一張主圖。語言名稱仍由四語文案提供，不將文字烘焙進圖片。

## 素材

- `public/brand/rabbit-master.png`：1254 × 1254 原始透明主圖，保留生成輸出。
- `public/brand/rabbit-mark.png`：256 × 256 網站顯示版本。
- `public/brand/favicon-16.png`、`favicon-32.png`、`favicon-48.png`：頁籤尺寸。
- `public/brand/apple-touch-icon.png`：180 × 180 手機收藏圖示。
- `public/favicon.ico`：包含 16、32、48 像素的點陣圖示容器。

各尺寸從同一張主圖等比例縮小，保留透明度；沒有逐張重畫或修改兔子造型。介面的其他功能圖示仍由既有元件庫提供。

## 最終生成提示

```text
Use case: logo-brand. Asset type: the master raster rabbit brand mark for a warm professional freelance web studio; will also be used as a browser favicon. Create ONE original, extremely simple rabbit logo, no lettering. Subject: a calm sitting rabbit in side profile facing right, with a generous round haunch, small rounded head, two distinct long upright ears with one slightly angled, and a small round tail. Combine the body parts into a compact, beautifully balanced bold silhouette. A single simple negative-space eye is enough; no fur, whiskers, fingers, fine line work, or complex interior details. Style: refined contemporary flat graphic emblem, welcoming and trustworthy, gentle organic geometry with very clean smooth edges, premium small creative studio identity. Palette: solid warm terracotta #9c432b only; negative spaces fully transparent. No blue or green. Composition: square canvas, rabbit centered, occupies about 85% of the canvas with even protective margins; clearly recognizable when reduced to a 16-32 px favicon. Background: genuinely transparent alpha everywhere outside the rabbit, no tile, no backdrop, no fake checkerboard. Constraints: one rabbit only, no text, no letters, no border, no badge, no props, no gradients, no shadow, no texture, no mockup, no contact sheet. Deliver a raster PNG style image, not SVG.
```
