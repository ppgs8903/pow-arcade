---
name: seo-geo
description: 更新集合站 SEO/GEO/长尾关键词时使用——meta、JSON-LD、sitemap、robots、llms.txt、落地页文案。触发词：SEO、GEO、长尾词、meta、结构化数据、llms.txt、sitemap。
---

# SEO / GEO（apps/web）

## 定位
集合长尾词为主（free online mini games collection、browser arcade games
no download、play mini games in browser），每款游戏保留自己的长尾词区
（如 free online fruit punching game）。文案自然融入，不堆词。

## 改哪里
- `apps/web/src/site.ts`：站点名/标题/描述、`collectionGames` 目录、
  FAQ、JSON-LD 生成（WebSite + CollectionPage/ItemList + VideoGame + FAQPage）。
- 各路由 `src/routes/*.tsx` 的 `head()`：title/description/canonical/OG/Twitter；
  canonical 由 `VITE_SITE_URL` 推导（CI 自动设置，本地见 apps/web/.env）。
- `apps/web/public/`：`sitemap.xml`（新路由/新游戏加 URL）、`robots.txt`、
  `llms.txt`（给 AI 搜索引擎的事实型摘要：集合+每款游戏+玩法+链接）、
  `manifest.webmanifest`、`og-image.png`（见 promo-media skill）。
- 落地页必须有可抓取真实内容：H1、玩法、特色、FAQ、截图 alt（带长尾词）；
  游戏本体是 lazy 加载的 canvas，不依赖它被抓取。

## 流程
1. 新游戏/新路由：site.ts 注册 → 路由 head → sitemap 加 URL → llms.txt 加条目
   → FAQ 视情况加问答（同步 JSON-LD）。
2. 自定义域名：改 CI 的 VITE_SITE_URL，并同步 public/ 下三个文件的域名占位。
3. 验证：`npm run build:web` 后检查 `apps/web/dist/client/index.html`
   含 title/meta/两类以上 JSON-LD/落地文案；`games/`、`faq/`、`how-to-play/`
   预渲染存在；隔离 grep 为 0。

## 红线
- 不虚假宣称（Coming soon 就标 Coming soon）；不堆砌关键词；不抄第三方文案。
