# @pow-arcade/web — POW! ARCADE 集合网站

集合站本体：TanStack Start + React + TypeScript，预渲染静态站，
部署到 GitHub Pages（根目录 `.github/workflows/deploy.yml` 自动构建本包 +
`games/pow-fruit` 独立游戏页，一起发到 `/<repo>/` 与 `/<repo>/games/pow-fruit/`）。

- 页面：`/`（集合 Hero + 游戏墙 + 主打游戏页内可玩）、`/games`、
  `/how-to-play`、`/faq`，全部预渲染，可抓取。
- SEO/GEO：集合长尾词（free online mini games collection、browser arcade
  games no download）、每页 meta/canonical/OG/Twitter、JSON-LD
  （WebSite + CollectionPage/ItemList + VideoGame + FAQPage）、
  manifest、OG 图；`sitemap.xml`、`robots.txt`、`llms.txt` 由
  `scripts/write-seo-files.mjs` 在构建末尾按 `VITE_SITE_URL` 生成（不再放 public/）。
- 游戏不 fork 源码：`import("@pow-arcade/pow-fruit")` 直接引用
  `games/pow-fruit` 包；`.env` 里 `VITE_PLATFORM=web` 保证产物不含
  Reddit/YouTube 代码。
- 站点 URL 由 `VITE_SITE_URL` 配置（CI 按仓库名推导）；
  自定义域名时只改 `VITE_SITE_URL`（CI 里按仓库名推导）。
- 独立游戏页：游戏包 `npm run build` 产物由 CI 拷到 `dist/client/games/pow-fruit/`，
  站点首页和游戏墙有链接；预渲染 filter 跳过该路径（不是站点路由）。

命令：`npm run dev` / `npm run build`（产物 `dist/client/`）。
加游戏到游戏墙：改 `src/site.ts` 的 `collectionGames`。

← 返回[根 README](../../README.md) · 约定见 [AGENTS.md](../../AGENTS.md)
